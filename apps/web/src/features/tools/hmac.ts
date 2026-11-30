/**
 * Assinatura de webhook (HMAC-SHA256): gera e confere como GitHub, Meta (WhatsApp), Stripe e Shopify fazem.
 * Roda no navegador com Web Crypto; o segredo não sai daqui.
 */

export type Preset = "github" | "meta" | "stripe" | "shopify" | "hex";

export const PRESETS: Record<Preset, { label: string; header: string; how: string }> = {
  github: {
    label: "GitHub",
    header: "X-Hub-Signature-256",
    how: "sha256= + HMAC-SHA256 do corpo, em hexadecimal.",
  },
  meta: {
    label: "Meta (WhatsApp)",
    header: "X-Hub-Signature-256",
    how: "sha256= + HMAC-SHA256 do corpo com o App Secret, em hexadecimal.",
  },
  stripe: {
    label: "Stripe",
    header: "Stripe-Signature",
    how: 't=timestamp,v1= + HMAC-SHA256 de "timestamp.corpo", em hexadecimal. O timestamp evita reenvio antigo.',
  },
  shopify: {
    label: "Shopify",
    header: "X-Shopify-Hmac-Sha256",
    how: "HMAC-SHA256 do corpo em base64.",
  },
  hex: {
    label: "Genérico (hex)",
    header: "X-Signature",
    how: "HMAC-SHA256 do corpo em hexadecimal.",
  },
};

const enc = new TextEncoder();
const toHex = (b: ArrayBuffer) =>
  [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const toB64 = (b: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b)));

export async function hmacSha256(secret: string, message: string): Promise<ArrayBuffer> {
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return crypto.subtle.sign("HMAC", key, enc.encode(message));
}

/** Compara sem parar no primeiro caractere diferente (como deve ser no servidor, contra ataques de tempo). */
export const safeEqual = (a: string, b: string): boolean => {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++)
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
};

/** Valor do cabeçalho que o provedor mandaria para este corpo. */
export async function sign(
  preset: Preset,
  secret: string,
  body: string,
  timestamp = Math.floor(Date.now() / 1000),
): Promise<string> {
  if (preset === "stripe")
    return `t=${timestamp},v1=${toHex(await hmacSha256(secret, `${timestamp}.${body}`))}`;
  const mac = await hmacSha256(secret, body);
  if (preset === "shopify") return toB64(mac);
  if (preset === "hex") return toHex(mac);
  return `sha256=${toHex(mac)}`;
}

export type VerifyResult = { ok: boolean; expected: string; message: string };

/** Confere o cabeçalho recebido. No Stripe, avisa se o timestamp tem mais de 5 minutos. */
export async function verify(
  preset: Preset,
  secret: string,
  body: string,
  header: string,
  now = Math.floor(Date.now() / 1000),
): Promise<VerifyResult> {
  const got = header.trim();
  if (!secret) return { ok: false, expected: "", message: "Informe o segredo." };
  if (!got)
    return {
      ok: false,
      expected: "",
      message: `Cole o valor do cabeçalho ${PRESETS[preset].header}.`,
    };
  if (preset === "stripe") {
    const parts = Object.fromEntries(
      got.split(",").map((p) => p.split("=", 2) as [string, string]),
    );
    const t = Number(parts.t);
    if (!t || !parts.v1)
      return { ok: false, expected: "", message: "Formato esperado: t=...,v1=..." };
    const expected = await sign("stripe", secret, body, t);
    const ok = safeEqual(expected.split("v1=")[1] ?? "", parts.v1);
    const old = Math.abs(now - t) > 300;
    return {
      ok: ok && !old,
      expected,
      message: !ok
        ? "Assinatura não confere: corpo, segredo ou timestamp diferentes."
        : old
          ? "Assinatura certa, mas o timestamp tem mais de 5 minutos: recuse (pode ser reenvio)."
          : "Assinatura válida.",
    };
  }
  const expected = await sign(preset, secret, body);
  const ok = safeEqual(expected, got);
  return {
    ok,
    expected,
    message: ok
      ? "Assinatura válida."
      : "Assinatura não confere: o corpo mudou ou o segredo é outro.",
  };
}
