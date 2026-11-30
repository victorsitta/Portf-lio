import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CATEGORY_BENEFIT, categoryCounts } from "./categories";

/**
 * O catálogo tinha nove rótulos soltos, com "Operação" levando nove soluções e três categorias
 * com uma só. Estes testes seguram as cinco frentes: toda solução cai numa delas, e nenhuma
 * frente fica vazia (uma frente vazia na tela é pior do que uma frente a menos).
 */
const yaml = readFileSync(new URL("../../content/solutions.yaml", import.meta.url), "utf-8");
const categorias = [...yaml.matchAll(/^ {2}category: (.+)$/gm)].map((m) => m[1]?.trim() ?? "");
const lista = categorias.map((category) => ({ data: { category } }));

describe("as cinco frentes do catálogo", () => {
  it("toda solução está numa das cinco", () => {
    expect(categorias.length).toBeGreaterThan(20);
    for (const c of categorias) expect(Object.keys(CATEGORY_BENEFIT), c).toContain(c);
  });

  it("nenhuma frente fica vazia e a soma bate com o catálogo", () => {
    const frentes = categoryCounts(lista);
    expect(frentes).toHaveLength(5);
    for (const f of frentes) expect(f.count, f.name).toBeGreaterThan(0);
    expect(frentes.reduce((t, f) => t + f.count, 0)).toBe(categorias.length);
  });

  it("cada frente explica o benefício sem jargão", () => {
    for (const [nome, beneficio] of Object.entries(CATEGORY_BENEFIT)) {
      expect(beneficio.length, nome).toBeGreaterThan(20);
      expect(beneficio.endsWith("."), nome).toBe(true);
    }
  });
});
