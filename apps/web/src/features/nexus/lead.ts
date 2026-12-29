/**
 * Diagnóstico de clientes no Nexus: quatro perguntas rápidas (ramo, problema, como faz hoje, prazo),
 * a indicação do sistema e das soluções certas do site e um resumo pronto para mandar ao João.
 * Roda no navegador, sem IA e sem custo. O contato acontece na seção Contato (o número não entra no chat).
 */
import { normalize } from "./ask";

export type LeadKey = "ramo" | "problema" | "hoje" | "prazo";
/**
 * Respostas do diagnóstico. `ideia` e `maisPerto` vêm do modo consultor da IA: o sistema que a
 * pessoa e o Nexus desenharam juntos e o trabalho do João mais parecido com ele.
 */
export type LeadAnswers = Partial<Record<LeadKey | "ideia" | "maisPerto", string>>;

/** Onde o pedido de cotação espera a pessoa chegar na seção Contato (só nesta aba). */
export const QUOTE_STORE = "bc:nexus-cotacao";

export interface LeadStep {
  key: LeadKey;
  question: string;
  options: string[];
}

export const LEAD_STEPS: LeadStep[] = [
  {
    key: "ramo",
    question:
      "Vamos montar um diagnóstico rápido, são só 4 perguntas. Qual é o ramo do seu negócio?",
    options: [
      "Oficina mecânica",
      "Clínica ou consultório",
      "Academia ou estúdio",
      "Lanchonete ou restaurante",
      "Depósito de bebidas",
      "Loja de roupas",
      "Pet shop",
      "Transportadora",
      "Outro",
    ],
  },
  {
    key: "problema",
    question: "O que mais toma tempo ou dá dor de cabeça hoje?",
    options: [
      "Atendimento no WhatsApp",
      "Agenda e lembretes",
      "Pedidos e estoque",
      "Cobrança",
      "Vendas e clientes",
      "Planilhas e retrabalho",
    ],
  },
  {
    key: "hoje",
    question: "E como vocês fazem isso hoje?",
    options: ["Papel ou caderno", "Planilha", "WhatsApp na mão", "Um sistema que não atende"],
  },
  {
    key: "prazo",
    question: "Última: para quando você precisa?",
    options: ["O quanto antes", "Em 1 a 3 meses", "Só estou pesquisando"],
  },
];

/** A pessoa quer contratar ou pedir orçamento? (abre o diagnóstico) */
export function isLeadIntent(text: string): boolean {
  const q = normalize(text);
  return /\b(quero (um |uma )?(orcamento|diagnostico)|fazer (um |o )?(orcamento|diagnostico)|pedir (um )?orcamento)\b/.test(
    q,
  );
}

const RAMO_KIT: [RegExp, string, string][] = [
  [/oficina|mecan|carro|funilaria/, "/negocios/oficina-mecanica", "Sistema para oficina mecânica"],
  [
    /clinic|consult|dentist|pacient|saude/,
    "/negocios/clinica",
    "Sistema para clínica e consultório",
  ],
  [
    /academia|estudio|crossfit|pilates|ginasio/,
    "/negocios/academia",
    "Sistema para academia e estúdio",
  ],
  [
    /lanchonete|restaurante|hamburgu|delivery|pizzaria|bar\b/,
    "/negocios/lanchonete",
    "Sistema para lanchonete e restaurante",
  ],
  [
    /deposito|bebida|adega|distribuidora/,
    "/negocios/deposito-bebidas",
    "Sistema para depósito de bebidas",
  ],
  [/roupa|moda|boutique|vestuario/, "/negocios/loja-roupas", "Sistema para loja de roupas"],
  [/pet|veterin|banho|tosa/, "/negocios/pet-shop", "Sistema para pet shop"],
  [
    /transport|logistic|frete|entrega/,
    "/negocios/logistica",
    "Sistema para transportadora e logística",
  ],
];

const PROBLEMA_SOL: [RegExp, string, string][] = [
  [/whatsapp|atendimento/, "/solucoes/atendimento-whatsapp", "Atendimento no WhatsApp"],
  [/agenda|lembrete|horario|consulta/, "/solucoes/agenda-online", "Agenda online com lembretes"],
  [/pedido|estoque/, "/solucoes/estoque-pedidos", "Estoque e pedidos"],
  [/cobranca|pagamento|inadimpl/, "/solucoes/cobranca-automatica", "Cobrança automática"],
  [/venda|cliente|crm|lead/, "/solucoes/crm-sob-medida", "CRM sob medida"],
  [/planilha|retrabalho|manual|tarefa/, "/solucoes/automacao-tarefas", "Automação de tarefas"],
];

export interface LeadLink {
  label: string;
  href: string;
}

/** Sistema do ramo e soluções que combinam com o problema. */
export function recommend(a: LeadAnswers): LeadLink[] {
  const out: LeadLink[] = [];
  const ramo = normalize(a.ramo ?? "");
  const kit = RAMO_KIT.find(([re]) => re.test(ramo));
  if (kit) out.push({ label: kit[2], href: kit[1] });
  const prob = normalize(`${a.problema ?? ""} ${a.hoje ?? ""}`);
  for (const [re, href, label] of PROBLEMA_SOL) {
    if (re.test(prob) && !out.some((l) => l.href === href)) out.push({ label, href });
  }
  if (out.length < 2) out.push({ label: "Catálogo de soluções", href: "/solucoes" });
  return out.slice(0, 3);
}

/** Resumo pronto para mandar ao João (sem dado pessoal: a pessoa completa no contato). */
export function leadSummary(a: LeadAnswers): string {
  const parts = [
    "Olá, João! Vim pelo seu site e fiz o diagnóstico no Nexus.",
    a.ramo && `Meu negócio: ${a.ramo}.`,
    a.problema && `O que mais pesa hoje: ${a.problema}.`,
    a.hoje && `Hoje fazemos com: ${a.hoje}.`,
    a.prazo && `Prazo: ${a.prazo}.`,
    a.ideia && `O que desenhamos no Nexus: ${a.ideia}.`,
    a.maisPerto && `Parecido com o que você já fez: ${a.maisPerto}.`,
    a.ideia ? "Gostaria de uma cotação." : "Gostaria de conversar sobre uma solução.",
  ];
  return parts.filter(Boolean).join(" ");
}

/** Texto do Nexus ao fim do diagnóstico, curto e humano. */
export function leadClosing(a: LeadAnswers): string {
  const urgent = /antes/.test(normalize(a.prazo ?? ""));
  const just = /pesquisando/.test(normalize(a.prazo ?? ""));
  const head = just
    ? "Ótimo para conhecer. Separei o que mais combina com o seu caso."
    : urgent
      ? "Entendi. Dá para começar pequeno e rápido, pelo que mais dói."
      : "Entendi. Isso tem solução sem complicar a rotina.";
  return `${head} Montei um resumo para você mandar ao João; ele responde com escopo, prazo e valor por escrito, depois de uma conversa sem compromisso.`;
}

/** Sugestões e saudação conforme a página em que a pessoa está. */
export function pageHints(path: string): {
  greeting?: string;
  suggestions: string[];
  ramo?: string;
} {
  const kit = path.match(/^\/negocios\/([^/]+)/)?.[1];
  if (kit) {
    const ramo = RAMO_KIT.find(([, href]) => href === `/negocios/${kit}`)?.[2].replace(
      "Sistema para ",
      "",
    );
    return {
      ...(ramo
        ? {
            greeting: `Quer ver como isso funcionaria no seu negócio (${ramo})? Faço um diagnóstico rápido, são 3 perguntas.`,
          }
        : {}),
      suggestions: [
        "Quero um orçamento",
        "Como funciona trabalhar com ele?",
        "Quanto custa um sistema?",
      ],
      ...(ramo ? { ramo } : {}),
    };
  }
  if (path.startsWith("/solucoes")) {
    return {
      suggestions: ["Quero um orçamento", "Quanto custa um sistema?", "Tem algo para o meu ramo?"],
    };
  }
  if (path.startsWith("/projetos/agromonitor")) {
    return {
      greeting:
        "Pode perguntar do AgroMonitor: como avisa, o que mede, a tecnologia, o que quiser.",
      suggestions: [
        "Como o AgroMonitor avisa?",
        "Com que temperatura ele avisa?",
        "Os dados são reais?",
      ],
    };
  }
  if (path.startsWith("/projetos")) {
    return {
      suggestions: [
        "Ele criou uma plataforma de lojas?",
        "Quais tecnologias ele usa?",
        "Onde está o currículo?",
      ],
    };
  }
  if (
    path.startsWith("/ferramentas") ||
    path.startsWith("/laboratorio") ||
    path.startsWith("/guia")
  ) {
    return {
      suggestions: [
        "O que é MCP?",
        "Como criar um agente no n8n?",
        "O backend do site está junto do front?",
      ],
    };
  }
  if (path.startsWith("/whatsapp")) {
    return {
      suggestions: [
        "Quero um orçamento",
        "Ele integra com a API do WhatsApp?",
        "O que é a janela de 24 horas?",
      ],
    };
  }
  return { suggestions: [] };
}
