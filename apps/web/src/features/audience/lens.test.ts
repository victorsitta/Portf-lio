import { describe, expect, it } from "vitest";
import { cleanPath, lenses, lensFromParam, lensOfPath, shouldWelcome } from "./lens";

describe("lensFromParam", () => {
  it("entende os links antigos (?para=)", () => {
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
});

describe("cada visão é uma página", () => {
  it("tem endereço próprio, com ou sem a barra do fim", () => {
    expect(lensOfPath("/")).toBe("all");
    expect(lensOfPath("/recrutador")).toBe("r");
    expect(lensOfPath("/empresa/")).toBe("e");
    expect(lensOfPath("/dev/")).toBe("d");
    expect(new Set(Object.values(lenses).map((l) => l.path)).size).toBe(4);
  });

  it("página interna não é de nenhuma visão", () => {
    expect(lensOfPath("/projetos")).toBeNull();
    expect(lensOfPath("/dev/outra")).toBeNull();
    expect(cleanPath("/projetos/")).toBe("/projetos");
  });
});

describe("shouldWelcome", () => {
  const base = { search: "", hash: "", fromInside: false, type: "navigate" };
  it("abre a cada chegada de fora e ao recarregar", () => {
    expect(shouldWelcome(base)).toBe(true);
    expect(shouldWelcome({ ...base, search: "?utm=linkedin" })).toBe(true);
    expect(shouldWelcome({ ...base, search: "?para=xyz" })).toBe(true);
    expect(shouldWelcome({ ...base, fromInside: true, type: "reload" })).toBe(true);
  });

  it("não abre para quem já está dentro ou veio com destino certo", () => {
    expect(shouldWelcome({ ...base, fromInside: true })).toBe(false);
    expect(shouldWelcome({ ...base, type: "back_forward" })).toBe(false);
    expect(shouldWelcome({ ...base, search: "?para=tudo" })).toBe(false);
    expect(shouldWelcome({ ...base, hash: "#contato" })).toBe(false);
  });
});
