import { describe, expect, it } from "vitest";
import { backoffDelay, createRandom, defaultRetrySimConfig, simulateRetries } from "./retry-sim";

describe("backoffDelay", () => {
  it("sem jitter dobra a cada tentativa", () => {
    const r = createRandom(1);
    expect([1, 2, 3, 4].map((a) => backoffDelay(a, 3, "none", r))).toEqual([3, 6, 12, 24]);
  });

  it("com jitter fica entre 1 e o teto", () => {
    const r = createRandom(7);
    for (let attempt = 1; attempt <= 5; attempt++) {
      const d = backoffDelay(attempt, 3, "full", r);
      expect(d).toBeGreaterThanOrEqual(1);
      expect(d).toBeLessThanOrEqual(3 * 2 ** (attempt - 1));
    }
  });
});

describe("simulateRetries", () => {
  it("é determinística para a mesma semente", () => {
    const cfg = { ...defaultRetrySimConfig, jitter: "full" as const };
    expect(simulateRetries(cfg)).toEqual(simulateRetries(cfg));
  });

  it("todo cliente termina com sucesso ou desistência", () => {
    for (const jitter of ["none", "full"] as const) {
      const res = simulateRetries({ ...defaultRetrySimConfig, jitter, buckets: 400 });
      expect(res.succeeded + res.gaveUp).toBe(defaultRetrySimConfig.clients);
    }
  });

  it("nunca aceita mais que a capacidade por intervalo", () => {
    const res = simulateRetries({ ...defaultRetrySimConfig, jitter: "none" });
    for (const b of res.buckets) expect(b.ok).toBeLessThanOrEqual(defaultRetrySimConfig.capacity);
  });

  it("não aceita nada durante a queda do servidor", () => {
    const res = simulateRetries(defaultRetrySimConfig);
    for (const b of res.buckets.slice(0, defaultRetrySimConfig.outageBuckets)) {
      expect(b.ok).toBe(0);
    }
  });

  it("jitter espalha a manada: pico menor, menos desperdício, mais clientes atendidos", () => {
    const none = simulateRetries({ ...defaultRetrySimConfig, jitter: "none" });
    const full = simulateRetries({ ...defaultRetrySimConfig, jitter: "full" });
    const peakAfterOutage = (r: typeof none) =>
      Math.max(...r.buckets.slice(defaultRetrySimConfig.outageBuckets).map((b) => b.sent));
    expect(peakAfterOutage(full)).toBeLessThan(peakAfterOutage(none));
    expect(full.rejected).toBeLessThan(none.rejected);
    expect(full.succeeded).toBeGreaterThan(none.succeeded);
  });

  it("sem jitter as tentativas chegam sincronizadas (intervalos vazios entre picos)", () => {
    const none = simulateRetries({ ...defaultRetrySimConfig, jitter: "none" });
    const active = none.buckets.filter((b) => b.sent > 0).length;
    expect(active).toBeLessThanOrEqual(defaultRetrySimConfig.maxAttempts);
  });

  it("rejeita configuração inválida", () => {
    expect(() => simulateRetries({ ...defaultRetrySimConfig, buckets: 0 })).toThrow(RangeError);
  });
});
