/**
 * CNPJ numérico e alfanumérico (regra da Receita a partir de julho de 2026):
 * 12 caracteres [0-9A-Z] + 2 dígitos verificadores; cada caractere vale (código ASCII − 48).
 */

const W1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const W2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

const dv = (base: string, weights: number[]) => {
  const sum = [...base].reduce((acc, c, i) => acc + (c.charCodeAt(0) - 48) * (weights[i] ?? 0), 0);
  const r = sum % 11;
  return r < 2 ? 0 : 11 - r;
};

export function cnpjCheckDigits(base12: string): string {
  const d1 = dv(base12, W1);
  const d2 = dv(base12 + d1, W2);
  return `${d1}${d2}`;
}

export type CnpjResult =
  | { ok: true; formatted: string; alphanumeric: boolean }
  | { ok: false; message: string };

export function formatCnpj(v: string): string {
  return `${v.slice(0, 2)}.${v.slice(2, 5)}.${v.slice(5, 8)}/${v.slice(8, 12)}-${v.slice(12)}`;
}

export function validateCnpj(input: string): CnpjResult {
  const v = input.toUpperCase().replace(/[.\-/\s]/g, "");
  if (!/^[0-9A-Z]{12}[0-9]{2}$/.test(v)) {
    return { ok: false, message: "São 12 letras ou números e 2 dígitos verificadores no fim." };
  }
  if (/^(.)\1+$/.test(v)) return { ok: false, message: "Sequência repetida não é CNPJ válido." };
  const expected = cnpjCheckDigits(v.slice(0, 12));
  if (v.slice(12) !== expected) {
    return { ok: false, message: `Dígitos verificadores errados: o certo seria ${expected}.` };
  }
  return { ok: true, formatted: formatCnpj(v), alphanumeric: /[A-Z]/.test(v) };
}

/** Gera um CNPJ alfanumérico válido para massa de teste. */
export function randomCnpj(rand: () => number = Math.random): string {
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let base = "";
  for (let i = 0; i < 12; i++) base += chars[Math.floor(rand() * chars.length)];
  return formatCnpj(base + cnpjCheckDigits(base));
}
