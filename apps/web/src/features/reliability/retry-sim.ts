import { createRandom } from "../../lib/random";

export { createRandom };

/**
 * "Sistemas que não caem" · Ep. 1: retries, backoff e jitter.
 * Simulação determinística de "manada" (thundering herd): o servidor cai, todos os clientes
 * tentam de novo e a estratégia de espera decide se ele volta ou cai de novo.
 * Lógica pura: sem DOM, sem Date.now(), aleatoriedade por semente.
 */

/** Compatível com a prévia: "none" = backoff puro, "full" = jitter total. */
export type JitterMode = "none" | "full";

export type RetryStrategy = "immediate" | "backoff" | "full" | "equal" | "decorrelated";

export const STRATEGIES: readonly RetryStrategy[] = [
  "immediate",
  "backoff",
  "full",
  "equal",
  "decorrelated",
];

export const STRATEGY_INFO: Record<
  RetryStrategy,
  { name: string; short: string; why: string; code: string }
> = {
  immediate: {
    name: "Sem espera",
    short: "tenta de novo na hora",
    why: "Todo mundo volta no instante seguinte. É o jeito mais rápido de derrubar o servidor de novo.",
    code: "const delay = () => 1;",
  },
  backoff: {
    name: "Backoff",
    short: "espera dobra a cada falha",
    why: "Espera mais a cada falha, mas todos esperam o mesmo tanto: as tentativas voltam juntas, em ondas.",
    code: "const delay = (attempt) =>\n  Math.min(cap, base * 2 ** attempt);",
  },
  full: {
    name: "Jitter total",
    short: "sorteia entre 0 e o teto",
    why: "Sorteia a espera entre zero e o teto do backoff. As tentativas se espalham e o servidor respira.",
    code: "const delay = (attempt) =>\n  Math.random() * Math.min(cap, base * 2 ** attempt);",
  },
  equal: {
    name: "Jitter igual",
    short: "metade fixa, metade sorteada",
    why: "Garante uma espera mínima (metade do teto) e sorteia o resto. Menos picos, sem tentar cedo demais.",
    code: "const delay = (attempt) => {\n  const t = Math.min(cap, base * 2 ** attempt);\n  return t / 2 + Math.random() * (t / 2);\n};",
  },
  decorrelated: {
    name: "Decorrelacionado",
    short: "sorteia a partir da última espera",
    why: "Cada espera nasce da anterior (entre a base e o triplo dela). É a estratégia recomendada pela AWS.",
    code: "let sleep = base;\nconst delay = () =>\n  (sleep = Math.min(cap, base + Math.random() * (sleep * 3 - base)));",
  },
};

export interface RetrySimConfig {
  readonly clients: number;
  /** Requisições que o servidor atende por intervalo. */
  readonly capacity: number;
  readonly buckets: number;
  /** Intervalos em que o servidor está fora do ar no início. */
  readonly outageBuckets: number;
  /** Atraso base do backoff, em intervalos. */
  readonly baseDelay: number;
  readonly maxAttempts: number;
  readonly jitter: JitterMode;
  /** Estratégia completa (se vier, vale mais que `jitter`). */
  readonly strategy?: RetryStrategy;
  /** Espera máxima, em intervalos. */
  readonly maxDelay?: number;
  readonly seed: number;
}

export interface BucketStats {
  readonly sent: number;
  readonly ok: number;
  readonly rejected: number;
}

export interface RetrySimResult {
  readonly buckets: readonly BucketStats[];
  readonly peak: number;
  readonly overloadedBuckets: number;
  readonly succeeded: number;
  readonly gaveUp: number;
  /** Requisições desperdiçadas: chegaram e foram recusadas. */
  readonly rejected: number;
  /** Último intervalo em que alguém foi atendido (null se ninguém foi). */
  readonly lastServedBucket: number | null;
}

export const defaultRetrySimConfig: RetrySimConfig = {
  clients: 100,
  capacity: 20,
  buckets: 48,
  outageBuckets: 3,
  baseDelay: 3,
  maxAttempts: 6,
  jitter: "none",
  seed: 42,
};

export function backoffDelay(
  attempt: number,
  baseDelay: number,
  jitter: JitterMode,
  random: () => number,
): number {
  const ceiling = baseDelay * 2 ** (attempt - 1);
  if (jitter === "none") return ceiling;
  return Math.max(1, Math.ceil(random() * ceiling));
}

/** Espera antes da próxima tentativa (em intervalos, no mínimo 1). */
export function retryDelay(
  strategy: RetryStrategy,
  attempt: number,
  base: number,
  cap: number,
  previous: number,
  random: () => number,
): number {
  const ceiling = Math.min(cap, base * 2 ** (attempt - 1));
  switch (strategy) {
    case "immediate":
      return 1;
    case "backoff":
      return Math.max(1, ceiling);
    case "full":
      return Math.max(1, Math.ceil(random() * ceiling));
    case "equal":
      return Math.max(1, Math.ceil(ceiling / 2 + random() * (ceiling / 2)));
    case "decorrelated": {
      const upper = Math.max(base, previous * 3);
      return Math.max(1, Math.min(cap, Math.ceil(base + random() * (upper - base))));
    }
  }
}

const strategyOf = (c: RetrySimConfig): RetryStrategy =>
  c.strategy ?? (c.jitter === "full" ? "full" : "backoff");

export function simulateRetries(config: RetrySimConfig): RetrySimResult {
  if (config.clients < 0 || config.capacity < 0 || config.buckets <= 0) {
    throw new RangeError("Configuração inválida para a simulação");
  }
  const strategy = strategyOf(config);
  const cap = config.maxDelay ?? 64;
  const random = createRandom(config.seed);
  // schedule[b] = tentativas marcadas para o intervalo b (com a espera anterior, para o decorrelacionado)
  const schedule: { attempt: number; prev: number }[][] = Array.from(
    { length: config.buckets },
    () => [],
  );
  for (let i = 0; i < config.clients; i++)
    schedule[0]?.push({ attempt: 1, prev: config.baseDelay });

  const buckets: BucketStats[] = [];
  let succeeded = 0;
  let gaveUp = 0;

  for (let b = 0; b < config.buckets; b++) {
    const arrivals = schedule[b] ?? [];
    const serverUp = b >= config.outageBuckets;
    const accepted = serverUp ? Math.min(arrivals.length, config.capacity) : 0;

    succeeded += accepted;
    const failed = arrivals.slice(accepted);

    for (const req of failed) {
      if (req.attempt >= config.maxAttempts) {
        gaveUp++;
        continue;
      }
      const wait = retryDelay(strategy, req.attempt, config.baseDelay, cap, req.prev, random);
      const next = b + wait;
      if (next < config.buckets) schedule[next]?.push({ attempt: req.attempt + 1, prev: wait });
      else gaveUp++;
    }

    buckets.push({ sent: arrivals.length, ok: accepted, rejected: failed.length });
  }

  let lastServedBucket: number | null = null;
  buckets.forEach((s, i) => {
    if (s.ok > 0) lastServedBucket = i;
  });

  return {
    buckets,
    peak: Math.max(0, ...buckets.map((s) => s.sent)),
    overloadedBuckets: buckets.filter((s) => s.sent > config.capacity).length,
    succeeded,
    gaveUp,
    rejected: buckets.reduce((sum, s) => sum + s.rejected, 0),
    lastServedBucket,
  };
}

/** Roda as cinco estratégias com o mesmo cenário (para o placar). */
export function compareStrategies(
  config: RetrySimConfig,
): { strategy: RetryStrategy; result: RetrySimResult }[] {
  return STRATEGIES.map((strategy) => ({
    strategy,
    result: simulateRetries({ ...config, strategy }),
  }));
}

/** Melhor estratégia do cenário: mais clientes atendidos; empate, menos desperdício. */
export function bestStrategy(
  rows: { strategy: RetryStrategy; result: RetrySimResult }[],
): RetryStrategy {
  const sorted = [...rows].sort(
    (a, b) => b.result.succeeded - a.result.succeeded || a.result.rejected - b.result.rejected,
  );
  return sorted[0]?.strategy ?? "full";
}

/** Cenários prontos para "quebrar você mesmo". */
export const PRESETS: { id: string; label: string; config: Partial<RetrySimConfig> }[] = [
  { id: "padrao", label: "Queda curta", config: { clients: 100, capacity: 20, outageBuckets: 3 } },
  {
    id: "black-friday",
    label: "Black Friday",
    config: { clients: 400, capacity: 40, outageBuckets: 4 },
  },
  {
    id: "queda-longa",
    label: "Queda longa",
    config: { clients: 150, capacity: 20, outageBuckets: 10 },
  },
  {
    id: "servidor-fraco",
    label: "Servidor fraco",
    config: { clients: 120, capacity: 8, outageBuckets: 2 },
  },
];
