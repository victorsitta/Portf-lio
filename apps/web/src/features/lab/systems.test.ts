import { describe, expect, it } from "vitest";
import {
  buildRing,
  chunk,
  circuitBreaker,
  fnv1a,
  lruAccess,
  moved,
  nodeFor,
  processDeliveries,
  rank,
  simulateDeliveries,
  slidingWindow,
  tokenBucket,
} from "./systems";

describe("token bucket", () => {
  it("aceita a rajada até a capacidade e reabastece com o tempo", () => {
    const tb = tokenBucket(3, 1);
    let b = tb.start(0);
    const results = [0, 0, 0, 0].map(() => {
      const r = tb.take(b, 0);
      b = r.bucket;
      return r.ok;
    });
    expect(results).toEqual([true, true, true, false]);
    expect(tb.take(b, 1000).ok).toBe(true);
  });
});

describe("janela deslizante", () => {
  it("limita por janela e libera quando os antigos saem", () => {
    const sw = slidingWindow(2, 1000);
    let log: number[] = [];
    const ok = [0, 100, 200].map((t) => {
      const r = sw.take(log, t);
      log = r.log;
      return r.ok;
    });
    expect(ok).toEqual([true, true, false]);
    expect(sw.take(log, 1050).ok).toBe(true);
  });
});

describe("circuit breaker", () => {
  it("abre depois de falhas seguidas, espera e testa no meio-aberto", () => {
    const cb = circuitBreaker(2, 5000);
    let b = cb.start();
    b = cb.record(b, false, 0);
    expect(b.state).toBe("fechado");
    b = cb.record(b, false, 10);
    expect(b.state).toBe("aberto");
    expect(cb.allow(b, 1000).allowed).toBe(false);
    const half = cb.allow(b, 6000);
    expect(half).toMatchObject({ allowed: true, breaker: { state: "meio-aberto" } });
    expect(cb.record(half.breaker, false, 6000).state).toBe("aberto");
    expect(cb.record(half.breaker, true, 6000).state).toBe("fechado");
  });
});

describe("cache LRU", () => {
  it("sobe o usado para o topo e tira o menos usado", () => {
    let keys: string[] = [];
    for (const k of ["a", "b", "c"]) keys = lruAccess(keys, k, 3).keys;
    expect(keys).toEqual(["c", "b", "a"]);
    const hit = lruAccess(keys, "a", 3);
    expect(hit).toMatchObject({ hit: true, keys: ["a", "c", "b"], evicted: null });
    const miss = lruAccess(hit.keys, "d", 3);
    expect(miss).toMatchObject({ hit: false, keys: ["d", "a", "c"], evicted: "b" });
  });
});

describe("hashing consistente", () => {
  it("é estável e move poucas chaves quando entra um servidor", () => {
    expect(fnv1a("pedido:1")).toBe(fnv1a("pedido:1"));
    const keys = Array.from({ length: 1000 }, (_, i) => `pedido:${i}`);
    const r3 = buildRing(["A", "B", "C"]);
    const r4 = buildRing(["A", "B", "C", "D"]);
    const ring = moved(
      keys,
      (k) => nodeFor(r3, k),
      (k) => nodeFor(r4, k),
    );
    const modulo = moved(
      keys,
      (k) => String(fnv1a(k) % 3),
      (k) => String(fnv1a(k) % 4),
    );
    // Com anel, só ~1/4 das chaves muda; com módulo, ~3/4.
    expect(ring).toBeLessThan(400);
    expect(modulo).toBeGreaterThan(600);
    expect(nodeFor([], "x")).toBeUndefined();
    // Distribuição: com 8 pontos por servidor, nenhum fica com mais da metade das chaves.
    const small = buildRing(["A", "B", "C"], 8);
    const counts = ["A", "B", "C"].map((n) => keys.filter((k) => nodeFor(small, k) === n).length);
    expect(Math.max(...counts)).toBeLessThan(500);
    expect(Math.min(...counts)).toBeGreaterThan(150);
  });
});

describe("RAG com TF-IDF", () => {
  const doc =
    "O prazo de entrega é de 2 dias úteis para São Carlos. Pedidos acima de R$ 200 têm frete grátis. A troca pode ser feita em até 7 dias. O pagamento aceita Pix e cartão em até 3 vezes.";
  it("quebra em pedaços e acha o trecho certo para a pergunta", () => {
    const parts = chunk(doc, 12);
    expect(parts.length).toBeGreaterThan(1);
    const top = rank(parts, "Qual o prazo de entrega?", 1)[0];
    expect(top?.text).toContain("prazo de entrega");
    expect(top?.terms).toContain("entrega");
    expect(rank(parts, "frete gratis")[0]?.text).toContain("frete grátis");
    expect(rank(parts, "xyz inexistente")).toEqual([]);
  });
});

describe("idempotência", () => {
  // Pedido 2 perde a confirmação 2 vezes; pedido 4 perde 1 vez.
  const lost = (o: number, a: number) => (o === 2 && a <= 2) || (o === 4 && a === 1);
  const deliveries = simulateDeliveries(5, lost);
  it("o provedor reenvia quando a confirmação se perde", () => {
    expect(deliveries).toHaveLength(8);
    expect(deliveries.filter((d) => d.order === 2)).toHaveLength(3);
  });
  it("sem chave cobra em dobro; com chave cobra uma vez por pedido", () => {
    expect(processDeliveries(deliveries, false)).toMatchObject({ charges: 8, doubled: 3 });
    const ok = processDeliveries(deliveries, true);
    expect(ok).toMatchObject({ charges: 5, doubled: 0 });
    expect(ok.results.filter((r) => r.action === "ignorou")).toHaveLength(3);
  });
});
