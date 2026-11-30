/**
 * Testador de webhook: regras puras (sem a Cloudflare), para testar com Vitest.
 * Cada endereço de teste ("caixa") vive 24 horas, guarda no máximo MAX_EVENTS requisições
 * e corta corpos maiores que MAX_BODY. Cabeçalhos com IP são descartados (privacidade).
 */

export const TTL_MS = 24 * 60 * 60 * 1000;
export const MAX_EVENTS = 50;
export const MAX_BODY = 64 * 1024;
/** Requisições por minuto aceitas em uma caixa (o resto recebe 429). */
export const RATE_PER_MINUTE = 60;
/** Caixas novas por minuto, no total (protege contra criação em massa). */
export const CREATE_PER_MINUTE = 30;

/** Lê o corpo em partes e para assim que passa do teto (não confia no content-length). */
export const readCapped = async (
  stream: ReadableStream<Uint8Array> | null,
  max: number,
): Promise<Uint8Array | null> => {
  if (!stream) return new Uint8Array();
  const reader = stream.getReader();
  const parts: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    parts.push(value);
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
};

/** Id da caixa: 32 caracteres hexadecimais (128 bits aleatórios, impossível de adivinhar). */
const ID = /^[0-9a-f]{32}$/;

export const isHookId = (id: string | undefined): id is string => !!id && ID.test(id);

export const newHookId = (random: (bytes: Uint8Array) => Uint8Array): string =>
  [...random(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");

/** Cabeçalhos que identificam a pessoa ou a rede de quem mandou: nunca guardados. */
const DROP = new Set([
  "cf-connecting-ip",
  "cf-connecting-ipv6",
  "cf-pseudo-ipv4",
  "true-client-ip",
  "x-real-ip",
  "x-forwarded-for",
  "cf-ipcountry",
  "cf-iplongitude",
  "cf-iplatitude",
  "cf-ipcity",
  "cookie",
]);

export const cleanHeaders = (headers: Iterable<[string, string]>): [string, string][] =>
  [...headers]
    .map(([k, v]) => [k.toLowerCase(), v] as [string, string])
    .filter(([k]) => !DROP.has(k))
    .sort(([a], [b]) => a.localeCompare(b));

export type HookEvent = {
  seq: number;
  at: number;
  method: string;
  path: string;
  query: [string, string][];
  headers: [string, string][];
  body: string;
  size: number;
  truncated: boolean;
  binary: boolean;
  /** Status com que o endereço respondeu (o configurado na hora). */
  answered?: number;
};

/** Texto legível? (UTF-8 válido e sem bytes de controle além de \t \n \r). */
const isText = (bytes: Uint8Array): boolean => {
  try {
    const s = new TextDecoder("utf-8", { fatal: true, ignoreBOM: false }).decode(bytes);
    // biome-ignore lint/suspicious/noControlCharactersInRegex: é exatamente o que procuramos
    return !/[\u0000-\u0008\u000e-\u001f]/.test(s);
  } catch {
    return false;
  }
};

const toBase64 = (bytes: Uint8Array): string => {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
};

/** Monta o registro que será guardado a partir da requisição recebida. */
export const captureEvent = (input: {
  seq: number;
  at: number;
  method: string;
  url: URL;
  headers: Iterable<[string, string]>;
  body: Uint8Array;
}): HookEvent => {
  let cut = input.body.subarray(0, MAX_BODY);
  // O corte em 64 KB pode partir um caractere UTF-8 (até 3 bytes): recua até o texto fechar.
  if (input.body.length > MAX_BODY) {
    for (let back = 1; back <= 3 && !isText(cut); back++) {
      const shorter = input.body.subarray(0, MAX_BODY - back);
      if (isText(shorter)) cut = shorter;
    }
  }
  const binary = cut.length > 0 && !isText(cut);
  // Caminho depois de /h/{id}: permite testar rotas como /h/{id}/pedidos/criado.
  const path = input.url.pathname.split("/").slice(3).join("/");
  return {
    seq: input.seq,
    at: input.at,
    method: input.method.toUpperCase(),
    path: `/${path}`,
    query: [...input.url.searchParams.entries()],
    headers: cleanHeaders(input.headers),
    body: binary ? toBase64(cut) : new TextDecoder().decode(cut),
    size: input.body.length,
    truncated: input.body.length > MAX_BODY,
    binary,
  };
};

/** Janela deslizante simples: devolve os horários que ainda contam e se a nova cabe. */
export const rateLimit = (recent: number[], now: number): { ok: boolean; recent: number[] } => {
  const kept = recent.filter((t) => now - t < 60_000);
  if (kept.length >= RATE_PER_MINUTE) return { ok: false, recent: kept };
  return { ok: true, recent: [...kept, now] };
};

/** Como o endereço responde: dá para simular falhas e lentidão para testar o retry de quem envia. */
export type ResponseConfig = { status: number; delayMs: number; body: string };
export const DEFAULT_RESPONSE: ResponseConfig = { status: 200, delayMs: 0, body: "" };
/** Status que fazem sentido para testar webhooks (sucesso, erro do cliente, erro do servidor). */
export const ALLOWED_STATUS = [
  200, 201, 202, 204, 400, 401, 403, 404, 409, 410, 422, 429, 500, 502, 503, 504,
];
export const MAX_DELAY_MS = 10_000;
export const MAX_RESPONSE_BODY = 2048;

/** Valida a configuração vinda do navegador; null se algo estiver fora do permitido. */
export const parseResponseConfig = (input: unknown): ResponseConfig | null => {
  if (!input || typeof input !== "object") return null;
  const o = input as Record<string, unknown>;
  const status = Number(o.status ?? 200);
  const delayMs = Math.round(Number(o.delayMs ?? 0));
  const body = typeof o.body === "string" ? o.body : "";
  if (!ALLOWED_STATUS.includes(status)) return null;
  if (!Number.isFinite(delayMs) || delayMs < 0 || delayMs > MAX_DELAY_MS) return null;
  if (new TextEncoder().encode(body).length > MAX_RESPONSE_BODY) return null;
  return { status, delayMs, body };
};

export type Route =
  | { kind: "create" }
  | { kind: "config"; id: string }
  | { kind: "events"; id: string }
  | { kind: "live"; id: string }
  | { kind: "clear"; id: string }
  | { kind: "receive"; id: string }
  | { kind: "not-found" }
  | { kind: "assets" };

/** Decide o que fazer com cada endereço. */
export const route = (method: string, pathname: string): Route => {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "h")
    return isHookId(parts[1]) ? { kind: "receive", id: parts[1] } : { kind: "not-found" };
  if (parts[0] !== "api" || parts[1] !== "hooks") return { kind: "assets" };
  if (parts.length === 2) return method === "POST" ? { kind: "create" } : { kind: "not-found" };
  const id = parts[2];
  if (!isHookId(id)) return { kind: "not-found" };
  if (parts.length === 3 && method === "DELETE") return { kind: "clear", id };
  if (parts[3] === "events" && method === "GET") return { kind: "events", id };
  if (parts[3] === "live" && method === "GET") return { kind: "live", id };
  if (parts[3] === "response" && method === "PUT") return { kind: "config", id };
  return { kind: "not-found" };
};
