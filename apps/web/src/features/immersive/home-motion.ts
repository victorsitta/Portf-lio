/**
 * Camada imersiva da home (progressive enhancement).
 * Sem JS, sem WebGL ou com movimento reduzido, o HTML já mostra o estado final de tudo.
 * Scroll nativo + Lenis; as animações acompanham a posição (scrub), nunca travam a rolagem.
 */
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { onLensChange } from "../audience/lens";
import { customCursor, magnetic, scramble } from "./effects";
import { currentMotion, onMotionChange } from "./motion-preference";
import type { StageHandle } from "./stage/particle-stage";

gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin);

const q = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
const qa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(sel),
];

const cleanups: Array<() => void> = [];

/** Com a capa de entrada na tela, a animação do topo espera a capa sair ("bc:cover-done"). */
const coverOn = () => document.documentElement.dataset.cover === "on";

function hero(): void {
  const held: gsap.core.Animation[] = [];
  const waiting = coverOn();
  const hold = <T extends gsap.core.Animation>(a: T): T => {
    if (waiting) {
      a.pause();
      held.push(a);
    }
    return a;
  };
  if (waiting) {
    window.addEventListener(
      "bc:cover-done",
      () => {
        for (const a of held) a.play();
      },
      { once: true },
    );
  }
  const title = q("[data-hero-title]");
  if (title) {
    SplitText.create(title, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) =>
        hold(
          gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.3,
            ease: "expo.out",
            stagger: 0.1,
            delay: 0.15,
          }),
        ),
    });
  }
  hold(
    gsap.from(qa("[data-hero-fade]"), {
      opacity: 0,
      y: 16,
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
      delay: 0.3,
    }),
  );
  hold(
    gsap.from(qa("[data-hero-door]"), {
      opacity: 0,
      y: 20,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      delay: 0.75,
    }),
  );
  // Contadores dos números reais da capa.
  for (const el of qa("[data-count]")) {
    const target = Number(el.dataset.count ?? 0);
    const state = { v: 0 };
    hold(
      gsap.to(state, {
        v: target,
        duration: 1.6,
        ease: "power3.out",
        delay: 0.9,
        onUpdate: () => {
          el.textContent = String(Math.round(state.v));
        },
      }),
    );
  }
  hold(
    gsap.from("[data-hero-graph]", {
      opacity: 0,
      y: 30,
      duration: 1.6,
      ease: "expo.out",
      delay: 0.25,
    }),
  );

  // A capa sobe e esmaece enquanto a Origem entra.
  gsap.to("#topo > div", {
    yPercent: -12,
    opacity: 0,
    ease: "none",
    scrollTrigger: { trigger: "#origem", start: "top 95%", end: "top 25%", scrub: true },
  });
  gsap.to("[data-portrait]", {
    yPercent: 10,
    scale: 0.94,
    ease: "none",
    scrollTrigger: { trigger: "#topo", start: "top top", end: "bottom top", scrub: true },
  });
}

function origin(stage: StageHandle | null): void {
  const section = q("[data-origin]");
  if (!section) return;
  section.classList.add("is-enhanced");

  const titleEl = q("[data-origin-title]", section);
  const split = titleEl ? SplitText.create(titleEl, { type: "lines", mask: "lines" }) : null;
  const copy = qa("[data-origin-body], [data-origin-copy] .eyebrow", section);
  if (split) gsap.set(split.lines, { yPercent: 115 });
  gsap.set(copy, { opacity: 0, y: 18 });

  if (stage) {
    // Posições calculadas a cada refresh: na visão Dev/Empresa a Origem fica escondida,
    // e a esfera sai de cena no fim da capa, sem virar vaso.
    const hidden = () => section.offsetParent === null;
    const top = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
    const hero = q("#topo");
    const vh = () => window.innerHeight;
    // A esfera lê a posição da rolagem direto (sem animação que grava ponto de partida):
    // um recálculo no meio do caminho (fontes, resize, troca de visão) não a deixa presa.
    const state = { p: 0 };
    const toP = gsap.quickTo(state, "p", {
      duration: 0.7,
      ease: "power2.out",
      onUpdate: () => stage.setProgress(state.p),
    });
    ScrollTrigger.create({
      start: () => (hidden() ? 1e7 : top(section) - vh() * 0.7),
      end: () => (hidden() ? 1e7 + 1 : top(section) + vh() * 1.1),
      invalidateOnRefresh: true,
      // Na visão Recrutador a Origem vem depois da Trajetória (que fica presa na tela). Estes cálculos
      // precisam rodar depois do espaço que ela ocupa, senão a esfera não vira vaso.
      refreshPriority: -10,
      onUpdate: (self) => toP(self.progress),
      onRefresh: (self) => toP(self.progress),
    });
    ScrollTrigger.create({
      start: () => {
        const base = hidden() && hero ? hero : section;
        return top(base) + (base as HTMLElement).offsetHeight - vh() * (hidden() ? 0.9 : 1.1);
      },
      end: () => {
        const base = hidden() && hero ? hero : section;
        return top(base) + (base as HTMLElement).offsetHeight - vh() * (hidden() ? 0.35 : 0.55);
      },
      invalidateOnRefresh: true,
      refreshPriority: -10,
      onUpdate: (self) => stage.setFade(1 - self.progress),
      onRefresh: (self) => stage.setFade(1 - self.progress),
    });
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top -60%",
      end: "top -150%",
      scrub: 0.6,
      refreshPriority: -10,
    },
  });
  tl.to(copy.slice(0, 1), { opacity: 1, y: 0, duration: 0.3 });
  if (split)
    tl.to(split.lines, { yPercent: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" }, "<");
  tl.to(copy.slice(1), { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 }, "-=0.2");
}

function journey(mm: gsap.MatchMedia): void {
  mm.add("(min-width: 768px)", () => {
    const section = q("[data-journey]");
    const track = q("[data-journey-track]");
    if (!section || !track) return;
    section.classList.add("is-pinned");
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const bar = q("[data-journey-progress]", section);
    // Percurso 40% mais longo que o trilho e scrub curto: as 7 peças passam inteiras
    // antes da seção soltar, sem atraso ao rolar rápido.
    const move = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${Math.round(distance() * 1.4)}`,
        pin: true,
        // A home é uma coluna flex (cada visão reordena as seções); nesse caso o GSAP
        // desliga o espaço do pin por padrão e a próxima seção subia por cima das peças.
        pinSpacing: true,
        scrub: 0.3,
        invalidateOnRefresh: true,
        onUpdate: (st) => {
          if (bar) bar.style.transform = `scaleX(${st.progress})`;
        },
      },
    });
    for (const card of qa("[data-journey-card]", track)) {
      const word = q("[data-journey-word]", card);
      if (word) {
        gsap.fromTo(
          word,
          { x: 60, rotate: -10 },
          {
            x: -30,
            rotate: 6,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: move,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      }
      gsap.from(card, {
        rotate: 3,
        y: 40,
        opacity: 0.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          containerAnimation: move,
          start: "left 95%",
          end: "left 60%",
          scrub: true,
        },
      });
    }
    return () => section.classList.remove("is-pinned");
  });
}

function cards(): void {
  // Cards de capacidade entram em cascata, levemente inclinados.
  for (const exp of qa("[data-experience]")) {
    const caps = qa("[data-cap]", exp);
    gsap.from(caps, {
      opacity: 0,
      y: 60,
      rotate: 1.5,
      duration: 1.1,
      ease: "expo.out",
      stagger: 0.09,
      scrollTrigger: { trigger: caps[0] ?? exp, start: "top 85%", once: true },
    });
  }
  for (const list of qa("[data-chips]")) {
    gsap.from(qa(":scope > li", list), {
      opacity: 0,
      y: 12,
      scale: 0.9,
      stagger: 0.05,
      duration: 0.6,
      ease: "back.out(2)",
      scrollTrigger: { trigger: list, start: "top 92%", once: true },
    });
  }
}

function business(mm: gsap.MatchMedia): void {
  const section = q("[data-business]");
  if (!section) return;

  mm.add("(min-width: 768px)", () => {
    const dots = qa<SVGCircleElement>("[data-business-dot]", section);
    const progress = q<SVGPathElement>("[data-business-progress]", section);
    const nodes = qa<SVGGElement>("[data-business-node]", section);
    if (!progress) return;
    const len = progress.getTotalLength();
    gsap.set(progress, { strokeDasharray: len, strokeDashoffset: len });
    // A régua é o próprio desenho, não a seção inteira: a seção segue com o catálogo de
    // soluções embaixo, então a mensagem só chegava até "Validação" e a pessoa já tinha
    // passado da tela. Termina enquanto o fluxo ainda está visível (2026-11-30).
    const flow = q("[data-business-flow]", section) ?? section;
    const trigger = { trigger: flow, start: "top 85%", end: "bottom 45%" };
    gsap.to(progress, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { ...trigger, scrub: 0.6 },
    });
    // Rastro: cada ponto segue o caminho com um atraso diferente.
    dots.forEach((dot, i) => {
      gsap.to(dot, {
        motionPath: { path: "#business-path", align: "#business-path", alignOrigin: [0.5, 0.5] },
        ease: "none",
        scrollTrigger: { ...trigger, scrub: 1.2 - i * 0.25 },
      });
    });
    ScrollTrigger.create({
      ...trigger,
      onUpdate: (st) => {
        const active = Math.min(nodes.length - 1, Math.floor(st.progress * nodes.length * 0.999));
        nodes.forEach((n, i) => {
          const ring = q<SVGCircleElement>("[data-business-ring]", n);
          if (ring) ring.style.stroke = i <= active ? "#b4a2fb" : "";
          const label = q<SVGTextElement>("[data-business-label]", n);
          if (label) label.style.fill = i <= active ? "#f5f5f7" : "#8a8a94";
        });
      },
    });
  });

  mm.add("(max-width: 767px)", () => {
    const fill = q("[data-business-fill]", section);
    const steps = qa("[data-business-step]", section);
    if (fill) {
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-business-mobile]",
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        },
      );
    }
    for (const s of steps) {
      gsap.fromTo(
        s,
        { opacity: 0.25, x: -8 },
        {
          opacity: 1,
          x: 0,
          scrollTrigger: { trigger: s, start: "top 72%", end: "top 55%", scrub: true },
        },
      );
    }
  });
}

function headings(): void {
  for (const el of qa("[data-split]")) {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 115,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }),
    });
  }
  for (const el of qa("[data-scramble]")) {
    if (el.closest("[data-origin]") || el.closest("#topo")) {
      cleanups.push(scramble(el, 900));
      continue;
    }
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => cleanups.push(scramble(el)),
    });
  }
  for (const el of qa("[data-reveal]")) {
    gsap.from(el, {
      opacity: 0,
      y: 28,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  }
}

/** Profundidade: palavras gigantes, barras da linha do tempo e cards 3D. */
function depth(): void {
  for (const word of qa(".bg-word")) {
    const section = word.parentElement;
    gsap.fromTo(
      word,
      { xPercent: 8 },
      {
        xPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  }

  // Vitrine de projetos: a tela entra girando de leve e sobe mais devagar que o texto.
  for (const media of qa("[data-feature-media]")) {
    gsap.fromTo(
      media,
      { rotateX: 14, y: 80, opacity: 0.4, transformPerspective: 1200 },
      {
        rotateX: 0,
        y: -30,
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: media, start: "top bottom", end: "bottom 35%", scrub: true },
      },
    );
  }

  for (const timeline of qa("[data-timeline]")) {
    const bars = qa("[data-bar]", timeline);
    gsap.from(bars, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: { trigger: timeline, start: "top 80%", once: true },
    });
  }

  if (matchMedia("(pointer: fine)").matches) {
    // Cards: sem inclinação 3D (ficava torto); o realce no hover é só CSS (sobe e brilha).
    cleanups.push(customCursor());
  }
}

function chrome(): void {
  gsap.to("[data-progress]", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.3,
    },
  });

  // Cabeçalho some ao descer e volta ao subir.
  const header = q("[data-header] nav");
  if (header) {
    ScrollTrigger.create({
      start: 200,
      end: "max",
      onUpdate: (st) => {
        gsap.to(header, {
          yPercent: st.direction === 1 ? -160 : 0,
          duration: 0.45,
          ease: "power3.out",
          overwrite: true,
        });
      },
    });
  }

  // Brilho que segue o cursor nos cards.
  if (matchMedia("(pointer: fine)").matches) {
    for (const card of qa("[data-spotlight]")) {
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      card.addEventListener("pointermove", move);
      cleanups.push(() => card.removeEventListener("pointermove", move));
    }
  }

  // O letreiro acelera com a velocidade da rolagem.
  const anims = qa(".marquee-track").flatMap((t) => t.getAnimations());
  if (anims.length > 0) {
    const setRate = (v: number) => {
      for (const a of anims) a.playbackRate = v;
    };
    const speed = { v: 1 };
    ScrollTrigger.create({
      trigger: "[data-marquee]",
      start: "top bottom",
      end: "bottom top",
      onUpdate: (st) => {
        const boost = Math.min(6, Math.abs(st.getVelocity()) / 400);
        gsap.to(speed, {
          v: 1 + boost,
          duration: 0.2,
          overwrite: true,
          onUpdate: () => {
            setRate(speed.v);
          },
          onComplete: () => {
            gsap.to(speed, {
              v: 1,
              duration: 1.2,
              ease: "power2.out",
              onUpdate: () => {
                setRate(speed.v);
              },
            });
          },
        });
      },
    });
  }

  if (matchMedia("(pointer: fine)").matches) {
    for (const el of qa("[data-magnetic]")) cleanups.push(magnetic(el));
  }
}

let teardown: (() => void) | null = null;
let activeLenis: Lenis | null = null;

/** Pausa a rolagem suave (ex.: com um painel aberto por cima da página). */
export function pauseScroll(paused: boolean): void {
  if (paused) activeLenis?.stop();
  else activeLenis?.start();
}

/** Rola até um elemento usando a rolagem suave ativa (ou a nativa, sem movimento). */
export function scrollToElement(el: HTMLElement, extraPx = 0): void {
  if (activeLenis) {
    activeLenis.scrollTo(el, { offset: extraPx, duration: 1.4 });
    return;
  }
  const top = el.getBoundingClientRect().top + window.scrollY + extraPx;
  window.scrollTo({ top, behavior: currentMotion() === "full" ? "smooth" : "auto" });
}

export type MotionPage = "home" | "page";

async function enable(kind: MotionPage): Promise<() => void> {
  const lenis = new Lenis({ lerp: 0.09 });
  activeLenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  // Links internos (#secao): rola suave e, no fim, confere se o destino está mesmo no topo.
  // Se a página mudou de altura no caminho (imagens, seções fixadas), corrige a posição.
  const onAnchor = (e: MouseEvent) => {
    const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
      'a[href^="#"], a[href^="/#"]',
    );
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
    const href = a.getAttribute("href") ?? "";
    if (href.startsWith("/#") && location.pathname !== "/") return;
    const id = decodeURIComponent(href.slice(href.indexOf("#") + 1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    history.pushState(history.state, "", `#${id}`);
    lenis.scrollTo(target, {
      duration: 1.2,
      onComplete: () => {
        const off = target.getBoundingClientRect().top;
        if (Math.abs(off) > 24) lenis.scrollTo(target, { duration: 0.6 });
      },
    });
  };
  document.addEventListener("click", onAnchor);
  cleanups.push(() => document.removeEventListener("click", onAnchor));
  // A capa de entrada segura a rolagem até a pessoa escolher a visão.
  if (coverOn()) {
    lenis.stop();
    window.addEventListener("bc:cover-done", () => lenis.start(), { once: true });
  }
  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  // O 3D é carregado sob demanda: não pesa no carregamento inicial.
  const canvas = kind === "home" ? q<HTMLCanvasElement>("[data-stage]") : null;
  let stage: StageHandle | null = null;
  if (canvas) {
    try {
      const { createParticleStage } = await import("./stage/particle-stage");
      stage = createParticleStage(canvas, q("[data-stage-labels]"));
    } catch {
      stage = null;
    }
  }
  if (stage && canvas) {
    document.documentElement.classList.add("has-stage");
    canvas.style.opacity = "1";
  }

  const mm = gsap.matchMedia();
  const ctx = gsap.context(() => {
    if (kind === "home") {
      hero();
      origin(stage);
      journey(mm);
      business(mm);
    }
    cards();
    depth();
    headings();
    chrome();
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  ScrollTrigger.refresh();

  // Garantia: nada fica invisível esperando a animação de entrada. Se uma entrada "uma vez só" não
  // disparou (alguns celulares não avisam a rolagem a tempo, ou a página mudou de altura) e o elemento
  // já está na tela ou acima dela, ela toca agora.
  const sweep = () => {
    for (const st of ScrollTrigger.getAll()) {
      const anim = st.animation;
      const el = st.trigger as Element | undefined;
      if (!st.vars.once || !anim || !el || anim.progress() > 0 || anim.isActive()) continue;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
        st.kill(false, true);
        anim.play();
      }
    }
  };
  ScrollTrigger.addEventListener("scrollEnd", sweep);
  const sweepTimer = window.setInterval(sweep, 1500);
  window.addEventListener("load", sweep);
  // Altura da página mudou (imagens, "ver mais", seções que aparecem): recalcula as posições.
  let lastHeight = document.body.scrollHeight;
  let pending = 0;
  const heightWatch = new ResizeObserver(() => {
    const h = document.body.scrollHeight;
    if (Math.abs(h - lastHeight) < 40) return;
    lastHeight = h;
    clearTimeout(pending);
    pending = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  });
  heightWatch.observe(document.body);

  return () => {
    ScrollTrigger.removeEventListener("scrollEnd", sweep);
    clearInterval(sweepTimer);
    window.removeEventListener("load", sweep);
    heightWatch.disconnect();
    clearTimeout(pending);
    gsap.ticker.remove(raf);
    lenis.destroy();
    activeLenis = null;
    mm.revert();
    ctx.revert();
    for (const c of cleanups.splice(0)) c();
    stage?.destroy();
    if (canvas) canvas.style.opacity = "0";
    document.documentElement.classList.remove("has-stage");
    q("[data-origin]")?.classList.remove("is-enhanced");
    for (const a of qa(".marquee-track").flatMap((t) => t.getAnimations())) a.playbackRate = 1;
  };
}

export function startMotion(kind: MotionPage): void {
  let generation = 0;
  const apply = async () => {
    const mine = ++generation;
    teardown?.();
    teardown = null;
    if (currentMotion() !== "full") {
      ScrollTrigger.refresh();
      return;
    }
    const t = await enable(kind);
    if (mine !== generation) t();
    else teardown = t;
  };
  void apply();
  onMotionChange(() => void apply());
  // A lente esconde/mostra seções: todas as posições de scroll mudam.
  onLensChange(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
}
