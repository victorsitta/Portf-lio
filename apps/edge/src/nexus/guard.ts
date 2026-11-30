/**
 * Proteções do Nexus (regras puras, testáveis):
 * - só aceita pedidos do próprio site (e do site local em desenvolvimento);
 * - valida e corta o tamanho do que chega (pergunta, conversa, página);
 * - limites de uso por pessoa (por minuto e por dia) e um teto diário geral, para a chave
 *   não ser gasta por robôs; a pessoa é identificada por um hash do IP que muda todo dia.
 */

import type { Audience } from "../../../web/src/features/nexus/agent";
import { MAX_QUESTION, MAX_TURN, MAX_TURNS } from "../../../web/src/features/nexus/limits";
import type { Turn } from "./flow";

export const MAX_BODY = 128_000;

export interface Limits {
  perMinute: number;
  perDay: number;
  globalPerDay: number;
  /** Todas as pessoas juntas, por minuto (segura rajadas vindas de vários IPs). */
  globalPerMinute: number;
}

export const DEFAULT_LIMITS: Limits = {
  perMinute: 10,
  perDay: 80,
  globalPerDay: 400,
  globalPerMinute: 30,
};

export type LimitHit = "minuto" | "dia" | "geral" | "geral-minuto";

export interface NexusRequest {
  question: string;
  history: Turn[];
  audience: Audience;
  page: string;
}

/** Tira caracteres de controle e espaços repetidos. */
/** Troca caracteres de controle (menos tab e quebra de linha) por espaço. */
const noControl = (s: string) =>
  Array.from(s, (ch) => {
    const c = ch.charCodeAt(0);
    return (c < 32 && c !== 9 && c !== 10) || c === 127 ? " " : ch;
  }).join("");

const tidy = (s: string, max: number) =>
  noControl(s)
    .replace(/[ \t]+/g, " ")
    .trim()
    .slice(0, max);

/** Valida o corpo. Devolve o pedido limpo ou a mensagem de erro. */
export function parseRequest(raw: unknown): NexusRequest | string {
  if (!raw || typeof raw !== "object") return "Pedido inválido.";
  const o = raw as Record<string, unknown>;
  if (typeof o.question !== "string") return "Falta a pergunta.";
  const question = tidy(o.question, MAX_QUESTION);
  if (!question) return "Falta a pergunta.";
  const history: Turn[] = Array.isArray(o.history)
    ? o.history
        .filter(
          (t): t is { role: "user" | "assistant"; text: string } =>
            !!t &&
            typeof t === "object" &&
            ((t as Turn).role === "user" || (t as Turn).role === "assistant") &&
            typeof (t as Turn).text === "string",
        )
        .slice(-MAX_TURNS)
        .map((t) => ({ role: t.role, text: tidy(t.text, MAX_TURN) }))
        .filter((t) => t.text)
    : [];
  const audience: Audience = ["r", "e", "d", "all"].includes(o.audience as string)
    ? (o.audience as Audience)
    : "all";
  const page = typeof o.page === "string" && o.page.startsWith("/") ? tidy(o.page, 200) : "/";
  return { question, history, audience, page };
}

/** Origens que podem chamar o Nexus: o próprio site e o site local de desenvolvimento. */
export function allowedOrigin(origin: string | null, self: string, extra = ""): string | null {
  if (!origin) return null;
  const list = [
    self,
    "http://localhost:4321",
    "http://127.0.0.1:4321",
    ...extra
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  ];
  return list.includes(origin) ? origin : null;
}

/**
 * Origem do pedido, mesmo quando o navegador não manda o cabeçalho Origin
 * (pedidos GET dentro do próprio site não trazem Origin). Nesse caso vale o que o próprio
 * navegador informa: Sec-Fetch-Site "same-origin" ou a página de onde veio (Referer).
 */
export function requestOrigin(headers: Headers, self: string, extra = ""): string | null {
  const origin = headers.get("origin");
  if (origin) return allowedOrigin(origin, self, extra);
  const site = headers.get("sec-fetch-site");
  if (site === "same-origin") return self;
  if (site && site !== "same-site") return null;
  const referer = headers.get("referer");
  if (!referer) return null;
  try {
    return allowedOrigin(new URL(referer).origin, self, extra);
  } catch {
    return null;
  }
}

/** Qual limite estourou (ou null se pode seguir). */
export function overLimit(
  counts: { minute: number; day: number; global: number; globalMinute?: number },
  limits: Limits,
): LimitHit | null {
  if (counts.global >= limits.globalPerDay) return "geral";
  if ((counts.globalMinute ?? 0) >= limits.globalPerMinute) return "geral-minuto";
  if (counts.day >= limits.perDay) return "dia";
  if (counts.minute >= limits.perMinute) return "minuto";
  return null;
}

/** Hash do IP com o dia: dá para limitar sem guardar o IP de ninguém. */
export async function visitorKey(ip: string, day: string, salt = ""): Promise<string> {
  const data = new TextEncoder().encode(`${salt}|${day}|${ip}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash).slice(0, 12)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function limitsFrom(env: {
  NEXUS_GLOBAL_PER_MINUTE?: string;
  NEXUS_DAILY_CAP?: string;
  NEXUS_PER_DAY?: string;
  NEXUS_PER_MINUTE?: string;
}): Limits {
  const n = (v: string | undefined, d: number) => {
    const x = Number(v);
    return Number.isFinite(x) && x > 0 ? Math.floor(x) : d;
  };
  return {
    perMinute: n(env.NEXUS_PER_MINUTE, DEFAULT_LIMITS.perMinute),
    perDay: n(env.NEXUS_PER_DAY, DEFAULT_LIMITS.perDay),
    globalPerDay: n(env.NEXUS_DAILY_CAP, DEFAULT_LIMITS.globalPerDay),
    globalPerMinute: n(env.NEXUS_GLOBAL_PER_MINUTE, DEFAULT_LIMITS.globalPerMinute),
  };
}

export const LIMIT_TEXT: Record<LimitHit, string> = {
  minuto: "Muitas perguntas seguidas. Espere um minuto.",
  dia: "Você chegou ao limite de perguntas de hoje.",
  geral: "O Nexus com IA chegou ao limite de hoje.",
  "geral-minuto": "Muita gente perguntando agora. Tente em um minuto.",
};
