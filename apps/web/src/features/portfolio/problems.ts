/**
 * Catálogo para empresas organizado pelo problema do cliente (não pela tecnologia).
 * Cada produto aparece em exatamente um problema (teste em problems.test.ts).
 */
export type Problem = { id: string; icon: string; title: string; hint: string; items: string[] };

export const PROBLEMS: Problem[] = [
  {
    id: "atendimento",
    icon: "💬",
    title: "Perco clientes no WhatsApp e no Instagram",
    hint: "Mensagem sem resposta, agenda bagunçada, cliente que some.",
    items: [
      "atendimento-whatsapp",
      "chatbot-qualificacao",
      "instagram-automatico",
      "agenda-online",
      "pesquisa-satisfacao",
      "rastreio-entregas",
    ],
  },
  {
    id: "vender",
    icon: "🛒",
    title: "Vendo pouco, ou não vendo online",
    hint: "Sem loja, sem página, orçamento que demora, cliente que não volta.",
    items: [
      "loja-online",
      "landing-page",
      "cardapio-digital",
      "carrinho-abandonado",
      "fidelidade",
      "orcamento-automatico",
    ],
  },
  {
    id: "controle",
    icon: "📋",
    title: "Controlo tudo na planilha e no papel",
    hint: "Clientes, pedidos, estoque, ordens de serviço e equipe espalhados.",
    items: [
      "crm-sob-medida",
      "sistema-administrativo",
      "estoque-pedidos",
      "ordem-de-servico",
      "escala-equipe",
      "sistema-escolas-ongs",
    ],
  },
  {
    id: "dinheiro",
    icon: "💰",
    title: "Não sei quanto entra, quanto sai e quanto vendo",
    hint: "Cobrança na mão, caixa no caderno, números só no fim do mês.",
    items: ["cobranca-automatica", "fluxo-de-caixa", "paineis"],
  },
  {
    id: "tempo",
    icon: "🔁",
    title: "Perco tempo copiando de um sistema para outro",
    hint: "Sistemas que não conversam, e-mail e tarefas repetidas todo dia.",
    items: ["integracoes", "api-sob-medida", "automacao-tarefas", "automacao-email"],
  },
  {
    id: "ia",
    icon: "✨",
    title: "Quero usar IA de verdade no meu negócio",
    hint: "Um assistente que responde com as suas regras, sem inventar.",
    items: ["agente-ia", "assistente-whatsapp-ia"],
  },
];

/** Problema de um produto (undefined se ainda não foi classificado). */
export const problemOf = (solutionId: string): Problem | undefined =>
  PROBLEMS.find((p) => p.items.includes(solutionId));
