/**
 * Uma só conta de credenciais para o site inteiro (antes cada seção contava de um jeito).
 * Conta certificações, badges e cursos concluídos. Itens de "carreira" (palestras curtas,
 * informática básica, educação financeira) continuam listados em /certificacoes, mas não entram
 * nos números de destaque.
 */
type Entry = { data: { kind: string; state?: string | undefined } };

const done = (e: Entry) => e.data.state === "conquistada" || e.data.state === "concluido";

export function credentialStats(education: Entry[]) {
  const certifications = education.filter((e) => e.data.kind === "certificacao" && done(e)).length;
  const badges = education.filter((e) => e.data.kind === "badge" && done(e)).length;
  const courses = education.filter((e) => e.data.kind === "curso").length;
  return {
    certifications,
    badges,
    courses,
    /** Certificações + badges + cursos: o número de destaque. */
    total: certifications + badges + courses,
    /** Frase padrão, igual em todo lugar. */
    sentence: `${certifications} certificações (entre elas a AWS Cloud Practitioner), ${badges} badges e ${courses} cursos`,
  };
}
