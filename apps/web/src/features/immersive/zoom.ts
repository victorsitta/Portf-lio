/**
 * Ampliar imagem: qualquer elemento com [data-zoom] que contenha uma <img> abre a imagem em tela cheia.
 * No celular, tocar na imagem ampliada dobra o tamanho para ler os detalhes (arrasta para o lado).
 * Fecha com o botão, com Esc ou tocando fora da imagem.
 */

/** A maior versão listada no srcset (o print em tamanho bom para ler). */
export function largestSrc(srcset: string, fallback: string): string {
  let best = fallback;
  let bestW = 0;
  for (const part of srcset.split(",")) {
    const [url, size] = part.trim().split(/\s+/);
    const w = Number.parseInt(size ?? "", 10);
    if (url && Number.isFinite(w) && w > bestW) {
      best = url;
      bestW = w;
    }
  }
  return best;
}

function open(img: HTMLImageElement, opener: HTMLElement): void {
  const dialog = document.createElement("dialog");
  dialog.className = "zoom-dialog";
  dialog.setAttribute("aria-label", img.alt || "Imagem ampliada");
  const full = document.createElement("img");
  full.src = largestSrc(img.srcset, img.currentSrc || img.src);
  full.alt = img.alt;
  full.className = "zoom-img";
  const close = document.createElement("button");
  close.type = "button";
  close.className = "zoom-close";
  close.innerHTML = 'Fechar <span aria-hidden="true">✕</span>';
  const hint = document.createElement("p");
  hint.className = "zoom-hint";
  hint.textContent = "toque na imagem para aproximar";
  dialog.append(close, full, hint);
  document.body.append(dialog);
  document.documentElement.style.overflow = "hidden";

  full.addEventListener("click", (e) => {
    e.stopPropagation();
    dialog.classList.toggle("is-zoomed");
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialog.remove();
    document.documentElement.style.overflow = "";
    opener.focus({ preventScroll: true });
  });
  dialog.showModal();
  close.focus();
}

export function bindZoom(): void {
  const trigger = (el: HTMLElement) => {
    const img = el.querySelector("img");
    if (img) open(img, el);
  };
  document.addEventListener("click", (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-zoom]");
    if (!el) return;
    e.preventDefault();
    trigger(el);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-zoom]");
    if (!el || el !== e.target) return;
    e.preventDefault();
    trigger(el);
  });
}
