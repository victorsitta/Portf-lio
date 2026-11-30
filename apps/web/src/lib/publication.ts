export const publicationStatuses = ["draft", "review", "published"] as const;
export type PublicationStatus = (typeof publicationStatuses)[number];

export interface VisibilityContext {
  /** Em desenvolvimento local, rascunhos aparecem para revisão; em produção, nunca. */
  readonly includeDrafts: boolean;
}

export function isVisible(status: PublicationStatus, ctx: VisibilityContext): boolean {
  return status === "published" || ctx.includeDrafts;
}

export function visibleOnly<T extends { status: PublicationStatus }>(
  items: readonly T[],
  ctx: VisibilityContext,
): T[] {
  return items.filter((item) => isVisible(item.status, ctx));
}

/**
 * Decisão do proprietário (2026-11-29): o site no ar mostra tudo, inclusive o que ainda está em revisão,
 * sem depender de variável no painel (ela já se perdeu uma vez e o site ficou com 15 páginas).
 * Para esconder os rascunhos de novo: variável de build PUBLIC_INCLUDE_DRAFTS=false.
 */
export const currentVisibility: VisibilityContext = {
  includeDrafts: import.meta.env.DEV || import.meta.env.PUBLIC_INCLUDE_DRAFTS !== "false",
};
