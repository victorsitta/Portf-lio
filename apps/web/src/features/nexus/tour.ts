/**
 * Nexus em modo guia: um roteiro determinístico (sem IA, custo zero) que apresenta o portfólio.
 * Lógica pura aqui; a interface fica em NexusGuide.astro.
 */
import type { Lens } from "../audience/lens";

export interface TourAction {
  /** Texto do botão "Experimente". */
  readonly label: string;
  /** Seletores clicados em sequência (o Nexus faz pela pessoa). */
  readonly clicks: readonly string[];
}

export interface TourStep {
  /** id da seção na página. */
  readonly target: string;
  readonly title: string;
  readonly text: string;
  /** O que olhar ou clicar nesta seção. */
  readonly tip?: string;
  readonly action?: TourAction;
  /** Rolar além do topo da seção, em alturas de tela (ex.: seções com animação fixa). */
  readonly intoViewports?: number;
}

/** A primeira fala muda conforme quem está vendo. */
export function introFor(lens: Lens): string {
  switch (lens) {
    case "r":
      return "Vou te mostrar quem é o João, o que ele já entregou e as provas de cada coisa. Leva uns 2 minutos; pause, volte ou pare quando quiser.";
    case "e":
      return "Vou te mostrar o que o João pode construir para a sua empresa, com exemplos funcionando. Pause, volte ou pare quando quiser.";
    case "d":
      return "Vou direto ao que interessa: ferramentas que rodam no navegador, código e arquitetura. Pause, volte ou pare quando quiser.";
    default:
      return "Vou te mostrar o portfólio do João em uns 2 minutos: história, trabalho, projetos e o que ele constrói para empresas. Pause, volte ou pare quando quiser.";
  }
}

export const tourSteps: readonly TourStep[] = [
  {
    target: "topo",
    title: "Oi, eu sou o Nexus.",
    text: "",
    tip: 'No topo, "Ver como" muda o site para recrutador, empresa ou dev. Arraste a esfera para girar.',
  },
  {
    target: "origem",
    intoViewports: 1.7,
    title: "Do vaso ao algoritmo.",
    text: "No ensino médio, uma forma de cimento virou o Menino do Vaso. Antes do primeiro código, o João já vendia, atendia e entregava.",
    tip: "Continue rolando: a rede de pontos vira o vaso.",
  },
  {
    target: "resumo",
    title: "O essencial, de relance.",
    text: "Onde trabalha hoje, a stack principal, a formação e as credenciais, com a linha do tempo de 2018 até hoje.",
    tip: "Tem um currículo de uma página pronto para imprimir ou salvar em PDF.",
  },
  {
    target: "recrutador",
    title: "Por que contratar.",
    text: "Quatro pontos fortes, cada um com prova: o CRM que ele levou de 20% a 100%, a stack completa, as certificações e o senso de dono.",
    tip: "Os reconhecimentos têm fotos e levam à história de cada prêmio.",
  },
  {
    target: "trajetoria",
    title: "Sete peças de uma trajetória.",
    text: "Vaso, balcão, aviônica, circuitos, código, sistemas e nuvem. Cada peça mostra o que ele fez, o que aprendeu e as soft skills daquela fase.",
    tip: "Clique em qualquer peça para abrir os detalhes.",
    action: { label: "Abrir a peça Código", clicks: ["[data-journey-open='4']"] },
  },
  {
    target: "engenharia",
    title: "Onde ele trabalha e o que entrega.",
    text: "Entende.ai: CRM, módulo aéreo, e-mail automático e um agente de IA em produção. Draiven: WhatsApp, Instagram e chatbots. Antes, Nanomed. E o próprio negócio, o Menino do Vaso.",
    tip: '"Ver case completo" abre a página de cada empresa, com animações de cada entrega.',
  },
  {
    target: "codigo",
    title: "Projetos com telas explicadas.",
    text: "Cada destaque abre uma página com as telas reais e o que cada uma faz. Os outros projetos ficam no trilho logo abaixo.",
    tip: "Use as setas do trilho para ver mais projetos.",
    action: { label: "Andar o trilho", clicks: ["[data-rail-next]"] },
  },
  {
    target: "como-construo",
    title: "Como ele constrói.",
    text: "Um pedido feito pelo WhatsApp atravessa o sistema camada por camada: entrada, caso de uso, domínio, portas e adaptadores. O código de cada etapa aparece ao lado.",
    tip: "Role devagar e acompanhe o ponto brilhante descendo pelas camadas.",
  },
  {
    target: "empresas",
    title: "Para empresas.",
    text: '27 produtos por setor. Cada um tem um dia "sem" e "com" a solução, uma conversa simulada e ganhos ilustrativos. E, para quem vai abrir um negócio, sistemas completos funcionando.',
    tip: '"Ver os sistemas" leva aos 8 ramos com demonstração ao vivo.',
  },
  {
    target: "como-trabalhamos",
    title: "Como funciona trabalhar com ele.",
    text: "Conversa, diagnóstico, proposta por escrito, construção em partes e suporte. Sem surpresa no final.",
    tip: "As dúvidas comuns abrem com um clique.",
    action: { label: "Abrir uma dúvida", clicks: ["#como-trabalhamos details summary"] },
  },
  {
    target: "ia-aws",
    title: "Inteligência artificial na AWS.",
    text: 'Credenciais para quem contrata, "qual serviço usar" para quem desenvolve e o que isso resolve para quem tem empresa.',
    tip: "Escolha uma necessidade e veja o serviço indicado e o fluxo.",
    action: {
      label: "Ler notas fiscais com IA",
      clicks: ["[data-aws-tab='d']", "[data-aws-panel='d'] [data-aws-need='textract']"],
    },
  },
  {
    target: "formacao",
    title: "Do vaso ao algoritmo, na formação.",
    text: "Técnico em aviônica, mecatrônica e Análise e Desenvolvimento de Sistemas. A credencial AWS em destaque e os números por instituição.",
    tip: '"Ver todos" leva aos certificados, com link para verificar ou PDF.',
  },
  {
    target: "competencias",
    title: "Stack e soft skills.",
    text: "Mais de cem tecnologias e conceitos, as soft skills e o mapa de onde usei cada uma, no trabalho ou em projeto.",
    tip: "Passe o mouse nos logos para ver o nome.",
  },
  {
    target: "onde-usei",
    title: "Onde ele usou cada tecnologia.",
    text: "Cada tecnologia com os lugares onde foi usada de verdade: no trabalho (verde) ou em projetos. Cada lugar é um link para a prova.",
    tip: "Busque uma tecnologia, por exemplo React ou n8n.",
    action: { label: "Ver só o que usou no trabalho", clicks: ["[data-tm-filter='trabalho']"] },
  },
  {
    target: "como-foi-feito",
    title: "Por dentro deste site.",
    text: "Conteúdo validado por esquema, HTML estático, 3D carregado só quando precisa e testes a cada mudança.",
  },
  {
    target: "bancada",
    title: "Teste agora.",
    text: "Sete ferramentas que rodam no seu navegador: JSON, JWT, UUID, Base64, SHA-256, CNPJ e PIX. O selo prova que nada sai daqui.",
    tip: "Troque de ferramenta pelas abas ou pelas setas do teclado.",
    action: { label: "Abrir o leitor de PIX", clicks: ["[data-tool-tab='pix']"] },
  },
  {
    target: "laboratorio",
    title: "Um laboratório de verdade.",
    text: "100 clientes tentam de novo ao mesmo tempo e derrubam o servidor. Com jitter, as tentativas se espalham e ele aguenta.",
    action: { label: "Ligar o jitter", clicks: ["[data-jitter='full']"] },
  },
  {
    target: "contato",
    title: "Agora é com você.",
    text: "Fim do tour. Explore à vontade, mude a visão no topo ou fale com o João.",
  },
];

/** Só os passos cujas seções existem e estão visíveis (respeita a lente de público). */
export function visibleSteps(isVisible: (target: string) => boolean): TourStep[] {
  return tourSteps.filter((s) => isVisible(s.target));
}

/** Ordena os passos pela posição na página (cada visão reordena as seções). Capa e contato ficam nas pontas. */
export function orderByPosition(steps: TourStep[], top: (target: string) => number): TourStep[] {
  return [...steps].sort((a, b) => {
    if (a.target === "topo" || b.target === "contato") return -1;
    if (b.target === "topo" || a.target === "contato") return 1;
    return top(a.target) - top(b.target);
  });
}

/** Tempo de leitura confortável para o passo (ms), com mínimo e máximo. */
export function readingTime(step: TourStep): number {
  const words = `${step.title} ${step.text} ${step.tip ?? ""}`.split(/\s+/).length;
  return Math.min(16_000, Math.max(6_000, words * 300));
}
