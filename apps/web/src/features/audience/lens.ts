/**
 * "Lente" de público: recrutador (r), empresa (e), desenvolvedor (d) ou tudo.
 * Filtra as seções da home sem esconder conteúdo de forma permanente:
 * a escolha fica no link (?para=...) e no navegador, e "Ver tudo" volta ao todo.
 */

export const lenses = {
  all: { param: "tudo", label: "tudo" },
  r: { param: "recrutador", label: "recrutadores" },
  e: { param: "empresa", label: "empresas" },
  d: { param: "dev", label: "desenvolvedores" },
} as const;

export type Lens = keyof typeof lenses;

const STORAGE_KEY = "bc:lens";
const EVENT = "bc:lens-change";

export function lensFromParam(value: string | null): Lens | null {
  if (!value) return null;
  const found = (Object.keys(lenses) as Lens[]).find((k) => lenses[k].param === value);
  return found ?? null;
}

export function currentLens(): Lens {
  const v = document.documentElement.dataset.lens;
  return v === "r" || v === "e" || v === "d" ? v : "all";
}

export function setLens(lens: Lens): void {
  document.documentElement.dataset.lens = lens;
  try {
    localStorage.setItem(STORAGE_KEY, lens);
  } catch {
    // armazenamento bloqueado: vale só para esta visita
  }
  const url = new URL(window.location.href);
  if (lens === "all") url.searchParams.delete("para");
  else url.searchParams.set("para", lenses[lens].param);
  history.replaceState(history.state, "", url);
  window.dispatchEvent(new CustomEvent<Lens>(EVENT, { detail: lens }));
}

export function onLensChange(listener: (lens: Lens) => void): () => void {
  const handler = (e: Event) => listener((e as CustomEvent<Lens>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

/** Liga os botões [data-lens-option] e os indicadores [data-lens-current]. */
export function bindLensControls(): void {
  const render = () => {
    const lens = currentLens();
    for (const b of document.querySelectorAll<HTMLElement>("[data-lens-option]")) {
      b.setAttribute("aria-pressed", String(b.dataset.lensOption === lens));
    }
    for (const el of document.querySelectorAll<HTMLElement>("[data-lens-current]")) {
      el.hidden = lens === "all";
      const label = el.querySelector("[data-lens-label]");
      if (label) label.textContent = `para ${lenses[lens].label}`;
    }
  };
  for (const b of document.querySelectorAll<HTMLElement>("[data-lens-option]")) {
    b.addEventListener("click", () => {
      const v = b.dataset.lensOption;
      setLens(v === "r" || v === "e" || v === "d" ? v : "all");
      render();
    });
  }
  for (const b of document.querySelectorAll<HTMLElement>("[data-lens-reset]")) {
    b.addEventListener("click", () => {
      setLens("all");
      render();
    });
  }
  // A visão também muda de fora daqui (pelo Nexus, por exemplo). Sem isto, a página
  // se reorganizava e o seletor do topo continuava marcando a visão anterior.
  onLensChange(render);
  render();
}

/**
 * Capa de entrada: aparece a cada chegada de fora do site, a menos que o link já diga a visão (?para=).
 * Quem navega por dentro (voltou para o início) não vê a capa de novo.
 * A última visão escolhida fica salva para sugerir "continuar como".
 */
export function shouldWelcome(search: string, cameFromInside: boolean): boolean {
  if (cameFromInside) return false;
  return lensFromParam(new URLSearchParams(search).get("para")) === null;
}
