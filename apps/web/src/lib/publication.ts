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
 * Rascunhos aparecem em dev e, na hospedagem, só se a variável PUBLIC_INCLUDE_DRAFTS=true
 * estiver definida (decisão do proprietário; remover a variável esconde de novo).
 */
export const currentVisibility: VisibilityContext = {
  includeDrafts: import.meta.env.DEV || import.meta.env.PUBLIC_INCLUDE_DRAFTS === "true",
};
