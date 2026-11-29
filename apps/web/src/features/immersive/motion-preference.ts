/** Preferência de movimento: sistema operacional + escolha explícita do visitante. */

const STORAGE_KEY = "bc:motion";
const EVENT = "bc:motion-change";

export type MotionMode = "full" | "reduced";

export function currentMotion(): MotionMode {
  return document.documentElement.dataset.motion === "reduced" ? "reduced" : "full";
}

export function setMotion(mode: MotionMode): void {
  document.documentElement.dataset.motion = mode;
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // armazenamento bloqueado: vale só para esta visita
  }
  window.dispatchEvent(new CustomEvent<MotionMode>(EVENT, { detail: mode }));
}

export function onMotionChange(listener: (mode: MotionMode) => void): () => void {
  const handler = (e: Event) => listener((e as CustomEvent<MotionMode>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

export function bindMotionToggle(): void {
  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-motion-toggle]")) {
    const label = button.querySelector("[data-motion-label]");
    const render = () => {
      const reduced = currentMotion() === "reduced";
      button.setAttribute("aria-pressed", String(reduced));
      if (label) label.textContent = reduced ? "Ativar movimento" : "Reduzir movimento";
    };
    render();
    button.addEventListener("click", () => {
      setMotion(currentMotion() === "reduced" ? "full" : "reduced");
      render();
    });
  }
}
