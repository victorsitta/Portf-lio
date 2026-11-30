import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PROBLEMS, problemOf } from "./problems";

const ids = [
  ...readFileSync(new URL("../../content/solutions.yaml", import.meta.url), "utf-8").matchAll(
    /^- id: (.+)$/gm,
  ),
].map((m) => m[1]?.trim());

describe("catálogo por problema", () => {
  it("todo produto está em exatamente um problema", () => {
    expect(ids.length).toBeGreaterThan(20);
    for (const id of ids) {
      expect(
        PROBLEMS.filter((p) => p.items.includes(id ?? "")),
        id,
      ).toHaveLength(1);
    }
  });
  it("não cita produto que não existe", () => {
    for (const p of PROBLEMS) for (const item of p.items) expect(ids, item).toContain(item);
    expect(problemOf("agente-ia")?.id).toBe("ia");
  });
});
