/** Decodifica um JWT (sem verificar assinatura) e aponta riscos comuns. */
import { fromBase64 } from "./encoding";

export type JwtResult =
  | {
      ok: true;
      header: Record<string, unknown>;
      payload: Record<string, unknown>;
      warnings: string[];
      expiresAt: Date | null;
    }
  | { ok: false; message: string };

function part(raw: string, name: string): Record<string, unknown> {
  const decoded = fromBase64(raw);
  if (!decoded.ok) throw new Error(`O ${name} não é Base64URL válido.`);
  let value: unknown;
  try {
    value = JSON.parse(decoded.text);
  } catch {
    throw new Error(`O ${name} não é JSON.`);
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error(`O ${name} não é um objeto JSON.`);
  }
  return value as Record<string, unknown>;
}

export function decodeJwt(token: string, now: Date = new Date()): JwtResult {
  const parts = token.trim().split(".");
  if (parts.length !== 3) return { ok: false, message: "Um JWT tem 3 partes separadas por ponto." };
  try {
    const header = part(parts[0] ?? "", "cabeçalho");
    const payload = part(parts[1] ?? "", "conteúdo");
    const warnings: string[] = [];
    const alg = String(header.alg ?? "");
    if (alg.toLowerCase() === "none")
      warnings.push('alg "none": token sem assinatura, nunca aceite.');
    if (!parts[2]) warnings.push("Assinatura vazia.");
    const exp = typeof payload.exp === "number" ? new Date(payload.exp * 1000) : null;
    if (!exp) warnings.push("Sem exp: o token não expira.");
    else if (exp < now) warnings.push(`Expirado em ${exp.toISOString()}.`);
    return { ok: true, header, payload, warnings, expiresAt: exp };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "JWT inválido." };
  }
}
