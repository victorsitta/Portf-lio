import { createRandom } from "../../lib/random";

export { createRandom };

/**
 * Simulação determinística de "manada" (thundering herd) com retries.
 * Lógica pura: sem DOM, sem Date.now(), aleatoriedade por semente.
 * Será movida para packages/flow-engine quando o motor nascer (Fase 5).
 */

export type JitterMode = "none" | "full";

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

export function simulateRetries(config: RetrySimConfig): RetrySimResult {
  if (config.clients < 0 || config.capacity < 0 || config.buckets <= 0) {
    throw new RangeError("Configuração inválida para a simulação");
  }

  const random = createRandom(config.seed);
  // schedule[b] = lista com a tentativa atual de cada requisição agendada para o intervalo b
  const schedule: number[][] = Array.from({ length: config.buckets }, () => []);
  for (let i = 0; i < config.clients; i++) schedule[0]?.push(1);

  const buckets: BucketStats[] = [];
  let succeeded = 0;
  let gaveUp = 0;

  for (let b = 0; b < config.buckets; b++) {
    const arrivals = schedule[b] ?? [];
    const serverUp = b >= config.outageBuckets;
    const accepted = serverUp ? Math.min(arrivals.length, config.capacity) : 0;

    succeeded += accepted;
    const failed = arrivals.slice(accepted);

    for (const attempt of failed) {
      if (attempt >= config.maxAttempts) {
        gaveUp++;
        continue;
      }
      const next = b + backoffDelay(attempt, config.baseDelay, config.jitter, random);
      if (next < config.buckets) schedule[next]?.push(attempt + 1);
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
