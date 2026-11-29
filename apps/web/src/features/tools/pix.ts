/** PIX "copia e cola" (BR Code / EMV): lê campo a campo e confere o CRC16. */

export function crc16(text: string): string {
  let crc = 0xffff;
  for (const byte of new TextEncoder().encode(text)) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export interface Tlv {
  id: string;
  value: string;
}

export function parseTlv(text: string): Tlv[] {
  const out: Tlv[] = [];
  let i = 0;
  while (i < text.length) {
    const id = text.slice(i, i + 2);
    const lenText = text.slice(i + 2, i + 4);
    const len = Number(lenText);
    if (!/^\d{2}$/.test(id) || !/^\d{2}$/.test(lenText) || i + 4 + len > text.length) {
      throw new Error(`Campo malformado na posição ${i + 1}.`);
    }
    out.push({ id, value: text.slice(i + 4, i + 4 + len) });
    i += 4 + len;
  }
  return out;
}

const tlv = (id: string, value: string) => `${id}${String(value.length).padStart(2, "0")}${value}`;

/** Monta um BR Code estático (para exemplos e testes). */
export function buildPix(o: {
  key: string;
  name: string;
  city: string;
  amount?: string;
  txid?: string;
}): string {
  const body =
    tlv("00", "01") +
    tlv("26", tlv("00", "br.gov.bcb.pix") + tlv("01", o.key)) +
    tlv("52", "0000") +
    tlv("53", "986") +
    (o.amount ? tlv("54", o.amount) : "") +
    tlv("58", "BR") +
    tlv("59", o.name) +
    tlv("60", o.city) +
    tlv("62", tlv("05", o.txid ?? "***")) +
    "6304";
  return body + crc16(body);
}

export type PixResult =
  | { ok: true; fields: { label: string; value: string }[]; crcOk: boolean; crcExpected: string }
  | { ok: false; message: string };

const labels: Record<string, string> = {
  "00": "Formato",
  "52": "Categoria (MCC)",
  "54": "Valor",
  "58": "País",
  "59": "Recebedor",
  "60": "Cidade",
};

export function decodePix(input: string): PixResult {
  const text = input.trim();
  if (text.slice(-8, -4) !== "6304") {
    return { ok: false, message: "Falta o campo de CRC (6304) no fim." };
  }
  try {
    const fields: { label: string; value: string }[] = [];
    for (const f of parseTlv(text)) {
      if (f.id === "01") {
        // 11 = pode pagar várias vezes (estático); 12 = uma vez só (geralmente dinâmico).
        fields.push({
          label: "Uso",
          value:
            f.value === "12"
              ? "Pagamento único (12)"
              : f.value === "11"
                ? "Reutilizável (11)"
                : f.value,
        });
      } else if (f.id === "26") {
        for (const s of parseTlv(f.value)) {
          if (s.id === "00") fields.push({ label: "Arranjo", value: s.value });
          if (s.id === "01") fields.push({ label: "Chave PIX", value: s.value });
          if (s.id === "02") fields.push({ label: "Descrição", value: s.value });
          // Pix dinâmico (cobrança): o valor e os dados ficam numa URL do banco (payload JWS).
          if (s.id === "25")
            fields.push({ label: "URL da cobrança (Pix dinâmico)", value: s.value });
        }
        const sub = parseTlv(f.value);
        fields.push({
          label: "Tipo",
          value: sub.some((x) => x.id === "25")
            ? "Dinâmico (cobrança com URL)"
            : "Estático (chave)",
        });
      } else if (f.id === "62") {
        const tx = parseTlv(f.value).find((s) => s.id === "05");
        if (tx) fields.push({ label: "Identificador (txid)", value: tx.value });
      } else if (f.id === "53") {
        fields.push({ label: "Moeda", value: f.value === "986" ? "Real (986)" : f.value });
      } else if (labels[f.id]) {
        fields.push({ label: labels[f.id] ?? f.id, value: f.value });
      }
    }
    const crcExpected = crc16(text.slice(0, -4));
    return { ok: true, fields, crcOk: crcExpected === text.slice(-4).toUpperCase(), crcExpected };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "BR Code inválido." };
  }
}
