import { describe, expect, it } from "vitest";
import { hiddenCount } from "./mobile-more";

describe("hiddenCount", () => {
  it("esconde o que passa do limite", () => {
    expect(hiddenCount(16, 6)).toBe(10);
  });
  it("não cria botão para esconder um item só", () => {
    expect(hiddenCount(7, 6)).toBe(0);
  });
  it("lista curta ou limite inválido não esconde nada", () => {
    expect(hiddenCount(4, 6)).toBe(0);
    expect(hiddenCount(10, Number.NaN)).toBe(0);
    expect(hiddenCount(10, 0)).toBe(0);
  });
});
