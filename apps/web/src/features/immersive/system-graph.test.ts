import { describe, expect, it } from "vitest";
import {
  assignVaseTargets,
  edgePath,
  edges,
  nodes,
  vaseOutlinePoints,
  vasePath,
  viewBox,
} from "./system-graph";

describe("system graph", () => {
  it("toda aresta liga nós existentes", () => {
    for (const e of edges) expect(() => edgePath(e)).not.toThrow();
  });

  it("ids de nó são únicos", () => {
    expect(new Set(nodes.map((n) => n.id)).size).toBe(nodes.length);
  });

  it("todos os nós cabem no viewBox", () => {
    for (const n of nodes) {
      expect(n.x).toBeGreaterThanOrEqual(0);
      expect(n.x).toBeLessThanOrEqual(viewBox.width);
      expect(n.y).toBeGreaterThanOrEqual(0);
      expect(n.y).toBeLessThanOrEqual(viewBox.height);
    }
  });
});

describe("vase", () => {
  it("tem um ponto de contorno para cada nó (a transformação é 1:1)", () => {
    expect(vaseOutlinePoints()).toHaveLength(nodes.length);
  });

  it("é simétrico em torno do centro", () => {
    const pts = vaseOutlinePoints();
    const half = pts.length / 2;
    const cx = viewBox.width / 2;
    for (let i = 0; i < half; i++) {
      const left = pts[i];
      const right = pts[pts.length - 1 - i];
      expect(left && right && cx - left.x).toBeCloseTo(right ? right.x - cx : 0);
    }
  });

  it("associa cada nó a um ponto diferente", () => {
    const targets = assignVaseTargets();
    expect(targets.size).toBe(nodes.length);
    const keys = new Set([...targets.values()].map((p) => `${p.x},${p.y}`));
    expect(keys.size).toBe(nodes.length);
  });

  it("gera um caminho SVG fechado", () => {
    expect(vasePath()).toMatch(/^M[\d.]+ [\d.]+ .* Z$/);
  });
});
