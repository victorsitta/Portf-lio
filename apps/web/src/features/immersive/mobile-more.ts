/**
 * Listas longas no celular: mostra os primeiros itens e um botão "Ver mais".
 * Uso: <ul data-mobile-more="6" data-mobile-more-label="conceitos"> (6 itens visíveis em telas < 768px).
 * No computador, tudo aparece.
 * Sem JavaScript, a lista aparece inteira.
 */

const MOBILE = "(max-width: 767px)";

/** Quantos itens ficam escondidos (0 quando a lista já é curta). */
export function hiddenCount(total: number, visible: number): number {
  if (!Number.isFinite(visible) || visible < 1) return 0;
  // Esconder só 1 item não vale o botão.
  return total - visible > 1 ? total - visible : 0;
}

export function bindMobileMore(root: ParentNode = document): void {
  const mq = matchMedia(MOBILE);
  for (const list of root.querySelectorAll<HTMLElement>("[data-mobile-more]")) {
    if (list.dataset.mobileMoreBound) continue;
    list.dataset.mobileMoreBound = "1";
    const visible = Number(list.dataset.mobileMore);
    const items = [...list.children].filter((c): c is HTMLElement => c instanceof HTMLElement);
    const extra = hiddenCount(items.length, visible);
    if (!extra) continue;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "mobile-more-btn mt-4 inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 font-mono text-xs text-fg transition-colors hover:border-accent-soft";
    btn.setAttribute("aria-expanded", "false");
    const label = list.dataset.mobileMoreLabel ? ` ${list.dataset.mobileMoreLabel}` : "";
    btn.innerHTML = `Ver mais ${extra}${label} <span aria-hidden="true">↓</span>`;
    list.after(btn);

    let open = false;
    const apply = () => {
      const collapse = mq.matches && !open;
      items.forEach((el, i) => {
        if (i >= visible) el.toggleAttribute("data-mobile-hidden", collapse);
      });
      btn.hidden = !mq.matches || open;
    };
    btn.addEventListener("click", (e) => {
      open = true;
      btn.setAttribute("aria-expanded", "true");
      apply();
      // O que estava escondido pode ter animação de entrada: mostra já pronto.
      for (const el of items.slice(visible)) {
        el.style.opacity = "1";
        el.style.transform = "none";
      }
      // Quem tocou no botão segue para o primeiro item novo (o botão some).
      if (e.isTrusted)
        items[visible]
          ?.querySelector<HTMLElement>("a, button, summary")
          ?.focus({ preventScroll: true });
      window.dispatchEvent(new Event("resize"));
    });
    mq.addEventListener("change", apply);
    apply();
  }
}
