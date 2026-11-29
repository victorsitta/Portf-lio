/** Base64 e Base64URL com UTF-8 de verdade (acentos e emoji funcionam). */

export function toBase64(text: string): string {
  let bin = "";
  for (const b of new TextEncoder().encode(text)) bin += String.fromCharCode(b);
  return btoa(bin);
}

export type DecodeResult = { ok: true; text: string } | { ok: false; message: string };

export function fromBase64(input: string): DecodeResult {
  const clean = input.trim().replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean)) {
    return { ok: false, message: "Tem caracteres que não existem em Base64." };
  }
  const padded = clean.padEnd(clean.length + ((4 - (clean.length % 4)) % 4), "=");
  try {
    const bin = atob(padded);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return { ok: true, text: new TextDecoder("utf-8", { fatal: true }).decode(bytes) };
  } catch {
    return { ok: false, message: "Não é Base64 válido de um texto UTF-8." };
  }
}
