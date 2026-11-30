/**
 * As cinco frentes do catálogo para empresas (plano de 2026-11-30), cada uma com o benefício
 * em uma frase — sem jargão. A navegação principal de /solucoes continua sendo pelo problema
 * do cliente; isto responde à outra pergunta: "o que ele faz".
 *
 * A lista mora aqui (e não em content.config.ts) para poder ser testada sem o Astro:
 * o schema do conteúdo importa daqui.
 */
export const solutionCategories = [
  "CRM e gestão comercial",
  "Automação de processos",
  "Integração de sistemas",
  "Sistemas e lojas virtuais",
  "IA aplicada",
] as const;

export type SolutionCategory = (typeof solutionCategories)[number];

export const CATEGORY_BENEFIT: Record<SolutionCategory, string> = {
  "CRM e gestão comercial": "Organizar clientes, atendimento e vendas num lugar só.",
  "Automação de processos": "Tirar da sua equipe a tarefa manual que se repete todo dia.",
  "Integração de sistemas": "Fazer as ferramentas que você já usa conversarem entre si.",
  "Sistemas e lojas virtuais": "Colocar no digital a operação que hoje vive no papel.",
  "IA aplicada": "Responder e consultar com as suas regras, sem inventar.",
};

/** As cinco frentes na ordem em que aparecem, com quantas soluções cada uma tem. */
export function categoryCounts(list: { data: { category: string } }[]): {
  name: SolutionCategory;
  benefit: string;
  count: number;
}[] {
  return solutionCategories.map((name) => ({
    name,
    benefit: CATEGORY_BENEFIT[name],
    count: list.filter((s) => s.data.category === name).length,
  }));
}
