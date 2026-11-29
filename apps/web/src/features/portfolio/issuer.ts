/** Instituição agrupada: une variações do mesmo nome (para filtros e contagens). */
export const issuerOf = (institution: string | undefined): string =>
  (institution ?? "Outros")
    .replace(/ · .*/, "")
    .replace("Google Cloud Skills Boost", "Google Cloud")
    .replace(/^Google$/, "Google Cloud")
    .replace("Amazon Web Services", "AWS");
