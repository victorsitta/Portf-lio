/**
 * Laboratório: algoritmos de sistemas distribuídos, puros e testados, que alimentam as simulações.
 * Cada função recebe o tempo de fora (nada de Date.now escondido), então dá para testar e reproduzir.
 */

// ---------- Limitador de requisições ----------

/** Token bucket: o balde enche `rate` fichas por segundo até `capacity`; cada requisição gasta uma. */
export type Bucket = { tokens: number; at: number };
export const tokenBucket = (capacity: number, ratePerSec: number) => ({
  start: (now: number): Bucket => ({ tokens: capacity, at: now }),
  take(b: Bucket, now: number): { ok: boolean; bucket: Bucket } {
    const refilled = Math.min(capacity, b.tokens + ((now - b.at) / 1000) * ratePerSec);
    if (refilled >= 1) return { ok: true, bucket: { tokens: refilled - 1, at: now } };
    return { ok: false, bucket: { tokens: refilled, at: now } };
  },
});

/** Janela deslizante: no máximo `limit` requisições nos últimos `windowMs`. */
export const slidingWindow = (limit: number, windowMs: number) => ({
  take(log: number[], now: number): { ok: boolean; log: number[] } {
    const kept = log.filter((t) => now - t < windowMs);
    if (kept.length < limit) return { ok: true, log: [...kept, now] };
    return { ok: false, log: kept };
  },
});

// ---------- Circuit breaker ----------

export type BreakerState = "fechado" | "aberto" | "meio-aberto";
export type Breaker = { state: BreakerState; failures: number; openedAt: number };

/**
 * Fechado: passa tudo e conta falhas seguidas. Ao chegar em `threshold`, abre.
 * Aberto: recusa na hora (sem esperar o serviço lento) por `cooldownMs`.
 * Meio-aberto: deixa uma tentativa passar; sucesso fecha, falha abre de novo.
 */
export const circuitBreaker = (threshold: number, cooldownMs: number) => ({
  start: (): Breaker => ({ state: "fechado", failures: 0, openedAt: 0 }),
  /** Pode chamar o serviço agora? (e o estado depois de olhar o relógio) */
  allow(b: Breaker, now: number): { allowed: boolean; breaker: Breaker } {
    if (b.state === "aberto" && now - b.openedAt >= cooldownMs)
      return { allowed: true, breaker: { ...b, state: "meio-aberto" } };
    return { allowed: b.state !== "aberto", breaker: b };
  },
  record(b: Breaker, success: boolean, now: number): Breaker {
    if (success) return { state: "fechado", failures: 0, openedAt: 0 };
    const failures = b.failures + 1;
    if (b.state === "meio-aberto" || failures >= threshold)
      return { state: "aberto", failures, openedAt: now };
    return { ...b, failures };
  },
});

// ---------- Cache LRU ----------

/** Cache LRU (o menos usado recentemente sai primeiro). Imutável: devolve a lista nova. */
export type LruResult = { hit: boolean; keys: string[]; evicted: string | null };
export const lruAccess = (keys: string[], key: string, capacity: number): LruResult => {
  const hit = keys.includes(key);
  const rest = keys.filter((k) => k !== key);
  const next = [key, ...rest];
  const evicted = next.length > capacity ? (next[next.length - 1] ?? null) : null;
  return { hit, keys: next.slice(0, capacity), evicted };
};

// ---------- Hashing consistente ----------

/**
 * FNV-1a de 32 bits + mistura final do MurmurHash3: rápido, estável (a mesma chave cai sempre
 * no mesmo ponto) e bem espalhado mesmo para textos curtos e parecidos ("A#0", "A#1"…).
 */
export const fnv1a = (s: string): number => {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
};

export type Ring = { point: number; node: string }[];

/** Anel com `vnodes` pontos virtuais por servidor (espalha melhor a carga). */
export const buildRing = (nodes: string[], vnodes = 40): Ring =>
  nodes
    .flatMap((node) =>
      Array.from({ length: vnodes }, (_, i) => ({ point: fnv1a(`${node}#${i}`), node })),
    )
    .sort((a, b) => a.point - b.point);

/** Servidor responsável pela chave: o primeiro ponto do anel no sentido horário. */
export const nodeFor = (ring: Ring, key: string): string | undefined => {
  if (!ring.length) return undefined;
  const h = fnv1a(key);
  let lo = 0;
  let hi = ring.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if ((ring[mid]?.point ?? 0) < h) lo = mid + 1;
    else hi = mid;
  }
  return (ring[lo] ?? ring[0])?.node;
};

/** Quantas chaves mudam de servidor entre dois anéis (mostra a vantagem sobre `hash % n`). */
export const moved = (
  keys: string[],
  a: (k: string) => string | undefined,
  b: (k: string) => string | undefined,
) => keys.filter((k) => a(k) !== b(k)).length;

// ---------- Busca do RAG (TF-IDF) ----------

const STOP = new Set(
  "a o e de da do das dos em no na nos nas um uma para por com que se ao os as é ou mais como seu sua já não".split(
    " ",
  ),
);

export const tokenize = (text: string): string[] =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOP.has(w));

/** Quebra o documento em pedaços (chunks) por frase, com até `max` palavras cada. */
export const chunk = (text: string, max = 40): string[] => {
  const out: string[] = [];
  let cur: string[] = [];
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    const words = sentence.split(/\s+/).filter(Boolean);
    if (cur.length && cur.length + words.length > max) {
      out.push(cur.join(" "));
      cur = [];
    }
    cur.push(...words);
  }
  if (cur.length) out.push(cur.join(" "));
  return out;
};

export type Scored = { index: number; text: string; score: number; terms: string[] };

/** Ranqueia os pedaços pela pergunta com TF-IDF e similaridade de cosseno. */
export const rank = (chunks: string[], question: string, k = 3): Scored[] => {
  const docs = chunks.map(tokenize);
  const df = new Map<string, number>();
  for (const d of docs) for (const w of new Set(d)) df.set(w, (df.get(w) ?? 0) + 1);
  const idf = (w: string) => Math.log((1 + docs.length) / (1 + (df.get(w) ?? 0))) + 1;
  const vec = (tokens: string[]) => {
    const tf = new Map<string, number>();
    for (const w of tokens) tf.set(w, (tf.get(w) ?? 0) + 1);
    const v = new Map<string, number>();
    for (const [w, n] of tf) v.set(w, (n / tokens.length) * idf(w));
    return v;
  };
  const norm = (v: Map<string, number>) =>
    Math.sqrt([...v.values()].reduce((s, x) => s + x * x, 0)) || 1;
  const q = vec(tokenize(question));
  const qn = norm(q);
  return docs
    .map((d, index) => {
      const v = vec(d);
      let dot = 0;
      const terms: string[] = [];
      for (const [w, x] of q) {
        const y = v.get(w);
        if (y) {
          dot += x * y;
          terms.push(w);
        }
      }
      return { index, text: chunks[index] ?? "", score: dot / (qn * norm(v)), terms };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
};

// ---------- Idempotência ----------

export type Delivery = { order: number; attempt: number };
export type DeliveryResult = Delivery & { action: "cobrou" | "ignorou" };

/**
 * O provedor manda "pagamento aprovado" e espera a confirmação. Se a confirmação se perde
 * (rede, timeout), ele manda de novo. `lostAck(order, attempt)` diz se aquela confirmação se perdeu.
 */
export const simulateDeliveries = (
  orders: number,
  lostAck: (order: number, attempt: number) => boolean,
  maxAttempts = 4,
): Delivery[] => {
  const out: Delivery[] = [];
  for (let order = 1; order <= orders; order++) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      out.push({ order, attempt });
      if (!lostAck(order, attempt)) break;
    }
  }
  return out;
};

/** Processa as entregas. Com chave de idempotência, a mesma ordem só é cobrada uma vez. */
export const processDeliveries = (
  deliveries: Delivery[],
  idempotent: boolean,
): { results: DeliveryResult[]; charges: number; doubled: number } => {
  const seen = new Set<number>();
  const results = deliveries.map((d) => {
    if (idempotent && seen.has(d.order)) return { ...d, action: "ignorou" as const };
    seen.add(d.order);
    return { ...d, action: "cobrou" as const };
  });
  const charges = results.filter((r) => r.action === "cobrou").length;
  const orders = new Set(deliveries.map((d) => d.order)).size;
  return { results, charges, doubled: charges - orders };
};
