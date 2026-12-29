/**
 * Conversa do Nexus no navegador.
 * 1. Tenta a IA no servidor (/api/nexus), que responde aos pedaços (SSE).
 * 2. Se a IA estiver desligada, no limite ou fora do ar, usa o agente local (mesmo conhecimento).
 * A conversa fica só nesta aba (sessionStorage) para continuar ao trocar de página.
 */

import { type Audience, buildBrain, type Knowledge, NexusAgent, type Reply } from "./agent";
import { isLeadIntent } from "./lead";
import { MAX_TURN, MAX_TURNS } from "./limits";

export interface Link {
  label: string;
  href: string;
}

export interface Turn {
  role: "user" | "assistant";
  text: string;
  links?: Link[];
  by?: "ia" | "local" | "regra";
  /** Resumo do diagnóstico (cartão com "Copiar e falar com o João"). */
  lead?: string;
  /** Frase do João que sustenta a resposta (cartão de citação). */
  quote?: { text: string; about: string };
}

export interface Handlers {
  onMeta: (m: {
    links: Link[];
    navigate?: string;
    action?: "lead";
    lead?: string;
    quote?: { text: string; about: string };
    audience?: Audience;
    by: Turn["by"];
  }) => void;
  onDelta: (text: string) => void;
}

const STORE = "bc:nexus";

export function loadTurns(): Turn[] {
  try {
    const raw = sessionStorage.getItem(STORE);
    const v = raw ? (JSON.parse(raw) as Turn[]) : [];
    return Array.isArray(v) ? v.slice(-20) : [];
  } catch {
    return [];
  }
}

export function saveTurns(turns: Turn[]): void {
  try {
    sessionStorage.setItem(STORE, JSON.stringify(turns.slice(-20)));
  } catch {
    // sem armazenamento: a conversa vale só nesta página
  }
}

/** No site local o Worker roda em outra porta (wrangler dev). */
export function apiBase(loc: Location = location): string {
  // Só no servidor de desenvolvimento do Astro a API roda à parte (wrangler na 8787).
  // No ar (e no site completo servido pelo wrangler) é o mesmo endereço da página.
  return import.meta.env.DEV ? `http://${loc.hostname}:8787` : "";
}

/** Lê "data: {...}" de uma resposta SSE. */
async function readEvents(
  body: ReadableStream<Uint8Array>,
  onEvent: (e: Record<string, unknown>) => void,
) {
  const reader = body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i = buf.indexOf("\n\n");
    while (i >= 0) {
      const block = buf.slice(0, i);
      buf = buf.slice(i + 2);
      for (const line of block.split("\n")) {
        if (!line.startsWith("data:")) continue;
        try {
          onEvent(JSON.parse(line.slice(5).trim()) as Record<string, unknown>);
        } catch {
          // linha quebrada: ignora
        }
      }
      i = buf.indexOf("\n\n");
    }
  }
}

/* Ficha de acesso da IA: pedida uma vez e renovada antes de vencer (o servidor confere a cada pergunta). */
let token: { value: string; exp: number } | null = null;
/** IA indisponível nesta visita (desligada, sem chave ou bloqueada): não insiste a cada pergunta. */
let aiOff = false;

async function getToken(force = false): Promise<string | null> {
  if (!force && token && token.exp - Date.now() > 60_000) return token.value;
  const res = await fetch(`${apiBase()}/api/nexus/token`, { credentials: "omit" });
  if (!res.ok) {
    if (res.status === 503) aiOff = true;
    return null;
  }
  const data = (await res.json()) as { token?: string; exp?: number };
  if (!data.token || !data.exp) return null;
  token = { value: data.token, exp: data.exp };
  return token.value;
}

let localAgent: NexusAgent | null = null;

/** Nova conversa: o agente local esquece o assunto anterior. */
export function resetConversation(): void {
  localAgent = null;
  saveTurns([]);
}
let knowledge: Promise<Knowledge> | null = null;

/** Conhecimento para o agente local (baixado só quando precisa). */
function loadKnowledge(): Promise<Knowledge> {
  knowledge ??= fetch("/nexus/conhecimento.json").then((r) => {
    if (!r.ok) throw new Error("sem conhecimento");
    return r.json() as Promise<Knowledge>;
  });
  return knowledge;
}

async function askLocal(
  question: string,
  history: Turn[],
  audience: Audience,
  h: Handlers,
): Promise<void> {
  // Plano B sem IA: pedido de orçamento abre o diagnóstico de botões.
  if (isLeadIntent(question)) {
    h.onMeta({ links: [], action: "lead", by: "local" });
    h.onDelta("Vamos montar um diagnóstico rápido.");
    return;
  }
  if (!localAgent) {
    localAgent = new NexusAgent(buildBrain(await loadKnowledge()), audience);
    // Retoma o assunto da conversa anterior.
    for (const t of history.filter((t) => t.role === "user").slice(-2)) localAgent.reply(t.text);
  }
  localAgent.audience = audience;
  localAgent.page = location.pathname.replace(/\/$/, "");
  const r: Reply = localAgent.reply(question);
  h.onMeta({
    links: r.links,
    ...(r.navigate ? { navigate: r.navigate } : {}),
    ...(r.setAudience ? { audience: r.setAudience } : {}),
    by: "local",
  });
  h.onDelta(r.text);
}

/** Pergunta ao Nexus: IA primeiro, agente local se ela não responder. */
export async function askNexus(
  question: string,
  history: Turn[],
  audience: Audience,
  h: Handlers,
): Promise<void> {
  let gotText = false;
  try {
    if (aiOff) throw new Error("ia desligada");
    const call = async (fresh: boolean) => {
      const t = await getToken(fresh);
      if (!t) throw new Error("sem ficha");
      const ctrl = new AbortController();
      const timer = window.setTimeout(() => ctrl.abort(), 30_000);
      return fetch(`${apiBase()}/api/nexus`, {
        method: "POST",
        credentials: "omit",
        headers: { "content-type": "application/json", "x-nexus-token": t },
        body: JSON.stringify({
          question,
          history: history
            .slice(-MAX_TURNS)
            .map((x) => ({ role: x.role, text: x.text.slice(0, MAX_TURN) })),
          audience,
          page: location.pathname,
        }),
        signal: ctrl.signal,
      }).finally(() => window.clearTimeout(timer));
    };
    let res = await call(false);
    // Ficha vencida ou de outra rede (trocou de Wi-Fi): pede outra uma vez.
    if (res.status === 401) res = await call(true);
    if (res.status === 503) aiOff = true;
    if (!res.ok || !res.body) throw new Error(String(res.status));
    await readEvents(res.body, (e) => {
      if (e.type === "meta") h.onMeta(e as unknown as Parameters<Handlers["onMeta"]>[0]);
      if (e.type === "delta" && typeof e.text === "string") {
        gotText = true;
        h.onDelta(e.text);
      }
    });
    if (gotText) return;
  } catch {
    // IA indisponível: segue para o agente local
  }
  if (!gotText) await askLocal(question, history, audience, h);
}
