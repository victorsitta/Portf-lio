/** Geometria da linha do tempo de carreira (pura e testável). */

export interface Span {
  start: string; // "YYYY-MM"
  end?: string | undefined; // vazio = atual
}

export function monthIndex(ym: string): number {
  const [y, m] = ym.split("-").map(Number);
  return (y ?? 0) * 12 + ((m ?? 1) - 1);
}

export function currentYm(now: Date = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

/** Posição e largura em % dentro do intervalo [from, to]. */
export function barGeometry(span: Span, from: string, to: string): { left: number; width: number } {
  const a = monthIndex(from);
  const b = monthIndex(to);
  const total = Math.max(1, b - a + 1);
  const s = Math.max(a, monthIndex(span.start));
  const e = Math.min(b, monthIndex(span.end ?? to));
  const left = ((s - a) / total) * 100;
  const width = Math.max(1.5, ((e - s + 1) / total) * 100);
  return { left, width: Math.min(width, 100 - left) };
}

export function yearsBetween(from: string, to: string): number[] {
  const a = Number(from.slice(0, 4));
  const b = Number(to.slice(0, 4));
  return Array.from({ length: b - a + 1 }, (_, i) => a + i);
}

const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export function formatSpan(span: Span): string {
  const fmt = (ym: string) => `${meses[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;
  return `${fmt(span.start)} – ${span.end ? fmt(span.end) : "hoje"}`;
}
