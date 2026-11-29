import { describe, expect, it } from "vitest";
import { cnpjCheckDigits, randomCnpj, validateCnpj } from "./cnpj";
import { fromBase64, toBase64 } from "./encoding";
import { decodeJwt } from "./jwt";
import { buildPix, crc16, decodePix } from "./pix";
import { inspectUuid, uuidV7 } from "./uuid";

describe("base64", () => {
  it("ida e volta com acentos", () => {
    const r = fromBase64(toBase64("ação ✓"));
    expect(r.ok && r.text).toBe("ação ✓");
  });
  it("rejeita lixo", () => {
    expect(fromBase64("@@@").ok).toBe(false);
  });
});

describe("jwt", () => {
  const enc = (o: object) =>
    toBase64(JSON.stringify(o)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
  it("decodifica e avisa expiração e alg none", () => {
    const t = `${enc({ alg: "none" })}.${enc({ sub: "1", exp: 1 })}.`;
    const r = decodeJwt(t, new Date(10_000));
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.payload.sub).toBe("1");
      expect(r.warnings.join(" ")).toMatch(/none/);
      expect(r.warnings.join(" ")).toMatch(/Expirado/);
    }
  });
  it("exige 3 partes", () => {
    expect(decodeJwt("abc").ok).toBe(false);
  });
});

describe("uuid v7", () => {
  it("guarda o horário e a versão", () => {
    const r = inspectUuid(uuidV7(1_700_000_000_000, new Uint8Array(10)));
    expect(r.ok && r.version).toBe(7);
    expect(r.ok && r.time?.getTime()).toBe(1_700_000_000_000);
  });
});

describe("cnpj", () => {
  it("valida numérico conhecido", () => {
    expect(validateCnpj("11.222.333/0001-81").ok).toBe(true);
    expect(validateCnpj("11.222.333/0001-80").ok).toBe(false);
  });
  it("valida o exemplo alfanumérico da Receita", () => {
    expect(cnpjCheckDigits("12ABC34501DE")).toBe("35");
    const r = validateCnpj("12.ABC.345/01DE-35");
    expect(r.ok && r.alphanumeric).toBe(true);
  });
  it("gera CNPJ válido", () => {
    let s = 1;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
    expect(validateCnpj(randomCnpj(rand)).ok).toBe(true);
  });
});

describe("pix", () => {
  it("CRC16 do valor de referência", () => {
    expect(crc16("123456789")).toBe("29B1");
  });
  it("monta e lê um BR Code", () => {
    const code = buildPix({
      key: "exemplo@exemplo.com",
      name: "LOJA EXEMPLO",
      city: "SAO CARLOS",
      amount: "10.00",
    });
    const r = decodePix(code);
    expect(r.ok && r.crcOk).toBe(true);
    expect(r.ok && r.fields.find((f) => f.label === "Valor")?.value).toBe("10.00");
    const broken = decodePix(`${code.slice(0, -1)}${code.endsWith("0") ? "1" : "0"}`);
    expect(broken.ok && broken.crcOk).toBe(false);
  });

  it("reconhece Pix dinâmico (URL da cobrança no subcampo 25)", () => {
    const tlv = (id: string, v: string) => `${id}${String(v.length).padStart(2, "0")}${v}`;
    const body =
      tlv("00", "01") +
      tlv("01", "12") +
      tlv("26", tlv("00", "br.gov.bcb.pix") + tlv("25", "pix.exemplo.com/qr/v2/cobv/9f2c")) +
      tlv("52", "0000") +
      tlv("53", "986") +
      tlv("58", "BR") +
      tlv("59", "LOJA EXEMPLO") +
      tlv("60", "SAO CARLOS") +
      tlv("62", tlv("05", "***")) +
      "6304";
    const r = decodePix(body + crc16(body));
    expect(r.ok && r.crcOk).toBe(true);
    const get = (l: string) => (r.ok ? r.fields.find((f) => f.label === l)?.value : undefined);
    expect(get("Tipo")).toMatch(/Dinâmico/);
    expect(get("URL da cobrança (Pix dinâmico)")).toBe("pix.exemplo.com/qr/v2/cobv/9f2c");
    expect(get("Uso")).toMatch(/único/);
  });
});
