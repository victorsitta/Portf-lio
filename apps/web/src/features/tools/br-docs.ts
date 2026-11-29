/**
 * Boleto (bancário e de arrecadação/convênio) e chave de acesso da NF-e.
 * Regras da FEBRABAN e do Manual de Orientação do Contribuinte (NF-e).
 * Tudo roda no navegador.
 */
import { formatCnpj, validateCnpj } from "./cnpj";
import { validateCpf } from "./devtools";

const onlyDigits = (s: string) => s.replace(/\D/g, "");

/** Módulo 10: pesos 2,1,2,1… da direita; soma os algarismos de cada produto. */
export const mod10 = (digits: string): number => {
  let sum = 0;
  let w = 2;
  for (let i = digits.length - 1; i >= 0; i--) {
    const p = Number(digits[i]) * w;
    sum += p > 9 ? Math.floor(p / 10) + (p % 10) : p;
    w = w === 2 ? 1 : 2;
  }
  return (10 - (sum % 10)) % 10;
};

/** Soma do módulo 11 com pesos 2..9 da direita (o valor de cada caractere é o código − 48). */
const mod11Sum = (chars: string): number => {
  let sum = 0;
  let w = 2;
  for (let i = chars.length - 1; i >= 0; i--) {
    sum += (chars.charCodeAt(i) - 48) * w;
    w = w === 9 ? 2 : w + 1;
  }
  return sum % 11;
};

/** DV geral do boleto bancário: 11 − resto; 0, 10 e 11 viram 1. */
export const mod11Bank = (digits: string): number => {
  const dv = 11 - mod11Sum(digits);
  return dv === 0 || dv === 10 || dv === 11 ? 1 : dv;
};

/** DV da arrecadação (convênio) e da NF-e: resto 0 ou 1 vira 0. */
export const mod11Zero = (chars: string): number => {
  const r = mod11Sum(chars);
  return r < 2 ? 0 : 11 - r;
};

const BANKS: Record<string, string> = {
  "001": "Banco do Brasil",
  "033": "Santander",
  "041": "Banrisul",
  "070": "BRB",
  "077": "Inter",
  "085": "Ailos",
  "104": "Caixa",
  "208": "BTG Pactual",
  "212": "Original",
  "237": "Bradesco",
  "260": "Nubank",
  "290": "PagBank",
  "323": "Mercado Pago",
  "336": "C6 Bank",
  "341": "Itaú",
  "380": "PicPay",
  "422": "Safra",
  "748": "Sicredi",
  "756": "Sicoob",
};

const SEGMENTS: Record<string, string> = {
  "1": "Prefeituras",
  "2": "Saneamento",
  "3": "Energia elétrica e gás",
  "4": "Telecomunicações",
  "5": "Órgãos governamentais",
  "6": "Carnês e assemelhados",
  "7": "Multas de trânsito",
  "9": "Uso exclusivo do banco",
};

const DAY = 86_400_000;
const OLD_BASE = Date.UTC(1997, 9, 7); // fator 0 (ciclo antigo)
const NEW_BASE = Date.UTC(2025, 1, 22); // fator 1000 (novo ciclo, desde 22/02/2025)

/** Fator de vencimento → data. O fator recomeçou em 1000 em 22/02/2025; vale a data mais perto de hoje. */
export const dueFromFactor = (factor: number, now = Date.now()): Date | null => {
  if (factor === 0) return null;
  const old = OLD_BASE + factor * DAY;
  const next = NEW_BASE + (factor - 1000) * DAY;
  return new Date(Math.abs(next - now) < Math.abs(old - now) ? next : old);
};

/** Data → fator de vencimento (ciclo atual). */
export const factorFromDue = (due: Date): number => {
  const days = Math.round(
    (Date.UTC(due.getUTCFullYear(), due.getUTCMonth(), due.getUTCDate()) - NEW_BASE) / DAY,
  );
  if (days >= 0) return 1000 + (days % 9000);
  return Math.round((due.getTime() - OLD_BASE) / DAY);
};

const brl = (cents: number) =>
  (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });

export type BoletoResult =
  | {
      ok: true;
      kind: "bancario" | "arrecadacao";
      barcode: string;
      line: string;
      lineFormatted: string;
      amount: string | null;
      due: Date | null;
      fields: [string, string][];
    }
  | { ok: false; message: string };

const formatBankLine = (l: string) =>
  `${l.slice(0, 5)}.${l.slice(5, 10)} ${l.slice(10, 15)}.${l.slice(15, 21)} ${l.slice(21, 26)}.${l.slice(26, 32)} ${l.slice(32, 33)} ${l.slice(33)}`;
const formatConvLine = (l: string) =>
  [0, 12, 24, 36].map((i) => `${l.slice(i, i + 11)}-${l.slice(i + 11, i + 12)}`).join(" ");

/** Código de barras bancário (44) → linha digitável (47). */
export const bankBarcodeToLine = (b: string): string => {
  const f1 = b.slice(0, 4) + b.slice(19, 24);
  const f2 = b.slice(24, 34);
  const f3 = b.slice(34, 44);
  return `${f1}${mod10(f1)}${f2}${mod10(f2)}${f3}${mod10(f3)}${b[4]}${b.slice(5, 19)}`;
};

/** Linha digitável bancária (47) → código de barras (44). */
export const bankLineToBarcode = (l: string): string =>
  l.slice(0, 4) + l[32] + l.slice(33, 47) + l.slice(4, 9) + l.slice(10, 20) + l.slice(21, 31);

const convDv = (idValue: string) => (idValue === "6" || idValue === "7" ? mod10 : mod11Zero);

const parseBank = (barcode: string, given: string | null, now: number): BoletoResult => {
  const line = bankBarcodeToLine(barcode);
  if (given) {
    const fields = [
      [0, 9, 9],
      [10, 20, 20],
      [21, 31, 31],
    ] as const;
    for (const [n, [a, b, dv]] of fields.entries()) {
      const want = mod10(given.slice(a, b));
      if (Number(given[dv]) !== want)
        return { ok: false, message: `Dígito do campo ${n + 1} errado: deveria ser ${want}.` };
    }
  }
  const general = mod11Bank(barcode.slice(0, 4) + barcode.slice(5));
  if (Number(barcode[4]) !== general)
    return { ok: false, message: `Dígito verificador geral errado: deveria ser ${general}.` };
  const bank = barcode.slice(0, 3);
  const factor = Number(barcode.slice(5, 9));
  const cents = Number(barcode.slice(9, 19));
  const due = dueFromFactor(factor, now);
  return {
    ok: true,
    kind: "bancario",
    barcode,
    line,
    lineFormatted: formatBankLine(line),
    amount: cents ? brl(cents) : null,
    due,
    fields: [
      ["Banco", `${bank}${BANKS[bank] ? ` · ${BANKS[bank]}` : ""}`],
      ["Moeda", barcode[3] === "9" ? "9 · Real" : (barcode[3] ?? "")],
      ["Vencimento", due ? due.toLocaleDateString("pt-BR", { timeZone: "UTC" }) : "sem vencimento"],
      ["Fator de vencimento", String(factor)],
      ["Valor", cents ? brl(cents) : "em aberto (o pagador digita)"],
      ["Campo livre (do banco)", barcode.slice(19)],
      ["DV geral", barcode[4] ?? ""],
    ],
  };
};

const parseConv = (barcode: string, given: string | null): BoletoResult => {
  const idValue = barcode[2] ?? "";
  const dvFn = convDv(idValue);
  if (!"6789".includes(idValue))
    return {
      ok: false,
      message: "Identificador de valor inválido (3º dígito deve ser 6, 7, 8 ou 9).",
    };
  if (given) {
    for (let i = 0; i < 4; i++) {
      const block = given.slice(i * 12, i * 12 + 11);
      const want = dvFn(block);
      if (Number(given[i * 12 + 11]) !== want)
        return { ok: false, message: `Dígito do bloco ${i + 1} errado: deveria ser ${want}.` };
    }
  }
  const general = dvFn(barcode.slice(0, 3) + barcode.slice(4));
  if (Number(barcode[3]) !== general)
    return { ok: false, message: `Dígito verificador geral errado: deveria ser ${general}.` };
  const line = [0, 11, 22, 33]
    .map((i) => barcode.slice(i, i + 11) + dvFn(barcode.slice(i, i + 11)))
    .join("");
  const real = idValue === "6" || idValue === "8";
  const cents = Number(barcode.slice(4, 15));
  return {
    ok: true,
    kind: "arrecadacao",
    barcode,
    line,
    lineFormatted: formatConvLine(line),
    amount: real && cents ? brl(cents) : null,
    due: null,
    fields: [
      ["Tipo", "Arrecadação (contas de consumo, tributos, convênios)"],
      ["Segmento", `${barcode[1]} · ${SEGMENTS[barcode[1] ?? ""] ?? "desconhecido"}`],
      [
        "Valor",
        real ? (cents ? brl(cents) : "zero") : `referência ${cents} (não é valor em reais)`,
      ],
      ["Cálculo dos dígitos", idValue === "6" || idValue === "7" ? "módulo 10" : "módulo 11"],
      ["Empresa / órgão", barcode.slice(15, 19)],
      ["Campo livre", barcode.slice(19)],
    ],
  };
};

/** Lê boleto a partir da linha digitável (47 ou 48) ou do código de barras (44). */
export const parseBoleto = (input: string, now = Date.now()): BoletoResult => {
  const d = onlyDigits(input);
  if (d.length === 44) return d[0] === "8" ? parseConv(d, null) : parseBank(d, null, now);
  if (d.length === 47) return parseBank(bankLineToBarcode(d), d, now);
  if (d.length === 48) {
    if (d[0] !== "8")
      return { ok: false, message: "Linha de 48 dígitos é de arrecadação e começa com 8." };
    const barcode = [0, 12, 24, 36].map((i) => d.slice(i, i + 11)).join("");
    return parseConv(barcode, d);
  }
  return {
    ok: false,
    message: `Tem ${d.length} dígitos. Use a linha digitável (47 ou 48) ou o código de barras (44).`,
  };
};

/** Monta um boleto bancário válido para testes (campo livre aleatório). */
export const buildTestBoleto = (opts: {
  bank: string;
  cents: number;
  due: Date;
  rand?: () => number;
}): string => {
  const rand = opts.rand ?? Math.random;
  const free = Array.from({ length: 25 }, () => Math.floor(rand() * 10)).join("");
  const body = `${opts.bank.padStart(3, "0").slice(0, 3)}9${String(factorFromDue(opts.due)).padStart(4, "0")}${String(Math.round(opts.cents)).padStart(10, "0")}${free}`;
  const dv = mod11Bank(body);
  return bankBarcodeToLine(`${body.slice(0, 4)}${dv}${body.slice(4)}`);
};

// ---------------- NF-e ----------------

const UF: Record<string, string> = {
  "11": "RO",
  "12": "AC",
  "13": "AM",
  "14": "RR",
  "15": "PA",
  "16": "AP",
  "17": "TO",
  "21": "MA",
  "22": "PI",
  "23": "CE",
  "24": "RN",
  "25": "PB",
  "26": "PE",
  "27": "AL",
  "28": "SE",
  "29": "BA",
  "31": "MG",
  "32": "ES",
  "33": "RJ",
  "35": "SP",
  "41": "PR",
  "42": "SC",
  "43": "RS",
  "50": "MS",
  "51": "MT",
  "52": "GO",
  "53": "DF",
};
const MODELS: Record<string, string> = {
  "55": "NF-e (nota fiscal eletrônica)",
  "65": "NFC-e (nota do consumidor)",
  "57": "CT-e (conhecimento de transporte)",
  "58": "MDF-e (manifesto de documentos)",
  "67": "CT-e OS",
  "59": "CF-e SAT",
};
const EMISSION: Record<string, string> = {
  "1": "Normal",
  "2": "Contingência FS-IA",
  "4": "Contingência EPEC",
  "5": "Contingência FS-DA",
  "6": "Contingência SVC-AN",
  "7": "Contingência SVC-RS",
  "9": "Contingência off-line (NFC-e)",
  "0": "Formato antigo (chaves de antes de 2010)",
};

export type NfeResult =
  | { ok: true; key: string; formatted: string; fields: [string, string][] }
  | { ok: false; message: string };

/** Valida e explica a chave de acesso de 44 posições (aceita CNPJ alfanumérico). */
export const parseNfeKey = (input: string): NfeResult => {
  const k = input.toUpperCase().replace(/[\s.\-/]/g, "");
  if (k.length !== 44)
    return { ok: false, message: `A chave tem 44 posições; esta tem ${k.length}.` };
  if (!/^\d{6}[0-9A-Z]{12}\d{26}$/.test(k))
    return { ok: false, message: "Só números (o CNPJ, nas posições 7 a 20, pode ter letras)." };
  const want = mod11Zero(k.slice(0, 43));
  if (Number(k[43]) !== want)
    return { ok: false, message: `Dígito verificador errado: deveria ser ${want}.` };
  const uf = k.slice(0, 2);
  const cnpj = k.slice(6, 20);
  const cnpjOk = validateCnpj(cnpj);
  // Emitente: CNPJ (inclusive o do Banco do Brasil, 00.000.000/0001-91). Só se não for um CNPJ
  // válido e começar com 000 é que pode ser o CPF de um produtor rural.
  const cpf = cnpj.slice(3);
  const ruralCpf = !cnpjOk.ok && cnpj.startsWith("000") && validateCpf(cpf).ok;
  const doc = ruralCpf
    ? `CPF ${cpf.slice(0, 3)}.***.***-${cpf.slice(9)} (produtor rural)`
    : formatCnpj(cnpj);
  return {
    ok: true,
    key: k,
    formatted: k.replace(/(.{4})/g, "$1 ").trim(),
    fields: [
      ["UF", `${uf} · ${UF[uf] ?? "código desconhecido"}`],
      ["Emissão (ano/mês)", `${k.slice(4, 6)}/20${k.slice(2, 4)}`],
      ["Emitente", `${doc}${cnpjOk.ok || ruralCpf ? "" : " (CNPJ com dígito inválido)"}`],
      ["Modelo", `${k.slice(20, 22)} · ${MODELS[k.slice(20, 22)] ?? "outro"}`],
      ["Série", String(Number(k.slice(22, 25)))],
      ["Número", Number(k.slice(25, 34)).toLocaleString("pt-BR")],
      ["Forma de emissão", `${k[34]} · ${EMISSION[k[34] ?? ""] ?? "outra"}`],
      ["Código numérico", k.slice(35, 43)],
      ["Dígito verificador", k[43] ?? ""],
    ],
  };
};

/** Monta uma chave válida para testes. */
export const buildTestNfeKey = (opts: {
  uf: string;
  yymm: string;
  cnpj: string;
  model?: string;
  serie?: number;
  number: number;
  code?: string;
}): string => {
  const base = `${opts.uf}${opts.yymm}${opts.cnpj}${opts.model ?? "55"}${String(opts.serie ?? 1).padStart(3, "0")}${String(opts.number).padStart(9, "0")}1${(opts.code ?? "12345678").padStart(8, "0")}`;
  return base + mod11Zero(base);
};
