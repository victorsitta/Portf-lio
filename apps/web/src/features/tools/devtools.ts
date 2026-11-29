/**
 * Ferramentas de dev que rodam no navegador (puras, testadas): regex, timestamp, URL, cores,
 * JSON → TypeScript, diff, cron em português, CSV ↔ JSON, senha e CPF de teste.
 */

// ── Regex ────────────────────────────────────────────────────────────────
export type RegexResult =
  | { ok: true; matches: { text: string; index: number; groups: string[] }[] }
  | { ok: false; message: string };

export function testRegex(pattern: string, flags: string, text: string): RegexResult {
  try {
    const f = flags.includes("g") ? flags : `${flags}g`;
    const re = new RegExp(pattern, f);
    const matches = [...text.matchAll(re)].slice(0, 200).map((m) => ({
      text: m[0],
      index: m.index ?? 0,
      groups: m.slice(1).map((g) => g ?? ""),
    }));
    return { ok: true, matches };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Expressão inválida." };
  }
}

// ── Timestamp ────────────────────────────────────────────────────────────
export type TimestampResult =
  | { ok: true; date: Date; seconds: number; ms: number }
  | { ok: false; message: string };

/** Aceita Unix em segundos ou milissegundos, ou uma data ISO. */
export function parseTimestamp(input: string): TimestampResult {
  const v = input.trim();
  if (/^-?\d+$/.test(v)) {
    const n = Number(v);
    const ms = Math.abs(n) < 1e11 ? n * 1000 : n;
    const date = new Date(ms);
    return { ok: true, date, seconds: Math.floor(ms / 1000), ms };
  }
  const date = new Date(v);
  if (Number.isNaN(date.getTime()))
    return { ok: false, message: "Use um número Unix ou uma data como 2026-11-29T10:00:00Z." };
  return { ok: true, date, seconds: Math.floor(date.getTime() / 1000), ms: date.getTime() };
}

export function relativeTime(date: Date, now: Date = new Date()): string {
  const diff = Math.round((date.getTime() - now.getTime()) / 1000);
  const abs = Math.abs(diff);
  const units: [number, string, string][] = [
    [31536000, "ano", "anos"],
    [2592000, "mês", "meses"],
    [86400, "dia", "dias"],
    [3600, "hora", "horas"],
    [60, "minuto", "minutos"],
  ];
  for (const [secs, one, many] of units) {
    if (abs >= secs) {
      const n = Math.floor(abs / secs);
      const word = n === 1 ? one : many;
      return diff < 0 ? `há ${n} ${word}` : `em ${n} ${word}`;
    }
  }
  return "agora";
}

// ── URL ──────────────────────────────────────────────────────────────────
export type UrlParts =
  | {
      ok: true;
      protocol: string;
      host: string;
      path: string;
      params: [string, string][];
      hash: string;
    }
  | { ok: false; message: string };

export function parseUrl(input: string): UrlParts {
  try {
    const u = new URL(input.trim());
    return {
      ok: true,
      protocol: u.protocol.replace(":", ""),
      host: u.host,
      path: u.pathname,
      params: [...u.searchParams.entries()],
      hash: u.hash.replace("#", ""),
    };
  } catch {
    return { ok: false, message: "Não é uma URL completa (comece com https://)." };
  }
}

// ── Cores e contraste (WCAG) ─────────────────────────────────────────────
export type Rgb = { r: number; g: number; b: number };

export function hexToRgb(hex: string): Rgb | null {
  const h = hex.trim().replace(/^#/, "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) return null;
  const n = Number.parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export function rgbToHsl({ r, g, b }: Rgb): { h: number; s: number; l: number } {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === R ? (G - B) / d + (G < B ? 6 : 0) : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  h /= 6;
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

const channel = (c: number) => {
  const v = c / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
export function luminance({ r, g, b }: Rgb): number {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}
export function contrastRatio(a: Rgb, b: Rgb): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return Math.round(((l1 + 0.05) / (l2 + 0.05)) * 100) / 100;
}
export function wcag(ratio: number): { aa: boolean; aaa: boolean; aaLarge: boolean } {
  return { aa: ratio >= 4.5, aaa: ratio >= 7, aaLarge: ratio >= 3 };
}

// ── JSON → TypeScript ────────────────────────────────────────────────────
const pascal = (s: string) =>
  s
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, c: string) => c.toUpperCase())
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, "") || "Item";
const key = (k: string) => (/^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));

export function jsonToTs(json: unknown, rootName = "Raiz"): string {
  const out: string[] = [];
  const seen = new Map<string, string>();
  const typeOf = (v: unknown, name: string): string => {
    if (v === null) return "null";
    if (Array.isArray(v)) {
      if (v.length === 0) return "unknown[]";
      const types = [...new Set(v.map((x) => typeOf(x, name)))];
      return types.length === 1 ? `${types[0]}[]` : `(${types.join(" | ")})[]`;
    }
    if (typeof v === "object") {
      const iname = pascal(name);
      const body = Object.entries(v as Record<string, unknown>)
        .map(([k, val]) => `  ${key(k)}: ${typeOf(val, k)};`)
        .join("\n");
      const def = `export interface ${iname} {\n${body}\n}`;
      if (!seen.has(iname)) {
        seen.set(iname, def);
        out.push(def);
      }
      return iname;
    }
    return typeof v === "number" || typeof v === "boolean" || typeof v === "string"
      ? typeof v
      : "unknown";
  };
  const t = typeOf(json, rootName);
  if (!out.length) return `export type ${pascal(rootName)} = ${t};`;
  return out.reverse().join("\n\n");
}

// ── Diff de texto (por linha, LCS) ───────────────────────────────────────
export type DiffLine = { kind: "same" | "add" | "del"; text: string };

export function diffLines(a: string, b: string): DiffLine[] {
  const A = a.split("\n");
  const B = b.split("\n");
  const n = A.length;
  const m = B.length;
  const lcs: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      const row = lcs[i] as number[];
      row[j] =
        A[i] === B[j]
          ? (lcs[i + 1]?.[j + 1] ?? 0) + 1
          : Math.max(lcs[i + 1]?.[j] ?? 0, row[j + 1] ?? 0);
    }
  }
  const out: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) {
      out.push({ kind: "same", text: A[i] ?? "" });
      i++;
      j++;
    } else if ((lcs[i + 1]?.[j] ?? 0) >= (lcs[i]?.[j + 1] ?? 0)) {
      out.push({ kind: "del", text: A[i++] ?? "" });
    } else {
      out.push({ kind: "add", text: B[j++] ?? "" });
    }
  }
  while (i < n) out.push({ kind: "del", text: A[i++] ?? "" });
  while (j < m) out.push({ kind: "add", text: B[j++] ?? "" });
  return out;
}

// ── Cron em português ────────────────────────────────────────────────────
const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

function expand(field: string, min: number, max: number): number[] | null {
  const vals = new Set<number>();
  for (const part of field.split(",")) {
    const [range, stepStr] = part.split("/");
    const step = stepStr ? Number(stepStr) : 1;
    if (!Number.isInteger(step) || step < 1) return null;
    let lo = min;
    let hi = max;
    if (range !== "*" && range !== undefined) {
      const [a, b] = range.split("-").map(Number);
      if (a === undefined || Number.isNaN(a)) return null;
      lo = a;
      hi = b === undefined || Number.isNaN(b) ? (stepStr ? max : a) : b;
    }
    if (lo < min || hi > max || lo > hi) return null;
    for (let v = lo; v <= hi; v += step) vals.add(v);
  }
  return [...vals].sort((x, y) => x - y);
}

export type CronResult = { ok: true; text: string; next: Date[] } | { ok: false; message: string };

export function explainCron(expr: string, from: Date = new Date(), count = 5): CronResult {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5)
    return { ok: false, message: "Use 5 campos: minuto hora dia mês dia-da-semana." };
  const [mi, ho, dm, mo, dw] = parts as [string, string, string, string, string];
  const minutes = expand(mi, 0, 59);
  const hours = expand(ho, 0, 23);
  const days = expand(dm, 1, 31);
  const months = expand(mo, 1, 12);
  // 0 e 7 são domingo: aceita os dois e normaliza para 0.
  const weekdays = expand(dw, 0, 7)
    ?.map((d) => d % 7)
    .filter((d, i, a) => a.indexOf(d) === i)
    .sort((a, b) => a - b);
  if (!minutes || !hours || !days || !months || !weekdays)
    return { ok: false, message: "Algum campo está fora do intervalo." };

  const pad = (n: number) => String(n).padStart(2, "0");
  let when: string;
  if (mi.startsWith("*/") && ho === "*") when = `a cada ${mi.slice(2)} minutos`;
  else if (mi === "*" && ho === "*") when = "a cada minuto";
  else if (ho.startsWith("*/"))
    when = `no minuto ${pad(minutes[0] ?? 0)}, a cada ${ho.slice(2)} horas`;
  else if (hours.length === 1 && minutes.length === 1)
    when = `às ${pad(hours[0] ?? 0)}:${pad(minutes[0] ?? 0)}`;
  else when = `nos minutos ${minutes.map(pad).join(", ")} das horas ${hours.join(", ")}`;
  // Regra do cron: se dia do mês E dia da semana estão restritos, vale um OU outro.
  const both = dm !== "*" && dw !== "*";
  const weekText =
    weekdays.length === 5 && weekdays.join() === "1,2,3,4,5"
      ? "de segunda a sexta"
      : `às ${weekdays.map((d) => DIAS[d]).join(", ")}`;
  const dayText = both
    ? `no dia ${days.join(", ")} do mês ou ${weekText}`
    : dw !== "*"
      ? weekdays.length === 5 && weekdays.join() === "1,2,3,4,5"
        ? "de segunda a sexta"
        : `às ${weekdays.map((d) => DIAS[d]).join(", ")}`
      : dm !== "*"
        ? `no dia ${days.join(", ")} do mês`
        : "todos os dias";
  const monthText = mo !== "*" ? `, nos meses ${months.join(", ")}` : "";

  const next: Date[] = [];
  const t = new Date(from.getTime());
  t.setSeconds(0, 0);
  t.setMinutes(t.getMinutes() + 1);
  for (let guard = 0; guard < 600000 && next.length < count; guard++) {
    const okDay = dm === "*" || days.includes(t.getDate());
    const okWeek = dw === "*" || weekdays.includes(t.getDay());
    if (
      months.includes(t.getMonth() + 1) &&
      (both ? okDay || okWeek : okDay && okWeek) &&
      hours.includes(t.getHours()) &&
      minutes.includes(t.getMinutes())
    ) {
      next.push(new Date(t.getTime()));
    }
    t.setMinutes(t.getMinutes() + 1);
  }
  return { ok: true, text: `Roda ${when}, ${dayText}${monthText}.`, next };
}

// ── CSV ↔ JSON ───────────────────────────────────────────────────────────
export function parseCsv(text: string, sep = ","): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === sep) {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((x) => x !== ""));
}

export function csvToJson(text: string): Record<string, string>[] {
  const sep = (text.split("\n")[0] ?? "").includes(";") ? ";" : ",";
  const [head, ...rest] = parseCsv(text, sep);
  if (!head) return [];
  return rest.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}

export function jsonToCsv(items: Record<string, unknown>[]): string {
  const cols = [...new Set(items.flatMap((o) => Object.keys(o)))];
  const esc = (v: unknown) => {
    const s =
      v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
    return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(","), ...items.map((o) => cols.map((c) => esc(o[c])).join(","))].join("\n");
}

// ── Senha ────────────────────────────────────────────────────────────────
export function generatePassword(
  length = 16,
  opts = { upper: true, digits: true, symbols: true },
  rand: (n: number) => number = (n) => (crypto.getRandomValues(new Uint32Array(1))[0] ?? 0) % n,
): string {
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const sets = [
    lower,
    opts.upper ? "ABCDEFGHJKLMNPQRSTUVWXYZ" : "",
    opts.digits ? "23456789" : "",
    opts.symbols ? "!@#$%&*?-_" : "",
  ].filter(Boolean);
  const all = sets.join("");
  // Garante pelo menos um caractere de cada grupo escolhido.
  const chars = sets.map((s) => s[rand(s.length)] ?? "");
  while (chars.length < length) chars.push(all[rand(all.length)] ?? "");
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [chars[i], chars[j]] = [chars[j] ?? "", chars[i] ?? ""];
  }
  return chars.join("");
}

export function passwordStrength(pw: string): { bits: number; label: string } {
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/\d/.test(pw)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) pool += 20;
  const bits = Math.round(pw.length * Math.log2(Math.max(pool, 1)));
  const label = bits >= 80 ? "muito forte" : bits >= 60 ? "forte" : bits >= 40 ? "média" : "fraca";
  return { bits, label };
}

// ── CPF (validação e geração para teste) ─────────────────────────────────
const cpfDigit = (base: string) => {
  const sum = [...base].reduce((acc, c, i) => acc + Number(c) * (base.length + 1 - i), 0);
  const r = (sum * 10) % 11;
  return r === 10 ? 0 : r;
};

export function validateCpf(
  input: string,
): { ok: true; formatted: string } | { ok: false; message: string } {
  const v = input.replace(/\D/g, "");
  if (v.length !== 11) return { ok: false, message: "O CPF tem 11 dígitos." };
  if (/^(\d)\1+$/.test(v)) return { ok: false, message: "Sequência repetida não é CPF válido." };
  const d1 = cpfDigit(v.slice(0, 9));
  const d2 = cpfDigit(v.slice(0, 9) + d1);
  if (v.slice(9) !== `${d1}${d2}`)
    return { ok: false, message: `Dígitos verificadores errados: o certo seria ${d1}${d2}.` };
  return {
    ok: true,
    formatted: `${v.slice(0, 3)}.${v.slice(3, 6)}.${v.slice(6, 9)}-${v.slice(9)}`,
  };
}

/** Gera um CPF válido só para massa de teste (não pertence a ninguém conhecido). */
export function randomCpf(rand: () => number = Math.random): string {
  let base = "";
  for (let i = 0; i < 9; i++) base += Math.floor(rand() * 10);
  const d1 = cpfDigit(base);
  const d2 = cpfDigit(base + d1);
  const v = base + d1 + d2;
  return `${v.slice(0, 3)}.${v.slice(3, 6)}.${v.slice(6, 9)}-${v.slice(9)}`;
}
