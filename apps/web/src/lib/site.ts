/** Dados fixos do site (públicos). */
export const githubUser = "victorsitta";
export const siteName = "João Victor Sitta";

/** Perfis públicos (confirmados pelo proprietário em 2026-11-28). */
export const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/joao-victor-sitta/" },
  { label: "GitHub", href: `https://github.com/${githubUser}` },
  { label: "Credly", href: "https://www.credly.com/users/joao-sitta.f56f3ec0" },
] as const;

/** PDF do currículo (gerado nesta máquina com `pnpm cv` a partir de /resumo). */
export const CV_PDF = "/curriculo-joao-victor-sitta.pdf";

/** WhatsApp público para contato profissional. */
export function whatsappLink(message: string): string {
  return `https://wa.me/5516988695696?text=${encodeURIComponent(message)}`;
}
