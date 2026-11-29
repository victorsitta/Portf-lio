/**
 * Geometria das partículas do palco: cada partícula tem uma posição na "rede viva"
 * (andando por uma conexão curva entre nós em 3D) e uma posição no vaso (superfície de torno).
 * Pura e determinística: o shader só interpola entre as duas.
 */
import { createRandom } from "../../../lib/random";
import { vaseHeight, vaseRadiusAt } from "../system-graph";

export type Vec3 = [number, number, number];

export interface Network3D {
  readonly nodes: readonly Vec3[];
  readonly edges: readonly { a: number; b: number; bend: Vec3 }[];
}

export interface ParticleBuffers {
  readonly count: number;
  /** Início e fim da conexão que a partícula percorre (iguais para partículas paradas). */
  readonly start: Float32Array;
  readonly end: Float32Array;
  /** Deslocamento máximo no meio da conexão (curvatura). */
  readonly bend: Float32Array;
  /** Fase inicial [0,1) e velocidade (voltas por segundo) ao longo da conexão. */
  readonly offset: Float32Array;
  readonly speed: Float32Array;
  /** 0 = estrutura, 0.1 = poeira ambiente, 0.5 = nó, 1 = mensagem. */
  readonly kind: Float32Array;
  /** Posição no vaso (antes da rotação). */
  readonly vase: Float32Array;
  /** Atraso individual na transformação [0, 0.45]. */
  readonly delay: Float32Array;
}

/** Unidades do viewBox do SVG → mundo 3D (usado pelo vaso). */
export const worldScale = 0.01;

/** Globo de nós ligados em malha (sem buracos). */
export function buildNetwork(seed = 11, nodeCount = 90): Network3D {
  const random = createRandom(seed);
  // Globo: nós em espiral de Fibonacci (distribuição uniforme), com leve variação de raio.
  const radius = 2.1;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const nodes: Vec3[] = [];
  for (let k = 0; k < nodeCount; k++) {
    const y = 1 - (k / (nodeCount - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const theta = golden * k;
    const r = radius * (0.96 + random() * 0.08);
    nodes.push([Math.cos(theta) * ring * r, y * r, Math.sin(theta) * ring * r]);
  }
  // Malha tipo geodésica: liga todos os vizinhos dentro de ~1,3× o espaçamento médio,
  // o que fecha os buracos (antes, só 3 vizinhos deixavam faixas soltas na esfera).
  const spacing = radius * Math.sqrt((4 * Math.PI) / nodeCount);
  const reach = spacing * 1.3;
  const seen = new Set<string>();
  const edges: { a: number; b: number; bend: Vec3 }[] = [];
  const link = (i: number, j: number) => {
    const key = i < j ? `${i}-${j}` : `${j}-${i}`;
    if (i === j || seen.has(key)) return;
    seen.add(key);
    const n = nodes[i] as Vec3;
    const m = nodes[j] as Vec3;
    const mid: Vec3 = [(n[0] + m[0]) / 2, (n[1] + m[1]) / 2, (n[2] + m[2]) / 2];
    const len = Math.hypot(...mid) || 1;
    const lift = 0.06;
    edges.push({
      a: i,
      b: j,
      bend: [(mid[0] / len) * lift, (mid[1] / len) * lift, (mid[2] / len) * lift],
    });
  };
  nodes.forEach((n, i) => {
    const byDistance = nodes
      .map((m, j) => ({ j, d: Math.hypot(m[0] - n[0], m[1] - n[1], m[2] - n[2]) }))
      .filter((x) => x.j !== i)
      .sort((x, y) => x.d - y.d);
    const near = byDistance.filter((x) => x.d <= reach).slice(0, 6);
    // Garante pelo menos 3 ligações mesmo em pontos mais isolados.
    for (const { j } of near.length >= 3 ? near : byDistance.slice(0, 3)) link(i, j);
  });
  return { nodes, edges };
}

/** Ponto numa conexão curva: interpolação linear + arco senoidal. */
export function edgePoint(a: Vec3, b: Vec3, bend: Vec3, t: number): Vec3 {
  const arc = Math.sin(Math.PI * t);
  return [
    a[0] + (b[0] - a[0]) * t + bend[0] * arc,
    a[1] + (b[1] - a[1]) * t + bend[1] * arc,
    a[2] + (b[2] - a[2]) * t + bend[2] * arc,
  ];
}

export function buildParticles(count: number, seed = 7): ParticleBuffers {
  const random = createRandom(seed);
  const net = buildNetwork();
  const start = new Float32Array(count * 3);
  const end = new Float32Array(count * 3);
  const bend = new Float32Array(count * 3);
  const offset = new Float32Array(count);
  const speed = new Float32Array(count);
  const kind = new Float32Array(count);
  const vase = new Float32Array(count * 3);
  const delay = new Float32Array(count);

  let i = 0;
  const put = (a: Vec3, b: Vec3, bd: Vec3, k: number, s: number): void => {
    if (i >= count) return;
    start.set(a, i * 3);
    end.set(b, i * 3);
    bend.set(bd, i * 3);
    offset[i] = random();
    speed[i] = s;
    kind[i] = k;
    i++;
  };
  const zero: Vec3 = [0, 0, 0];

  // 0) Poeira ambiente: campo amplo e profundo que flutua devagar (vai e volta).
  const ambient = Math.round(count * 0.34);
  for (let k = 0; k < ambient; k++) {
    const a: Vec3 = [(random() - 0.5) * 12, (random() - 0.5) * 8, -3 + random() * 4];
    const b: Vec3 = [a[0] + (random() - 0.5) * 0.6, a[1] + (random() - 0.5) * 0.6, a[2]];
    put(a, b, zero, 0.1, 0.02 + random() * 0.04);
  }

  // 1) Nós: pequenos aglomerados brilhantes.
  const perNode = Math.max(4, Math.round((count * 0.1) / net.nodes.length));
  for (const n of net.nodes) {
    for (let k = 0; k < perNode; k++) {
      const p: Vec3 = [
        n[0] + (random() - 0.5) * 0.09,
        n[1] + (random() - 0.5) * 0.09,
        n[2] + (random() - 0.5) * 0.09,
      ];
      put(p, p, zero, 0.5, 0);
    }
  }

  // 2) Conexões: estrutura lenta + mensagens rápidas, proporcionais ao comprimento.
  const lengths = net.edges.map((e) => {
    const a = net.nodes[e.a] as Vec3;
    const b = net.nodes[e.b] as Vec3;
    return Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  });
  const total = lengths.reduce((s, l) => s + l, 0);
  const remaining = count - i;
  net.edges.forEach((e, idx) => {
    const amount = Math.floor(((lengths[idx] ?? 0) / total) * remaining);
    const a = net.nodes[e.a] as Vec3;
    const b = net.nodes[e.b] as Vec3;
    for (let k = 0; k < amount; k++) {
      const packet = random() < 0.5;
      const forward = random() < 0.5;
      put(
        forward ? a : b,
        forward ? b : a,
        e.bend,
        packet ? 1 : 0,
        packet ? 0.12 + random() * 0.12 : 0.025,
      );
    }
  });
  // Sobras do arredondamento viram poeira ambiente.
  while (i < count) {
    const a: Vec3 = [(random() - 0.5) * 12, (random() - 0.5) * 8, -3 + random() * 4];
    put(a, [a[0] + 0.3, a[1] + 0.2, a[2]], zero, 0.1, 0.03);
  }

  // 3) Vaso: superfície de torno + anel do lábio + disco da base.
  const h = vaseHeight * worldScale;
  for (let p = 0; p < count; p++) {
    const theta = random() * Math.PI * 2;
    const roll = random();
    let u: number;
    let r: number;
    if (roll < 0.08) {
      u = 0;
      r = vaseRadiusAt(0) * worldScale * (0.96 + random() * 0.04);
    } else if (roll < 0.15) {
      u = 1;
      r = vaseRadiusAt(1) * worldScale * Math.sqrt(random());
    } else {
      u = random();
      r = vaseRadiusAt(u) * worldScale;
    }
    vase.set([Math.cos(theta) * r, h / 2 - u * h, Math.sin(theta) * r], p * 3);
    delay[p] = random() * 0.45;
  }

  return { count, start, end, bend, offset, speed, kind, vase, delay };
}

/** Segmentos de linha (pares de pontos) que desenham as conexões curvas. */
export function networkLineSegments(net: Network3D = buildNetwork(), steps = 10): Float32Array {
  const out: number[] = [];
  for (const e of net.edges) {
    const a = net.nodes[e.a] as Vec3;
    const b = net.nodes[e.b] as Vec3;
    for (let s = 0; s < steps; s++) {
      out.push(...edgePoint(a, b, e.bend, s / steps), ...edgePoint(a, b, e.bend, (s + 1) / steps));
    }
  }
  return new Float32Array(out);
}

/** Quantidade de partículas adequada ao aparelho. */
export function particleBudget(width: number, devicePixelRatio: number, lowPower: boolean): number {
  if (lowPower) return 1200;
  if (width < 640) return 2200;
  if (width < 1024) return 3200;
  return devicePixelRatio > 1.5 ? 4200 : 5000;
}
