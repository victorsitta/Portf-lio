/**
 * "Visão" de quem está vendo: recrutador (r), empresa (e), desenvolvedor (d) ou tudo.
 * Cada visão é uma página própria, com endereço, título e seções dela (2026-12-29).
 * Nas páginas internas, a última visão visitada só escolhe qual menu aparece.
 */

export const lenses = {
  all: { param: "tudo", path: "/", title: "Tudo", label: "tudo" },
  r: { param: "recrutador", path: "/recrutador", title: "Recrutador", label: "recrutadores" },
  e: { param: "empresa", path: "/empresa", title: "Empresa", label: "empresas" },
  d: { param: "dev", path: "/dev", title: "Dev", label: "desenvolvedores" },
} as const;

export type Lens = keyof typeof lenses;

const STORAGE_KEY = "bc:lens";
const EVENT = "bc:lens-change";
const all = Object.keys(lenses) as Lens[];

export function lensFromParam(value: string | null): Lens | null {
  return all.find((k) => lenses[k].param === value) ?? null;
}

/** Caminho sem a barra do fim ("/dev/" e "/dev" são a mesma página). */
export const cleanPath = (pathname: string): string => pathname.replace(/\/+$/, "") || "/";

/** A visão dona deste endereço, ou null numa página interna (/projetos, /blog...). */
export function lensOfPath(pathname: string): Lens | null {
  const path = cleanPath(pathname);
  return all.find((k) => lenses[k].path === path) ?? null;
}

export function currentLens(): Lens {
  const v = document.documentElement.dataset.lens;
  return v === "r" || v === "e" || v === "d" ? v : "all";
}

export function savedLens(): Lens | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return all.find((k) => k === v) ?? null;
  } catch {
    return null;
  }
}

/**
 * Guarda quem está vendo (o Nexus descobriu na conversa, por exemplo).
 * Numa página de visão nada muda na tela: para trocar, a pessoa vai para a outra página.
 */
export function rememberLens(lens: Lens): void {
  try {
    localStorage.setItem(STORAGE_KEY, lens);
  } catch {
    // armazenamento bloqueado: vale só para esta página
  }
  if (lensOfPath(window.location.pathname)) return;
  document.documentElement.dataset.lens = lens;
  window.dispatchEvent(new CustomEvent<Lens>(EVENT, { detail: lens }));
}

export function onLensChange(listener: (lens: Lens) => void): () => void {
  const handler = (e: Event) => listener((e as CustomEvent<Lens>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

/** Marca a visão atual nos seletores e leva "Início" e "Contato" para a página dela. */
export function bindLensControls(): void {
  const contact = [...document.querySelectorAll<HTMLAnchorElement>('a[href="/#contato"]')];
  const render = () => {
    const lens = currentLens();
    const here = lensOfPath(window.location.pathname);
    for (const a of document.querySelectorAll<HTMLElement>("[data-lens-option]")) {
      const on = a.dataset.lensOption === lens;
      a.toggleAttribute("data-on", on);
      if (on) a.setAttribute("aria-current", here ? "page" : "true");
      else a.removeAttribute("aria-current");
    }
    if (here) return;
    for (const a of document.querySelectorAll<HTMLAnchorElement>("a[data-lens-home]"))
      a.href = lenses[lens].path;
    for (const a of contact) a.href = `${lenses[lens].path}#contato`;
  };
  onLensChange(render);
  render();
}

export interface Arrival {
  search: string;
  hash: string;
  /** Veio de outra página do próprio site. */
  fromInside: boolean;
  /** "navigate", "reload" ou "back_forward". */
  type: string;
}

/**
 * O modal de entrada abre sobre a home a cada chegada de fora e ao recarregar. Não abre para quem já
 * navega por dentro, volta no navegador ou chega num link que já diz o destino (?para=tudo, #contato).
 */
export function shouldWelcome({ search, hash, fromInside, type }: Arrival): boolean {
  if (hash.length > 1 || type === "back_forward") return false;
  if (type === "reload") return true;
  return !fromInside && lensFromParam(new URLSearchParams(search).get("para")) === null;
}
