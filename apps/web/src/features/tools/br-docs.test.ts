import { describe, expect, it } from "vitest";
import {
  bankBarcodeToLine,
  bankLineToBarcode,
  buildTestBoleto,
  buildTestNfeKey,
  dueFromFactor,
  factorFromDue,
  mod10,
  mod11Zero,
  parseBoleto,
  parseNfeKey,
} from "./br-docs";

const NOW = Date.UTC(2026, 10, 29);

describe("módulos", () => {
  it("módulo 10 do exemplo clássico da FEBRABAN", () => {
    expect(mod10("01230067896")).toBe(3);
  });
});

describe("fator de vencimento", () => {
  it("usa o novo ciclo (desde 22/02/2025) e o antigo quando mais perto", () => {
    expect(dueFromFactor(1000, NOW)?.toISOString().slice(0, 10)).toBe("2025-02-22");
    expect(
      dueFromFactor(1000, Date.UTC(2000, 6, 1))
        ?.toISOString()
        .slice(0, 10),
    ).toBe("2000-07-03");
    expect(dueFromFactor(0, NOW)).toBeNull();
    expect(factorFromDue(new Date(Date.UTC(2026, 11, 10)))).toBe(1000 + 656);
  });
});

describe("boleto bancário", () => {
  const line = buildTestBoleto({
    bank: "341",
    cents: 8990,
    due: new Date(Date.UTC(2026, 11, 10)),
    rand: () => 0.5,
  });

  it("gera linha válida e lê banco, valor e vencimento", () => {
    expect(line).toHaveLength(47);
    const r = parseBoleto(line, NOW);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.kind).toBe("bancario");
    expect(r.amount).toContain("89,90");
    expect(r.due?.toISOString().slice(0, 10)).toBe("2026-12-10");
    expect(r.fields[0]?.[1]).toBe("341 · Itaú");
  });

  it("converte linha ↔ código de barras", () => {
    const bar = bankLineToBarcode(line);
    expect(bar).toHaveLength(44);
    expect(bankBarcodeToLine(bar)).toBe(line);
    const r = parseBoleto(bar, NOW);
    expect(r.ok && r.line).toBe(line);
  });

  it("aponta o campo com dígito errado", () => {
    const wrong = `${line.slice(0, 9)}${(Number(line[9]) + 1) % 10}${line.slice(10)}`;
    expect(parseBoleto(wrong, NOW)).toMatchObject({
      ok: false,
      message: expect.stringMatching(/campo 1/),
    });
    const wrongGeneral = `${line.slice(0, 32)}${(Number(line[32]) + 1) % 10}${line.slice(33)}`;
    expect(parseBoleto(wrongGeneral, NOW)).toMatchObject({
      ok: false,
      message: expect.stringMatching(/geral/),
    });
    expect(parseBoleto("123", NOW)).toMatchObject({ ok: false });
  });
});

describe("boleto de arrecadação", () => {
  // segmento 3 (energia), valor real em módulo 10, R$ 152,37
  const body = `836${"00000015237"}0123${"4567890123456789012345678"}`;
  const bar = `${body.slice(0, 3)}${mod10(body)}${body.slice(3)}`;
  it("lê segmento e valor e confere os 4 blocos", () => {
    expect(bar).toHaveLength(44);
    const r = parseBoleto(bar, NOW);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.kind).toBe("arrecadacao");
    expect(r.amount).toContain("152,37");
    expect(r.line).toHaveLength(48);
    expect(parseBoleto(r.line, NOW).ok).toBe(true);
    const broken = `${r.line.slice(0, 11)}${(Number(r.line[11]) + 1) % 10}${r.line.slice(12)}`;
    expect(parseBoleto(broken, NOW)).toMatchObject({
      ok: false,
      message: expect.stringMatching(/bloco 1/),
    });
  });
});

describe("chave da NF-e", () => {
  it("valida o exemplo do manual e explica as partes", () => {
    const r = parseNfeKey("5206 0433 0099 1100 2506 5501 2000 0007 8002 6730 1615");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.fields[0]?.[1]).toBe("52 · GO");
    expect(r.fields[3]?.[1]).toMatch(/^55/);
  });

  it("gera chave válida, aceita CNPJ alfanumérico e recusa DV errado", () => {
    const k = buildTestNfeKey({ uf: "35", yymm: "2611", cnpj: "12ABC34501DE35", number: 1234 });
    expect(parseNfeKey(k).ok).toBe(true);
    expect(mod11Zero(k.slice(0, 43))).toBe(Number(k[43]));
    const bad = `${k.slice(0, 43)}${(Number(k[43]) + 1) % 10}`;
    expect(parseNfeKey(bad)).toMatchObject({
      ok: false,
      message: expect.stringMatching(/deveria/),
    });
    expect(parseNfeKey("123")).toMatchObject({ ok: false });
    // CNPJ que começa com 000 (Banco do Brasil) continua sendo CNPJ
    const bb = parseNfeKey(
      buildTestNfeKey({ uf: "53", yymm: "2611", cnpj: "00000000000191", number: 1 }),
    );
    expect(bb.ok && bb.fields[2]?.[1]).toBe("00.000.000/0001-91");
  });
});
