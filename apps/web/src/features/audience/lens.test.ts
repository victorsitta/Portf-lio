import { describe, expect, it } from "vitest";
import { lenses, lensFromParam, shouldWelcome } from "./lens";

describe("lensFromParam", () => {
  it("entende os parâmetros de link", () => {
    expect(lensFromParam("recrutador")).toBe("r");
    expect(lensFromParam("empresa")).toBe("e");
    expect(lensFromParam("dev")).toBe("d");
    expect(lensFromParam("tudo")).toBe("all");
  });

  it("ignora valores desconhecidos ou vazios", () => {
    expect(lensFromParam("admin")).toBeNull();
    expect(lensFromParam("")).toBeNull();
    expect(lensFromParam(null)).toBeNull();
  });

  it("cada lente tem parâmetro único", () => {
    const params = Object.values(lenses).map((l) => l.param);
    expect(new Set(params).size).toBe(params.length);
  });
});

describe("shouldWelcome", () => {
  it("só na primeira visita e sem visão no link", () => {
    expect(shouldWelcome("", null)).toBe(true);
    expect(shouldWelcome("?utm=linkedin", null)).toBe(true);
    expect(shouldWelcome("?para=recrutador", null)).toBe(false);
    expect(shouldWelcome("?para=xyz", null)).toBe(true);
    expect(shouldWelcome("", "all")).toBe(false);
  });
});
