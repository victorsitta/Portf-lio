/**
 * POST /api/nexus: recebe a pergunta, passa pelas proteções e roda o grafo do Nexus.
 * A resposta vem em SSE (event-stream), aos pedaços:
 *   data: {"type":"meta","links":[...],"navigate":"/projetos","by":"ia"}
 *   data: {"type":"delta","text":"..."}
 *   data: {"type":"done","by":"ia","path":["proteger","rotear","buscar","responder"]}
 * Sem chave configurada (ou com NEXUS_ENABLED diferente de "true"), responde 503 e o
 * navegador usa o agente local. Nada da conversa é gravado: só contadores de uso por dia.
 */

import { DurableObject } from "cloudflare:workers";
import { type Brain, buildBrain, type Knowledge } from "../../../web/src/features/nexus/agent";
import { buildNexusGraph, type Event, initialState } from "./flow";
import {
  LIMIT_TEXT,
  type LimitHit,
  type Limits,
  limitsFrom,
  MAX_BODY,
  overLimit,
  parseRequest,
  requestOrigin,
  visitorKey,
} from "./guard";
import { openAICompatible } from "./llm";
import { issueToken, looksLikeBrowser, tokenSecret, verifyToken } from "./token";

export interface NexusEnv {
  ASSETS: Fetcher;
  NEXUS_GUARD: DurableObjectNamespace<NexusGuard>;
  /** "true" liga a IA. Qualquer outro valor: só o agente local (no navegador). */
  NEXUS_ENABLED?: string;
  /** Segredo (wrangler secret put NEXUS_LLM_API_KEY). Nunca no código. */
  NEXUS_LLM_API_KEY?: string;
  /** Endereço base de uma API no formato OpenAI. Padrão: https://api.openai.com/v1 */
  NEXUS_LLM_BASE_URL?: string;
  /** Modelo pequeno que decide o caminho (roteador). */
  NEXUS_ROUTER_MODEL?: string;
  /** Modelo que escreve a resposta. */
  NEXUS_ANSWER_MODEL?: string;
  /** "max_completion_tokens" (padrão) ou "max_tokens", conforme o provedor. */
  NEXUS_MAX_TOKENS_PARAM?: string;
  NEXUS_MAX_TOKENS?: string;
  NEXUS_DAILY_CAP?: string;
  NEXUS_PER_DAY?: string;
  NEXUS_PER_MINUTE?: string;
  /** Outras origens permitidas, separadas por vírgula. */
  NEXUS_ALLOWED_ORIGINS?: string;
  /** Sal do hash do IP (segredo opcional). */
  NEXUS_SALT?: string;
  /** Segredo da ficha de acesso (opcional; sem ele, deriva da chave da IA). */
  NEXUS_TOKEN_SECRET?: string;
  /** Teto geral por minuto (todas as pessoas juntas). */
  NEXUS_GLOBAL_PER_MINUTE?: string;
}

/** Contadores de uso (SQLite). Uma instância só, para o teto diário geral valer de verdade. */
export class NexusGuard extends DurableObject {
  constructor(ctx: DurableObjectState, env: unknown) {
    super(ctx, env as never);
    ctx.storage.sql.exec(
      "CREATE TABLE IF NOT EXISTS hits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL)",
    );
  }

  async take(visitor: string, now: number, limits: Limits): Promise<LimitHit | null> {
    const sql = this.ctx.storage.sql;
    sql.exec("DELETE FROM hits WHERE exp < ?", now);
    const day = new Date(now).toISOString().slice(0, 10);
    const minute = Math.floor(now / 60_000);
    const keys = {
      minute: `m:${visitor}:${minute}`,
      day: `d:${visitor}:${day}`,
      global: `g:${day}`,
      globalMinute: `gm:${minute}`,
    };
    const get = (k: string) =>
      sql.exec<{ n: number }>("SELECT n FROM hits WHERE k = ?", k).toArray()[0]?.n ?? 0;
    const counts = {
      minute: get(keys.minute),
      day: get(keys.day),
      global: get(keys.global),
      globalMinute: get(keys.globalMinute),
    };
    const over = overLimit(counts, limits);
    if (over) return over;
    const endOfDay = Date.parse(`${day}T23:59:59Z`) + 1000;
    const bump = (k: string, exp: number) =>
      sql.exec(
        "INSERT INTO hits (k, n, exp) VALUES (?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = n + 1",
        k,
        exp,
      );
    bump(keys.minute, now + 120_000);
    bump(keys.day, endOfDay);
    bump(keys.global, endOfDay);
    bump(keys.globalMinute, now + 120_000);
    return null;
  }
}

/* O conhecimento é carregado uma vez por instância do Worker (o índice já vem pronto do build). */
let cached: { knowledge: Knowledge; brain: Brain } | null = null;

async function loadKnowledge(env: NexusEnv, origin: string) {
  if (cached) return cached;
  const res = await env.ASSETS.fetch(new Request(new URL("/nexus/conhecimento.json", origin)));
  if (!res.ok) throw new Error("conhecimento indisponível");
  const knowledge = (await res.json()) as Knowledge;
  cached = { knowledge, brain: buildBrain(knowledge) };
  return cached;
}

const baseHeaders = (origin: string | null): Record<string, string> => ({
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  ...(origin
    ? {
        "access-control-allow-origin": origin,
        "access-control-allow-methods": "POST, OPTIONS",
        "access-control-allow-headers": "content-type, x-nexus-token",
        "access-control-max-age": "86400",
        vary: "origin",
      }
    : {}),
});

const reply = (data: unknown, status: number, origin: string | null) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...baseHeaders(origin) },
  });

export function nexusReady(env: NexusEnv): boolean {
  return (
    env.NEXUS_ENABLED === "true" &&
    !!env.NEXUS_LLM_API_KEY &&
    !!env.NEXUS_ROUTER_MODEL &&
    !!env.NEXUS_ANSWER_MODEL
  );
}

export async function handleNexus(
  request: Request,
  env: NexusEnv,
  ctx: ExecutionContext,
): Promise<Response> {
  const url = new URL(request.url);
  // Navegadores não mandam Origin em GET dentro do próprio site: requestOrigin cobre esse caso.
  const origin = requestOrigin(request.headers, url.origin, env.NEXUS_ALLOWED_ORIGINS);
  if (request.method === "OPTIONS")
    return new Response(null, { status: origin ? 204 : 403, headers: baseHeaders(origin) });
  if (!origin) return reply({ erro: "Origem não permitida." }, 403, null);
  if (!nexusReady(env)) return reply({ erro: "IA desligada.", local: true }, 503, origin);
  // Só navegadores dentro do site (scripts e robôs ficam de fora e usam o agente local).
  if (!looksLikeBrowser(request.headers)) {
    return reply({ erro: "Use pelo site.", local: true }, 403, origin);
  }

  const now = Date.now();
  const ip = request.headers.get("cf-connecting-ip") ?? "local";
  const visitor = await visitorKey(ip, new Date(now).toISOString().slice(0, 10), env.NEXUS_SALT);
  const secret = await tokenSecret(env);

  // Ficha de acesso: o site pede ao abrir o Nexus e manda em cada pergunta.
  if (url.pathname === "/api/nexus/token") {
    if (request.method !== "GET") return reply({ erro: "Use GET." }, 405, origin);
    return reply(await issueToken(secret, visitor, now), 200, origin);
  }
  if (request.method !== "POST") return reply({ erro: "Use POST." }, 405, origin);
  const tokenState = await verifyToken(secret, request.headers.get("x-nexus-token"), visitor, now);
  if (tokenState !== "ok") {
    return reply({ erro: "Ficha de acesso inválida.", local: true }, 401, origin);
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY) return reply({ erro: "Pedido grande demais." }, 413, origin);
  const text = await request.text();
  if (text.length > MAX_BODY) return reply({ erro: "Pedido grande demais." }, 413, origin);
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return reply({ erro: "JSON inválido." }, 400, origin);
  }
  const input = parseRequest(body);
  if (typeof input === "string") return reply({ erro: input }, 400, origin);

  const guard = env.NEXUS_GUARD.get(env.NEXUS_GUARD.idFromName("nexus"));
  const over = await guard.take(visitor, now, limitsFrom(env));
  if (over) return reply({ erro: LIMIT_TEXT[over], local: true }, 429, origin);

  let kb: Awaited<ReturnType<typeof loadKnowledge>>;
  try {
    kb = await loadKnowledge(env, url.origin);
  } catch {
    return reply({ erro: "Conhecimento indisponível.", local: true }, 503, origin);
  }

  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
  const writer = writable.getWriter();
  const enc = new TextEncoder();
  const send = (e: Event) => {
    void writer.write(enc.encode(`data: ${JSON.stringify(e)}\n\n`)).catch(() => {});
  };

  const llm = openAICompatible({
    baseUrl: env.NEXUS_LLM_BASE_URL || "https://api.openai.com/v1",
    apiKey: env.NEXUS_LLM_API_KEY ?? "",
    maxTokensParam: env.NEXUS_MAX_TOKENS_PARAM ?? "max_completion_tokens",
  });
  const maxTokens = Math.min(2000, Math.max(200, Number(env.NEXUS_MAX_TOKENS) || 700));
  const graph = buildNexusGraph({
    llm,
    brain: kb.brain,
    knowledge: kb.knowledge,
    routerModel: env.NEXUS_ROUTER_MODEL ?? "",
    answerModel: env.NEXUS_ANSWER_MODEL ?? "",
    maxTokens,
    emit: send,
  });

  ctx.waitUntil(
    graph
      .run(initialState(input))
      .then((s) => send({ type: "done", by: s.by, path: s.path }))
      .catch(() => send({ type: "done", by: "local", path: ["erro"] }))
      .finally(() => writer.close().catch(() => {})),
  );

  return new Response(readable, {
    headers: { "content-type": "text/event-stream; charset=utf-8", ...baseHeaders(origin) },
  });
}
