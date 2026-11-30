/**
 * Gráfico do simulador de retries em SVG (texto puro: usado no build e no navegador).
 * Barras empilhadas por instante: atendidas (verde) e recusadas (vermelho), faixa da queda e
 * linha da capacidade.
 */
import type { RetrySimConfig, RetrySimResult } from "./retry-sim";

export const CHART = { width: 640, height: 230, pad: 8 };

export function chartSvg(result: RetrySimResult, cfg: RetrySimConfig): string {
  const { width, height, pad } = CHART;
  const maxY = Math.max(cfg.capacity * 1.4, result.peak, 1);
  const barW = (width - pad * 2) / cfg.buckets;
  const y = (v: number) => height - (v / maxY) * (height - 24);
  const capY = y(cfg.capacity);
  const bars = result.buckets
    .map((b, i) => {
      const x = (pad + i * barW + 1).toFixed(1);
      const w = Math.max(1, barW - 2).toFixed(1);
      const rej =
        b.rejected > 0
          ? `<rect x="${x}" width="${w}" y="${y(b.sent).toFixed(1)}" height="${(height - y(b.rejected)).toFixed(1)}" class="fill-fail/70" rx="1"/>`
          : "";
      const ok =
        b.ok > 0
          ? `<rect x="${x}" width="${w}" y="${y(b.ok).toFixed(1)}" height="${(height - y(b.ok)).toFixed(1)}" class="fill-ok/80" rx="1"/>`
          : "";
      return rej + ok;
    })
    .join("");
  return [
    `<rect x="0" y="0" width="${(pad + barW * cfg.outageBuckets).toFixed(1)}" height="${height}" class="fill-fail/10"/>`,
    `<text x="${pad + 4}" y="14" class="fill-fail font-mono" font-size="10">servidor fora</text>`,
    bars,
    `<line x1="0" x2="${width}" y1="${capY.toFixed(1)}" y2="${capY.toFixed(1)}" class="stroke-fg-muted" stroke-dasharray="4 4" stroke-width="1"/>`,
    `<text x="${width - 4}" y="${(capY - 6).toFixed(1)}" text-anchor="end" class="fill-fg-muted font-mono" font-size="10">capacidade: ${cfg.capacity}/instante</text>`,
  ].join("");
}
