/**
 * Grafo do "sistema vivo" (capa) e sua transformação no vaso (Origem).
 * Dados e geometria puros: usados pelo HTML gerado no build e pelas animações.
 */

export interface GraphNode {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly label?: string;
}

export interface GraphEdge {
  readonly from: string;
  readonly to: string;
  /** Mensagens animadas percorrendo a aresta. */
  readonly packet?: "ok" | "retry";
  readonly faint?: boolean;
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

export const viewBox = { width: 560, height: 440 } as const;

export const nodes: readonly GraphNode[] = [
  { id: "form", x: 70, y: 90, label: "Formulário" },
  { id: "whats", x: 70, y: 330, label: "WhatsApp" },
  { id: "api", x: 210, y: 210, label: "API" },
  { id: "valid", x: 330, y: 90, label: "Validação" },
  { id: "queue", x: 350, y: 250, label: "Fila" },
  { id: "ai", x: 230, y: 370, label: "IA" },
  { id: "worker", x: 480, y: 170, label: "Worker" },
  { id: "db", x: 490, y: 340, label: "Banco" },
  { id: "s1", x: 150, y: 40 },
  { id: "s2", x: 270, y: 30 },
  { id: "s3", x: 420, y: 50 },
  { id: "s4", x: 530, y: 85 },
  { id: "s5", x: 140, y: 150 },
  { id: "s6", x: 30, y: 210 },
  { id: "s7", x: 290, y: 165 },
  { id: "s8", x: 420, y: 215 },
  { id: "s9", x: 130, y: 270 },
  { id: "s10", x: 300, y: 310 },
  { id: "s11", x: 400, y: 405 },
  { id: "s12", x: 530, y: 255 },
];

export const edges: readonly GraphEdge[] = [
  { from: "form", to: "api", packet: "ok" },
  { from: "whats", to: "api", packet: "ok" },
  { from: "api", to: "valid", packet: "ok" },
  { from: "valid", to: "queue", packet: "retry" },
  { from: "api", to: "queue" },
  { from: "queue", to: "worker", packet: "ok" },
  { from: "worker", to: "db", packet: "ok" },
  { from: "queue", to: "ai", packet: "ok" },
  { from: "ai", to: "whats" },
  { from: "s1", to: "s2", faint: true },
  { from: "s2", to: "s3", faint: true },
  { from: "s3", to: "s4", faint: true },
  { from: "s5", to: "form", faint: true },
  { from: "s6", to: "s9", faint: true },
  { from: "s7", to: "valid", faint: true },
  { from: "s8", to: "worker", faint: true },
  { from: "s10", to: "queue", faint: true },
  { from: "s11", to: "db", faint: true },
  { from: "s12", to: "db", faint: true },
  { from: "s9", to: "whats", faint: true },
];

export function nodeById(id: string): GraphNode {
  const node = nodes.find((n) => n.id === id);
  if (!node) throw new Error(`Nó desconhecido: ${id}`);
  return node;
}

/** Curva suave horizontal entre dois nós. */
export function edgePath(edge: GraphEdge): string {
  const a = nodeById(edge.from);
  const b = nodeById(edge.to);
  const mx = (a.x + b.x) / 2;
  return `M${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
}

/** Raios do perfil do vaso, do lábio (topo) à base. */
const vaseRadii = [100, 84, 82, 96, 118, 130, 128, 116, 98, 82] as const;
const vaseTop = 60;
const vaseBottom = 400;

/** Pontos do contorno: lado esquerdo de cima para baixo, depois lado direito de baixo para cima. */
export function vaseOutlinePoints(): Point[] {
  const cx = viewBox.width / 2;
  const step = (vaseBottom - vaseTop) / (vaseRadii.length - 1);
  const left = vaseRadii.map((r, i) => ({ x: cx - r, y: vaseTop + i * step }));
  const right = vaseRadii.map((r, i) => ({ x: cx + r, y: vaseTop + i * step })).reverse();
  return [...left, ...right];
}

/**
 * Caminho suave que PASSA por todos os pontos (Catmull-Rom convertido em Bézier cúbica),
 * para que os pontos animados fiquem exatamente sobre o contorno.
 */
export function smoothPath(pts: readonly Point[], closed: boolean): string {
  const n = pts.length;
  const first = pts[0];
  if (!first || n < 2) return "";
  const at = (i: number): Point => {
    if (closed) return pts[(i + n) % n] as Point;
    return pts[Math.max(0, Math.min(n - 1, i))] as Point;
  };
  const r = (v: number) => Math.round(v * 100) / 100;
  let d = `M${r(first.x)} ${r(first.y)}`;
  const segments = closed ? n : n - 1;
  for (let i = 0; i < segments; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${r(c1.x)} ${r(c1.y)}, ${r(c2.x)} ${r(c2.y)}, ${r(p2.x)} ${r(p2.y)}`;
  }
  return closed ? `${d} Z` : d;
}

export function vasePath(): string {
  return smoothPath(vaseOutlinePoints(), true);
}

/** Raio do vaso (unidades do viewBox) numa altura normalizada u ∈ [0,1], do lábio à base. */
export function vaseRadiusAt(u: number): number {
  const n = vaseRadii.length;
  const x = Math.max(0, Math.min(1, u)) * (n - 1);
  const i = Math.min(n - 2, Math.floor(x));
  const t = x - i;
  const get = (k: number) => vaseRadii[Math.max(0, Math.min(n - 1, k))] as number;
  const p0 = get(i - 1);
  const p1 = get(i);
  const p2 = get(i + 1);
  const p3 = get(i + 2);
  // Catmull-Rom uniforme
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t)
  );
}

export const vaseHeight = vaseBottom - vaseTop;

function angleAround(points: readonly Point[]): (p: Point) => number {
  const cx = points.reduce((s, p) => s + p.x, 0) / points.length;
  const cy = points.reduce((s, p) => s + p.y, 0) / points.length;
  return (p) => Math.atan2(p.y - cy, p.x - cx);
}

/**
 * Associa cada nó a um ponto do vaso, preservando a ordem angular
 * (evita que as partículas se cruzem na transformação).
 */
export function assignVaseTargets(): Map<string, Point> {
  const targets = vaseOutlinePoints();
  const nodeAngle = angleAround(nodes);
  const targetAngle = angleAround(targets);
  const sortedNodes = [...nodes].sort((a, b) => nodeAngle(a) - nodeAngle(b));
  const sortedTargets = [...targets].sort((a, b) => targetAngle(a) - targetAngle(b));
  const result = new Map<string, Point>();
  sortedNodes.forEach((n, i) => {
    const t = sortedTargets[i];
    if (t) result.set(n.id, t);
  });
  return result;
}
