/**
 * Filtro simples: botões [data-filter] mostram itens [data-filter-item].
 * Um item pode ter vários valores separados por "|". O valor escolhido pode vir do link (?param=).
 * Seções [data-filter-section] que ficam sem itens visíveis são escondidas.
 */
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function matchesFilter(itemValue: string | undefined, value: string): boolean {
  return value === "*" || (itemValue ?? "").split("|").includes(value);
}

export function bindFilter(root: ParentNode = document, param?: string): void {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-filter]")];
  const items = [...root.querySelectorAll<HTMLElement>("[data-filter-item]")];
  const apply = (b: HTMLButtonElement, updateUrl: boolean) => {
    const value = b.dataset.filter ?? "*";
    for (const other of buttons) other.setAttribute("aria-pressed", String(other === b));
    for (const item of items) {
      const match = matchesFilter(item.dataset.filterItem, value);
      item.hidden = !match;
      if (match) {
        item.style.opacity = "1";
        item.style.transform = "none";
      }
    }
    // Seções com itens (ex.: problemas do catálogo) somem quando ficam vazias.
    for (const sec of root.querySelectorAll<HTMLElement>("[data-filter-section]")) {
      sec.hidden = !sec.querySelector("[data-filter-item]:not([hidden])");
    }
    if (param && updateUrl) {
      const url = new URL(window.location.href);
      if (value === "*") url.searchParams.delete(param);
      else url.searchParams.set(param, b.dataset.filterSlug ?? value);
      history.replaceState(history.state, "", url);
    }
    ScrollTrigger.refresh();
  };
  for (const b of buttons) b.addEventListener("click", () => apply(b, true));
  if (param) {
    const wanted = new URLSearchParams(window.location.search).get(param);
    const initial = buttons.find(
      (b) => wanted && (b.dataset.filterSlug ?? b.dataset.filter) === wanted,
    );
    if (initial) apply(initial, false);
  }
}
