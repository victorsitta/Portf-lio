import { describe, expect, it } from "vitest";
import { barGeometry, formatSpan, monthIndex, yearsBetween } from "./career";

describe("linha do tempo", () => {
  it("conta meses corretamente", () => {
    expect(monthIndex("2018-02") - monthIndex("2018-01")).toBe(1);
    expect(monthIndex("2019-01") - monthIndex("2018-12")).toBe(1);
  });

  it("barra cobrindo o intervalo inteiro ocupa 100%", () => {
    const g = barGeometry({ start: "2018-01", end: "2026-12" }, "2018-01", "2026-12");
    expect(g.left).toBe(0);
    expect(g.width).toBeCloseTo(100);
  });

  it("barra atual vai até o fim do intervalo", () => {
    const g = barGeometry({ start: "2026-08" }, "2018-01", "2026-12");
    expect(g.left + g.width).toBeCloseTo(100);
  });

  it("nunca passa de 100%", () => {
    const g = barGeometry({ start: "2026-11", end: "2027-05" }, "2018-01", "2026-12");
    expect(g.left + g.width).toBeLessThanOrEqual(100 + 1e-9);
  });

  it("lista os anos e formata períodos", () => {
    expect(yearsBetween("2018-01", "2020-06")).toEqual([2018, 2019, 2020]);
    expect(formatSpan({ start: "2022-08", end: "2025-02" })).toBe("ago 2022 – fev 2025");
    expect(formatSpan({ start: "2026-08" })).toBe("ago 2026 – hoje");
  });
});
