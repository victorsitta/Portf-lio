import { describe, expect, it } from "vitest";
import {
  backoffDelay,
  bestStrategy,
  compareStrategies,
  createRandom,
  defaultRetrySimConfig,
  retryDelay,
  STRATEGIES,
  simulateRetries,
} from "./retry-sim";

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

describe("estratégias completas (ep. 1)", () => {
  it("cada estratégia respeita mínimo de 1 e o teto", () => {
    const r = createRandom(3);
    for (const s of STRATEGIES) {
      for (let attempt = 1; attempt <= 6; attempt++) {
        const d = retryDelay(s, attempt, 3, 40, 9, r);
        expect(d).toBeGreaterThanOrEqual(1);
        expect(d).toBeLessThanOrEqual(40);
      }
    }
    expect(retryDelay("immediate", 5, 3, 40, 9, r)).toBe(1);
    expect(retryDelay("backoff", 3, 3, 40, 9, r)).toBe(12);
  });

  it("a prévia continua igual (jitter none/full = backoff/jitter total)", () => {
    const old = simulateRetries({ ...defaultRetrySimConfig, jitter: "full" });
    const now = simulateRetries({ ...defaultRetrySimConfig, strategy: "full" });
    expect(now).toEqual(old);
  });

  it("sem espera desperdiça mais que jitter e jitter atende mais que backoff puro", () => {
    const rows = compareStrategies({ ...defaultRetrySimConfig, buckets: 60 });
    const by = Object.fromEntries(rows.map((r) => [r.strategy, r.result]));
    expect(by.immediate?.rejected).toBeGreaterThan(by.full?.rejected ?? 0);
    expect(by.full?.succeeded).toBeGreaterThanOrEqual(by.backoff?.succeeded ?? 0);
    expect(bestStrategy(rows)).not.toBe("immediate");
  });

  it("todo cliente termina atendido ou desiste, em todas as estratégias", () => {
    for (const { result } of compareStrategies({ ...defaultRetrySimConfig, buckets: 400 })) {
      expect(result.succeeded + result.gaveUp).toBe(defaultRetrySimConfig.clients);
    }
  });
});
