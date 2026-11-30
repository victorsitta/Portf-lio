/**
 * Palco WebGL: milhares de partículas que formam o "sistema vivo" e,
 * conforme o scroll, se reorganizam no vaso de concreto girando.
 * Retorna null se WebGL não estiver disponível (a página mostra o SVG de reserva).
 */
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { buildNetwork, buildParticles, networkLineSegments, particleBudget } from "./particles";

export interface StageHandle {
  /** 0 = sistema, 1 = vaso. */
  setProgress(p: number): void;
  /** Opacidade global do palco (sai de cena depois da Origem). */
  setFade(v: number): void;
  destroy(): void;
}

const vertexShader = /* glsl */ `
  attribute vec3 aStart;
  attribute vec3 aEnd;
  attribute vec3 aBend;
  attribute float aOffset;
  attribute float aSpeed;
  attribute float aKind;
  attribute vec3 aVase;
  attribute float aDelay;

  uniform float uTime;
  uniform float uProgress;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uNetOffset;
  uniform float uNetScale;
  uniform vec3 uVaseOffset;
  uniform float uVaseScale;
  uniform vec2 uTilt;
  uniform vec2 uDrag;

  varying float vKind;
  varying float vMix;
  varying float vDepth;

  mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
  mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }

  void main() {
    float phase = aOffset + uTime * aSpeed;
    bool ambient = aKind > 0.05 && aKind < 0.2;
    // Poeira vai e volta (suave); mensagens e estrutura fluem num só sentido.
    float t = ambient ? 0.5 - 0.5 * cos(6.28318 * phase) : fract(phase);
    vec3 net = mix(aStart, aEnd, t) + aBend * sin(3.14159 * t);
    net.xy += 0.015 * vec2(sin(uTime * 0.8 + aOffset * 31.0), cos(uTime * 0.6 + aOffset * 17.0));
    if (!ambient) net = rotY(uTilt.x * 0.35) * rotX(uTilt.y * 0.2 + uDrag.y) * rotY(uTime * 0.09 + uDrag.x) * net;
    else net = rotY(uTilt.x * 0.35) * rotX(uTilt.y * 0.2) * net;
    net = net * uNetScale + uNetOffset;

    vec3 vase = rotX(0.18) * rotY(uTime * 0.22 + uTilt.x * 0.6) * aVase;
    vase = vase * uVaseScale + uVaseOffset;

    float p = smoothstep(aDelay, aDelay + 0.55, uProgress);
    vec3 pos = mix(net, vase, p);
    // No meio da transformação, as partículas abrem um arco (sensação de redemoinho).
    float arc = sin(p * 3.14159);
    pos += arc * vec3(sin(aOffset * 40.0), cos(aOffset * 23.0), sin(aOffset * 13.0)) * 0.45;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float k = aKind > 0.75 ? 1.7 : (aKind > 0.25 ? 1.5 : (ambient ? 0.9 : 0.7));
    gl_PointSize = uSize * uPixelRatio * mix(k, 1.0, p) / -mv.z;
    vKind = aKind;
    vMix = p;
    vDepth = clamp((-mv.z - 4.0) / 4.0, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uViolet;
  uniform vec3 uGray;
  uniform vec3 uConcrete;
  uniform float uFade;
  varying float vKind;
  varying float vMix;
  varying float vDepth;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.1, d);
    bool ambient = vKind > 0.05 && vKind < 0.2;
    vec3 netColor = mix(uGray, uViolet, smoothstep(0.25, 1.0, vKind));
    vec3 color = mix(netColor, uConcrete, vMix);
    float base = vKind > 0.75 ? 1.0 : (ambient ? 0.5 : (vKind > 0.25 ? 0.95 : 0.45));
    float a = alpha * mix(1.0, 0.6, vDepth) * mix(base, 1.0, vMix);
    gl_FragColor = vec4(color, a * uFade);
  }
`;

interface Layout {
  netOffset: Vector3;
  netScale: number;
  vaseOffset: Vector3;
  vaseScale: number;
}

/** Posiciona sistema e vaso conforme o formato da tela (celular, tablet, desktop). */
function computeLayout(camera: PerspectiveCamera, width: number): Layout {
  const visibleH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
  const visibleW = visibleH * camera.aspect;
  if (width < 768) {
    // Celular: sistema centralizado atrás do texto; vaso no terço superior.
    return {
      netOffset: new Vector3(0, -visibleH * 0.12, 0),
      netScale: (visibleW * 0.85) / 4.4,
      vaseOffset: new Vector3(0, visibleH * 0.2, 0),
      vaseScale: Math.min((visibleH * 0.34) / 3.4, (visibleW * 0.62) / 2.6),
    };
  }
  if (width < 1024) {
    // Tablet: sistema à direita, vaso no topo-centro.
    return {
      netOffset: new Vector3(visibleW * 0.14, -visibleH * 0.05, 0),
      netScale: (visibleW * 0.6) / 4.4,
      vaseOffset: new Vector3(0, visibleH * 0.16, 0),
      vaseScale: (visibleH * 0.42) / 3.4,
    };
  }
  // Desktop: sistema à direita (ao lado do texto), vaso à esquerda (texto à direita).
  return {
    netOffset: new Vector3(visibleW * 0.27, -visibleH * 0.02, 0),
    netScale: Math.min((visibleW * 0.38) / 4.4, (visibleH * 0.74) / 4.4),
    vaseOffset: new Vector3(-visibleW * 0.22, 0, 0),
    vaseScale: (visibleH * 0.62) / 3.4,
  };
}

/**
 * @param labelLayer camada HTML com balões [data-stage-label] (tecnologias) que surgem
 *   presos a pontos da esfera, giram com ela e somem. Só no desktop.
 */
export function createParticleStage(
  canvas: HTMLCanvasElement,
  labelLayer: HTMLElement | null = null,
): StageHandle | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);

  const lowPower =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory !== undefined &&
    ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 2;
  const data = buildParticles(particleBudget(window.innerWidth, window.devicePixelRatio, lowPower));

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(data.start, 3));
  geometry.setAttribute("aStart", new BufferAttribute(data.start, 3));
  geometry.setAttribute("aEnd", new BufferAttribute(data.end, 3));
  geometry.setAttribute("aBend", new BufferAttribute(data.bend, 3));
  geometry.setAttribute("aOffset", new BufferAttribute(data.offset, 1));
  geometry.setAttribute("aSpeed", new BufferAttribute(data.speed, 1));
  geometry.setAttribute("aKind", new BufferAttribute(data.kind, 1));
  geometry.setAttribute("aVase", new BufferAttribute(data.vase, 3));
  geometry.setAttribute("aDelay", new BufferAttribute(data.delay, 1));

  const uniforms = {
    uTime: { value: 0 },
    uProgress: { value: 0 },
    uSize: { value: 26 },
    uPixelRatio: { value: 1 },
    uNetOffset: { value: new Vector3() },
    uNetScale: { value: 1 },
    uVaseOffset: { value: new Vector3() },
    uVaseScale: { value: 1 },
    uTilt: { value: { x: 0, y: 0 } },
    uDrag: { value: { x: 0, y: 0 } },
    uViolet: { value: new Color("#b4a2fb") },
    uGray: { value: new Color("#8a8a94") },
    uConcrete: { value: new Color("#d8d2c6") },
    uFade: { value: 1 },
  };
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;

  // Linhas finas das conexões (somem durante a transformação).
  const lineGeometry = new BufferGeometry();
  lineGeometry.setAttribute("position", new BufferAttribute(networkLineSegments(), 3));
  const lineMaterial = new LineBasicMaterial({ color: "#6b6390", transparent: true, opacity: 0.4 });
  const lines = new LineSegments(lineGeometry, lineMaterial);
  const lineGroup = new Group();
  lineGroup.add(lines);

  const scene = new Scene();
  scene.add(lineGroup, points);
  const camera = new PerspectiveCamera(40, 1, 0.1, 50);
  camera.position.set(0, 0, 7);

  let lastW = 0;
  let lastH = 0;
  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // Celular: a barra de endereço some e aparece ao rolar e muda só a altura. Ignora esse vaivém
    // para a esfera não dar saltos (o canvas acompanha pelo CSS).
    if (w === lastW && lastH && Math.abs(h - lastH) < 160) return;
    lastW = w;
    lastH = h;
    const dpr = Math.min(window.devicePixelRatio, w < 768 ? 1.5 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const layout = computeLayout(camera, w);
    uniforms.uPixelRatio.value = dpr;
    uniforms.uSize.value = w < 768 ? 26 : 32;
    uniforms.uNetOffset.value.copy(layout.netOffset);
    uniforms.uNetScale.value = layout.netScale;
    uniforms.uVaseOffset.value.copy(layout.vaseOffset);
    uniforms.uVaseScale.value = layout.vaseScale;
    lineGroup.position.copy(layout.netOffset);
    lineGroup.scale.setScalar(layout.netScale);
  };
  resize();
  window.addEventListener("resize", resize);

  // Inclinação suave seguindo o mouse (desktop) ou parada (toque).
  const target = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    target.x = (e.clientX / window.innerWidth) * 2 - 1;
    target.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  // ── Balões de tecnologia presos aos nós do globo ──
  const nodes = buildNetwork().nodes;
  const pool = labelLayer
    ? [...labelLayer.querySelectorAll<HTMLElement>("[data-stage-label]")]
    : [];
  const active: { el: HTMLElement; node: number; born: number; ending: number | null }[] = [];
  const tmp = new Vector3();
  const LIFE = 3.2;
  const MAX_ON = 6;
  // Ordem aleatória a cada visita: cada vez aparecem tecnologias diferentes.
  for (let k = pool.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [pool[k], pool[j]] = [pool[j] as HTMLElement, pool[k] as HTMLElement];
  }
  let lastSpawn = -1;
  const project = (node: number) => {
    tmp.fromArray(nodes[node] ?? [0, 0, 0]);
    lines.localToWorld(tmp);
    const depth = (tmp.z - lineGroup.position.z) / (2.1 * lineGroup.scale.x);
    tmp.project(camera);
    return {
      x: ((tmp.x + 1) / 2) * window.innerWidth,
      y: ((1 - tmp.y) / 2) * window.innerHeight,
      depth,
    };
  };
  const updateLabels = (time: number) => {
    if (!labelLayer || pool.length === 0) return;
    const show = window.innerWidth >= 1024 ? 1 : 0;
    const vis = show * uniforms.uFade.value * (1 - Math.min(1, uniforms.uProgress.value * 4));
    labelLayer.style.opacity = String(vis);
    if (vis <= 0.01) return;
    lineGroup.updateMatrixWorld(true);
    // Nasce um balão novo a cada ~0,45 s, num ponto aleatório da frente, longe dos outros.
    if (time - lastSpawn > 0.45 && active.filter((a) => a.ending === null).length < MAX_ON) {
      lastSpawn = time;
      const taken = active.map((a) => project(a.node));
      const options = nodes
        .map((_, i) => i)
        .filter((i) => !active.some((a) => a.node === i))
        .map((i) => ({ i, p: project(i) }))
        .filter(
          ({ p }) => p.depth > 0.35 && taken.every((t) => Math.hypot(t.x - p.x, t.y - p.y) > 130),
        );
      const pick = options[Math.floor(Math.random() * options.length)];
      const free = pool.filter((el) => !active.some((a) => a.el === el));
      const el = free[0];
      if (pick && el) {
        // Vai para o fim da fila: todas aparecem antes de repetir.
        pool.splice(pool.indexOf(el), 1);
        pool.push(el);
        el.dataset.on = "1";
        active.push({ el, node: pick.i, born: time, ending: null });
      }
    }
    for (let k = active.length - 1; k >= 0; k--) {
      const a = active[k];
      if (!a) continue;
      const p = project(a.node);
      a.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
      if (a.ending === null && (time - a.born > LIFE || p.depth < 0.15)) {
        a.ending = time;
        a.el.dataset.on = "0";
      }
      if (a.ending !== null && time - a.ending > 0.6) active.splice(k, 1);
    }
  };

  // ── Arrastar para girar (360° na horizontal, inclinação limitada na vertical) ──
  const drag = uniforms.uDrag.value;
  const spin = { vx: 0, vy: 0, active: false, id: -1, lastX: 0, lastY: 0 };
  const hover = { x: Number.NaN, y: Number.NaN };
  const HOVER_MAX = 0.006;
  const FLING_MAX = 0.035;
  const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));
  const globeHit = (x: number, y: number) => {
    lineGroup.updateMatrixWorld(true);
    tmp.copy(lineGroup.position).project(camera);
    const cx = ((tmp.x + 1) / 2) * window.innerWidth;
    const cy = ((1 - tmp.y) / 2) * window.innerHeight;
    // Raio aproximado na tela: raio do globo × escala ÷ altura visível.
    const visibleH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
    const r = ((2.3 * lineGroup.scale.x) / visibleH) * window.innerHeight;
    return Math.hypot(x - cx, y - cy) < r;
  };
  const canDrag = () => uniforms.uFade.value > 0.5 && uniforms.uProgress.value < 0.05;
  const onDown = (e: PointerEvent) => {
    // No celular o dedo rola a página: a esfera gira sozinha e só o mouse arrasta.
    if (e.pointerType === "touch") return;
    if (!canDrag() || !globeHit(e.clientX, e.clientY)) return;
    if ((e.target as Element | null)?.closest("a, button, input, textarea, select, label")) return;
    spin.active = true;
    spin.id = e.pointerId;
    spin.lastX = e.clientX;
    spin.lastY = e.clientY;
    document.documentElement.classList.add("is-spinning");
  };
  const onMove = (e: PointerEvent) => {
    if (!spin.active) {
      const over = e.pointerType === "mouse" && canDrag() && globeHit(e.clientX, e.clientY);
      document.documentElement.classList.toggle("can-spin", over);
      // Passar o mouse por cima já gira um pouco, na direção do movimento.
      if (over && !Number.isNaN(hover.x)) {
        spin.vx = clamp(spin.vx + (e.clientX - hover.x) * 0.00025, HOVER_MAX);
        spin.vy = clamp(spin.vy + (e.clientY - hover.y) * 0.00012, HOVER_MAX / 2);
      }
      hover.x = over ? e.clientX : Number.NaN;
      hover.y = over ? e.clientY : Number.NaN;
      return;
    }
    if (e.pointerId !== spin.id) return;
    const dx = e.clientX - spin.lastX;
    const dy = e.clientY - spin.lastY;
    spin.lastX = e.clientX;
    spin.lastY = e.clientY;
    drag.x += dx * 0.005;
    drag.y = Math.max(-0.9, Math.min(0.9, drag.y + dy * 0.004));
    // Inércia ao soltar: metade da velocidade do gesto, com teto.
    spin.vx = clamp(dx * 0.0025, FLING_MAX);
    spin.vy = clamp(dy * 0.0015, FLING_MAX / 2);
  };
  const onUp = () => {
    spin.active = false;
    document.documentElement.classList.remove("is-spinning");
  };
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);

  let running = true;
  let visible = true;
  let last = performance.now();
  let frame = 0;
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (!visible || document.hidden || uniforms.uFade.value <= 0.001) {
      // Esfera apagada: os balões também (não podem ficar soltos por cima do conteúdo).
      if (labelLayer && uniforms.uFade.value <= 0.001) labelLayer.style.opacity = "0";
      last = now;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    uniforms.uTime.value += dt;
    // Inércia depois de soltar.
    if (!spin.active) {
      drag.x += spin.vx;
      drag.y = Math.max(-0.9, Math.min(0.9, drag.y + spin.vy));
      spin.vx *= 0.92;
      spin.vy *= 0.88;
    }
    const tilt = uniforms.uTilt.value;
    tilt.x += (target.x - tilt.x) * 0.04;
    tilt.y += (target.y - tilt.y) * 0.04;
    // Mesma rotação do shader: rotY(tempo) depois rotY(tilt.x) e rotX(tilt.y).
    lines.rotation.y = uniforms.uTime.value * 0.09 + drag.x;
    lineGroup.rotation.set(tilt.y * 0.2 + drag.y, tilt.x * 0.35, 0, "YXZ");
    lineMaterial.opacity =
      0.4 * (1 - Math.min(1, uniforms.uProgress.value * 2.5)) * uniforms.uFade.value;
    renderer.render(scene, camera);
    updateLabels(uniforms.uTime.value);
  };
  frame = requestAnimationFrame(tick);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
  });
  io.observe(canvas);

  return {
    setProgress(p) {
      uniforms.uProgress.value = p;
    },
    setFade(v) {
      uniforms.uFade.value = v;
      canvas.style.opacity = String(v);
      // Balões seguem a esfera na hora, sem esperar o próximo quadro.
      if (labelLayer && v <= 0.001) labelLayer.style.opacity = "0";
    },
    destroy() {
      if (!running) return;
      running = false;
      cancelAnimationFrame(frame);
      for (const el of pool) el.dataset.on = "0";
      if (labelLayer) labelLayer.style.opacity = "0";
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.documentElement.classList.remove("is-spinning", "can-spin");
      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    },
  };
}
