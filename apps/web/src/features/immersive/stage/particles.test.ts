import { describe, expect, it } from "vitest";
import { vaseHeight, vaseRadiusAt } from "../system-graph";
import {
  buildNetwork,
  buildParticles,
  edgePoint,
  networkLineSegments,
  particleBudget,
  worldScale,
} from "./particles";

describe("buildNetwork", () => {
  const net = buildNetwork();

  it("tem nós na casca do globo e conexões sem repetição", () => {
    for (const p of net.nodes) {
      const r = Math.hypot(...p);
      expect(r).toBeGreaterThan(2.0);
      expect(r).toBeLessThan(2.3);
    }
    const keys = net.edges.map((e) => [e.a, e.b].sort().join("-"));
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("todo nó tem pelo menos uma conexão", () => {
    const connected = new Set(net.edges.flatMap((e) => [e.a, e.b]));
    expect(connected.size).toBe(net.nodes.length);
  });

  it("malha fechada: todo nó tem pelo menos 3 ligações (sem buracos)", () => {
    const degree = new Array(net.nodes.length).fill(0);
    for (const e of net.edges) {
      degree[e.a]++;
      degree[e.b]++;
    }
    expect(Math.min(...degree)).toBeGreaterThanOrEqual(3);
    expect(net.edges.length).toBeGreaterThan(net.nodes.length * 2);
  });

  it("a curva começa e termina nos nós", () => {
    const e = net.edges[0];
    if (!e) throw new Error("sem conexões");
    const a = net.nodes[e.a];
    const b = net.nodes[e.b];
    if (!a || !b) throw new Error("nó ausente");
    expect(edgePoint(a, b, e.bend, 0)).toEqual(a);
    const endPoint = edgePoint(a, b, e.bend, 1);
    for (let k = 0; k < 3; k++) expect(endPoint[k]).toBeCloseTo(b[k] ?? 0);
  });

  it("gera segmentos de linha em pares", () => {
    expect(networkLineSegments(net, 4).length).toBe(net.edges.length * 4 * 6);
  });
});

describe("buildParticles", () => {
  const p = buildParticles(2000);

  it("preenche exatamente a quantidade pedida", () => {
    expect(p.count).toBe(2000);
    expect(p.start).toHaveLength(6000);
    expect(p.vase).toHaveLength(6000);
    const kinds = new Set([0, Math.fround(0.1), 0.5, 1]);
    expect(p.kind.every((k) => kinds.has(k))).toBe(true);
  });

  it("é determinística", () => {
    expect(buildParticles(500, 3).vase).toEqual(buildParticles(500, 3).vase);
  });

  it("todas as posições do vaso ficam dentro do perfil", () => {
    const half = (vaseHeight * worldScale) / 2;
    for (let i = 0; i < p.count; i++) {
      const x = p.vase[i * 3] ?? 0;
      const y = p.vase[i * 3 + 1] ?? 0;
      const z = p.vase[i * 3 + 2] ?? 0;
      expect(Math.abs(y)).toBeLessThanOrEqual(half + 1e-6);
      const u = (half - y) / (2 * half);
      expect(Math.hypot(x, z)).toBeLessThanOrEqual(vaseRadiusAt(u) * worldScale + 1e-3);
    }
  });

  it("tem mensagens em movimento e nós parados", () => {
    let moving = 0;
    let still = 0;
    for (let i = 0; i < p.count; i++) {
      if ((p.kind[i] ?? 0) === 1 && (p.speed[i] ?? 0) > 0) moving++;
      if ((p.speed[i] ?? 0) === 0) still++;
    }
    expect(moving).toBeGreaterThan(50);
    expect(still).toBeGreaterThan(50);
  });

  it("atrasos ficam no intervalo esperado", () => {
    expect(Math.max(...p.delay)).toBeLessThanOrEqual(0.45);
    expect(Math.min(...p.delay)).toBeGreaterThanOrEqual(0);
  });
});

describe("vaseRadiusAt", () => {
  it("passa pelos raios do perfil nas extremidades", () => {
    expect(vaseRadiusAt(0)).toBeCloseTo(100);
    expect(vaseRadiusAt(1)).toBeCloseTo(82);
  });
});

describe("particleBudget", () => {
  it("reduz em telas pequenas e aparelhos fracos", () => {
    expect(particleBudget(375, 3, false)).toBeLessThan(particleBudget(1440, 1, false));
    expect(particleBudget(1440, 1, true)).toBeLessThan(particleBudget(375, 3, false));
  });
});
