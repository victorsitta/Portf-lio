/**
 * Barreiras contra quem tenta chamar o Nexus sem abrir o site (scripts, robôs, curl em loop):
 * - ficha de acesso assinada (HMAC-SHA256): o site pede em GET /api/nexus/token e manda em cada pergunta.
 *   Vale 30 minutos e fica presa ao visitante (hash do IP do dia). Sem ficha válida, a IA não é chamada.
 * - o pedido precisa parecer um navegador no próprio site (cabeçalhos Sec-Fetch e User-Agent).
 * Nada disso é segredo absoluto (quem insiste consegue imitar um navegador), por isso os limites de uso
 * e o teto diário continuam sendo a proteção final do gasto.
 */

const enc = new TextEncoder();

const b64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

const fromB64url = (s: string) =>
  Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return b64url(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(data))));
}

/** Comparação em tempo constante (não vaza quantos caracteres batem). */
function sameText(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const TOKEN_TTL_MS = 30 * 60_000;

export async function issueToken(
  secret: string,
  visitor: string,
  now: number,
): Promise<{ token: string; exp: number }> {
  const exp = now + TOKEN_TTL_MS;
  const payload = b64url(enc.encode(JSON.stringify({ v: visitor, e: exp })));
  return { token: `${payload}.${await hmac(secret, payload)}`, exp };
}

export async function verifyToken(
  secret: string,
  token: string | null,
  visitor: string,
  now: number,
): Promise<"ok" | "ausente" | "invalida" | "vencida" | "outro-visitante"> {
  if (!token) return "ausente";
  const [payload, sig] = token.split(".");
  if (!payload || !sig || token.length > 400) return "invalida";
  if (!sameText(sig, await hmac(secret, payload))) return "invalida";
  let data: { v?: string; e?: number };
  try {
    data = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
  } catch {
    return "invalida";
  }
  if (typeof data.e !== "number" || data.e < now) return "vencida";
  if (data.v !== visitor) return "outro-visitante";
  return "ok";
}

/** O segredo da ficha: um próprio (NEXUS_TOKEN_SECRET) ou derivado da chave da IA (nunca exposto). */
export async function tokenSecret(env: {
  NEXUS_TOKEN_SECRET?: string;
  NEXUS_LLM_API_KEY?: string;
}): Promise<string> {
  if (env.NEXUS_TOKEN_SECRET) return env.NEXUS_TOKEN_SECRET;
  return hmac(env.NEXUS_LLM_API_KEY ?? "sem-chave", "nexus-token-v1");
}

const BOT_UA =
  /curl|wget|python|httpie|postman|insomnia|go-http|java\/|okhttp|axios|node-fetch|undici|libwww|scrapy|headless|phantom|bot\b|spider|crawler/i;

/** O pedido parece vir de um navegador, de dentro do site? */
export function looksLikeBrowser(headers: Headers): boolean {
  const ua = headers.get("user-agent") ?? "";
  if (!ua || ua.length < 20 || BOT_UA.test(ua)) return false;
  const site = headers.get("sec-fetch-site");
  // Navegador de outro site: fora. Sem o cabeçalho (navegadores antigos): aceita se parece navegador.
  if (site) return site === "same-origin" || site === "same-site";
  return /^Mozilla\/5\.0 /.test(ua);
}
