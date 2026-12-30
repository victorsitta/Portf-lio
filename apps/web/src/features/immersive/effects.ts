/** Efeitos pequenos e reutilizáveis. Cada um devolve uma função que desfaz o que fez. */

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·—";

/** Texto que "decodifica" a partir de caracteres aleatórios. */
export function scramble(el: HTMLElement, duration = 700): () => void {
  const final = el.textContent ?? "";
  const start = performance.now();
  let frame = 0;
  const step = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const revealed = Math.floor(progress * final.length);
    let out = "";
    for (let i = 0; i < final.length; i++) {
      const ch = final[i] ?? "";
      out +=
        i < revealed || ch === " " ? ch : (GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? ch);
    }
    el.textContent = out;
    if (progress < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
  return () => {
    cancelAnimationFrame(frame);
    el.textContent = final;
  };
}

/** Cursor próprio: um ponto que segue o mouse e vira um anel vazado sobre links e botões, para não cobrir o texto. */
export function customCursor(): () => void {
  if (!matchMedia("(pointer: fine)").matches) return () => {};
  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  dot.setAttribute("aria-hidden", "true");
  document.body.append(dot);
  document.documentElement.classList.add("has-cursor");
  let x = -100;
  let y = -100;
  let cx = x;
  let cy = y;
  let frame = 0;
  const move = (e: PointerEvent) => {
    x = e.clientX;
    y = e.clientY;
    const target = e.target as Element | null;
    dot.classList.toggle(
      "is-hover",
      !!target?.closest("a, button, [data-spotlight], input, textarea, label"),
    );
  };
  const loop = () => {
    cx += (x - cx) * 0.22;
    cy += (y - cy) * 0.22;
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    frame = requestAnimationFrame(loop);
  };
  window.addEventListener("pointermove", move, { passive: true });
  frame = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", move);
    dot.remove();
    document.documentElement.classList.remove("has-cursor");
  };
}

/** Elemento que é levemente "atraído" pelo cursor (só mouse). */
export function magnetic(el: HTMLElement, strength = 0.25): () => void {
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => {
    el.style.transform = "";
  };
  el.style.transition = "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)";
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerleave", leave);
  return () => {
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerleave", leave);
    el.style.transform = "";
    el.style.transition = "";
  };
}
