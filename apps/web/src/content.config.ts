import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { solutionCategories } from "./features/portfolio/categories";
import { publicationStatuses } from "./lib/publication";

const status = z.enum(publicationStatuses);

const timeline = defineCollection({
  loader: file("src/content/timeline.yaml"),
  schema: z.object({
    order: z.number().int(),
    marker: z.string(),
    title: z.string(),
    body: z.string(),
    /** Data só aparece se confirmada pelo proprietário. */
    year: z.number().int().optional(),
    /** Detalhes que abrem ao clicar na peça. */
    period: z.string().optional(),
    did: z.array(z.string()).default([]),
    learned: z.array(z.string()).default([]),
    soft: z.array(z.string()).default([]),
    proofLabel: z.string().optional(),
    proofHref: z.string().startsWith("/").optional(),
    status,
  }),
});

/** Ilustrações animadas disponíveis para as capacidades dos cases. */
export const capabilityArts = [
  "pipeline",
  "card-scan",
  "flight",
  "mail-router",
  "agent",
  "broadcast",
  "store",
  "dashboard",
  "api",
  "calendar",
  "menu",
  "loyalty",
  "invoice",
  "instagram",
  "workflow",
  "chatbot",
  "cloud",
  "school",
  "rating",
  "admin",
  "cashflow",
  "stock",
  "endpoint",
  "cart",
  "ai-chat",
  "landing",
  "shifts",
  "quote",
  "service-order",
  "delivery",
  "mold",
  "growth",
] as const;

/** Setores do catálogo de soluções para empresas. */
export const sectors = [
  "Comércio e varejo",
  "Restaurantes e delivery",
  "Serviços e agenda",
  "Indústria e distribuição",
  "Educação e ONGs",
  "Qualquer empresa",
] as const;

/**
 * Padrão de case (plano de refatoração de 2026-11-30): contexto, problema, minha parte,
 * arquitetura conceitual, decisões, implementação, qualidade, resultados, limites e evidências.
 * Tudo opcional: o que não estiver confirmado pelo proprietário fica fora do site.
 * Regra: nada de tela, código, cliente ou dado interno das empresas.
 */
const caseStudy = z.object({
  /** CLT, Freelance (PJ), voluntário... só quando confirmado. */
  bond: z.string().optional(),
  /** Em que estado está o que foi construído. */
  stage: z.enum(["producao", "prototipo", "estudo"]).optional(),
  /** Problema de negócio e quem sentia o problema. */
  problem: z.string().optional(),
  users: z.string().optional(),
  /** O que foi meu e o que foi do time — sem assumir produto coletivo como individual. */
  mine: z.array(z.string()).default([]),
  team: z.string().optional(),
  /** Arquitetura conceitual: passos do fluxo, sem detalhe proprietário. */
  flow: z.array(z.object({ label: z.string(), note: z.string().optional() })).default([]),
  flowNote: z.string().optional(),
  /** Decisões técnicas: a escolha, por que serve e o que ela custa. */
  decisions: z
    .array(
      z.object({
        choice: z.string(),
        why: z.string(),
        tradeoff: z.string(),
        /** Só quando a alternativa foi realmente avaliada. */
        instead: z.string().optional(),
      }),
    )
    .default([]),
  /** Desafios resolvidos na implementação. */
  challenges: z.array(z.string()).default([]),
  /** Testes, validação, segurança e tratamento de falhas — só o que existe de verdade. */
  quality: z.array(z.string()).default([]),
  /** Resultado com a fonte explícita (quem informou, como foi medido). */
  results: z
    .array(z.object({ title: z.string(), note: z.string(), source: z.string() }))
    .default([]),
  /** Limites honestos e próximos passos. */
  limits: z.array(z.string()).default([]),
  /** Evidência pública: demo, repositório, página. Sem link quando não há prova pública. */
  evidence: z
    .array(z.object({ label: z.string(), href: z.string().optional(), note: z.string() }))
    .default([]),
});

const experiences = defineCollection({
  loader: file("src/content/experiences.yaml"),
  schema: z.object({
    order: z.number().int(),
    org: z.string(),
    role: z.string(),
    /** Texto livre e editável, ex.: "21 de agosto" ou "maio de 2026". */
    since: z.string(),
    /** Fim do período, para experiências encerradas. */
    until: z.string().optional(),
    current: z.boolean(),
    /** O que a empresa faz, em uma frase, com base no site oficial (público). */
    about: z.string().optional(),
    /** Site oficial da empresa. */
    site: z.url().optional(),
    instagram: z.url().optional(),
    summary: z.string(),
    capabilities: z
      .array(z.object({ title: z.string(), body: z.string(), art: z.enum(capabilityArts) }))
      .min(1),
    stack: z.array(z.string()),
    /** Case no padrão de 10 pontos. Sem isto, a página mostra só as capacidades. */
    case: caseStudy.optional(),
    status,
  }),
});

const products = defineCollection({
  loader: file("src/content/products.yaml"),
  schema: z.object({
    order: z.number().int(),
    name: z.string(),
    kind: z.string(),
    since: z.string().optional(),
    stage: z.enum(["no_ar", "em_construcao", "planejado"]),
    summary: z.string(),
    story: z.array(z.string()),
    url: z.url().optional(),
    urlLabel: z.string().optional(),
    status,
  }),
});

const education = defineCollection({
  loader: file("src/content/education.yaml"),
  schema: z.object({
    order: z.number().int(),
    kind: z.enum(["tecnico", "graduacao", "certificacao", "badge", "curso", "carreira"]),
    title: z.string(),
    /** Código da credencial, como aparece no LinkedIn. */
    credentialId: z.string().optional(),
    /** Imagem do selo em src/assets/badges/ (ex.: aws-ccp.png). */
    badgeImage: z.string().optional(),
    /** Opcional: deixe vazio para não citar a instituição. */
    institution: z.string().optional(),
    detail: z.string().optional(),
    /** Data exibida (texto livre), ex.: "jul 2026" ou "válida até ago 2029". */
    date: z.string().optional(),
    state: z.enum(["concluido", "em_andamento", "conquistada", "em_preparacao"]),
    /** Caminho em public/, ex.: /certificados/ads.pdf. O botão só aparece se o arquivo existir. */
    certificate: z.string().startsWith("/").optional(),
    verifyUrl: z.url().optional(),
    status,
  }),
});

const repos = defineCollection({
  loader: file("src/content/repos.yaml"),
  schema: z.object({
    order: z.number().int(),
    name: z.string(),
    /** Nome do repositório em github.com/<githubUser>/<repo> (ver lib/site.ts). Opcional para projetos sem código público. */
    repo: z.string().optional(),
    description: z.string().optional(),
    stack: z.array(z.string()).default([]),
    demo: z.url().optional(),
    theme: z.enum(["ia", "cloud", "produto", "estudos"]),
    featured: z.boolean().default(false),
    status,
  }),
});

const solutions = defineCollection({
  loader: file("src/content/solutions.yaml"),
  schema: z.object({
    order: z.number().int(),
    name: z.string(),
    category: z.enum(solutionCategories),
    sectors: z.array(z.enum(sectors)).min(1),
    tagline: z.string(),
    problem: z.string(),
    outcomes: z.array(z.string()).min(1),
    steps: z.array(z.string()).min(1),
    /** Só aponta para algo real (case, produto, projeto). */
    proofLabel: z.string().optional(),
    proofHref: z.string().startsWith("/").optional(),
    /** A prova é algo que ainda estou construindo: o selo vira "construindo agora". */
    inProgress: z.boolean().default(false),
    art: z.enum(capabilityArts),
    status,
  }),
});

const skills = defineCollection({
  loader: file("src/content/skills.yaml"),
  schema: z.object({
    order: z.number().int(),
    group: z.string(),
    items: z.array(z.string()).min(1),
    /** Onde ver a prova deste grupo (página do site). */
    proof: z.object({ label: z.string(), href: z.string().startsWith("/") }).optional(),
    status,
  }),
});

/** Páginas de projeto: explicação + legenda de cada tela. O id é o mesmo de repos.yaml. */
const showcases = defineCollection({
  loader: file("src/content/showcases.yaml"),
  schema: z.object({
    intro: z.string(),
    /**
     * Contexto honesto do projeto (plano de 2026-11-30): em que estado ele está, de onde veio,
     * que problema resolve, o que foi decidido e o que ele não é. Tudo opcional.
     */
    stage: z.enum(["producao", "prototipo", "estudo"]).optional(),
    /** De onde o projeto veio (curso, projeto integrador, negócio próprio, TCC). */
    context: z.string().optional(),
    problem: z.string().optional(),
    /** Entrega observável; não confundir com impacto medido. */
    result: z.string().optional(),
    decisions: z
      .array(z.object({ choice: z.string(), why: z.string(), tradeoff: z.string() }))
      .default([]),
    /** O que o projeto não é, sem maquiagem. */
    limits: z.array(z.string()).default([]),
    /** Meu papel no projeto (ex.: "Liderei o projeto"). */
    role: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    /** Telas explicadas. Projeto sem interface (script, infraestrutura) fica sem telas. */
    shots: z
      .array(z.object({ file: z.string(), title: z.string(), caption: z.string() }))
      .default([]),
    /** Vídeo do projeto em public/videos/. */
    video: z
      .object({ file: z.string().startsWith("/videos/"), title: z.string(), caption: z.string() })
      .optional(),
    /** Endereço mostrado na barra das telas (padrão: o do demo). */
    host: z.string().optional(),
    /** Como funciona, em passos curtos. */
    flow: z.array(z.string()).default([]),
    /** O que o projeto mostra para quem contrata dev. */
    forRecruiters: z.array(z.string()).default([]),
    /** O que o projeto faz por quem tem um negócio. */
    forBusiness: z.array(z.string()).default([]),
  }),
});

/**
 * Cenário "um dia de..." de cada solução (id = id da solução). Pessoas e números fictícios,
 * sempre exibidos como ilustração.
 */
const moment = z.object({ time: z.string(), text: z.string() });
const scenarios = defineCollection({
  loader: file("src/content/scenarios.yaml"),
  schema: z.object({
    persona: z.string(),
    /** Onde a conversa acontece no celular simulado. */
    channel: z.enum(["WhatsApp", "Instagram", "Site", "E-mail", "Painel", "Telegram"]),
    before: z.array(moment).min(3),
    after: z.array(moment).min(3),
    chat: z
      .array(z.object({ from: z.enum(["cliente", "bot", "equipe", "sistema"]), text: z.string() }))
      .min(3),
    gains: z
      .array(
        z.object({
          value: z.number(),
          prefix: z.string().default(""),
          suffix: z.string().default(""),
          label: z.string(),
        }),
      )
      .min(1),
  }),
});

const yearMonth = z.string().regex(/^\d{4}-\d{2}$/);

const career = defineCollection({
  loader: file("src/content/career.yaml"),
  schema: z.object({
    order: z.number().int(),
    label: z.string(),
    detail: z.string(),
    kind: z.enum(["trabalho", "estudo", "negocio"]),
    start: yearMonth,
    /** Vazio = atual. */
    end: yearMonth.optional(),
    status,
  }),
});

/**
 * Kits "abra seu negócio": um sistema sob medida para cada tipo de negócio, com uma
 * demonstração ao vivo (telas, pedidos chegando, mensagens). Dados 100% fictícios.
 */
const kitStatus = z.enum(["novo", "separando", "saiu", "entregue"]);
const kits = defineCollection({
  loader: file("src/content/kits.yaml"),
  schema: z.object({
    order: z.number().int(),
    name: z.string(),
    tagline: z.string(),
    art: z.enum(capabilityArts),
    sectors: z.array(z.enum(sectors)).min(1),
    /** Nomes das telas para este negócio (ex.: "Coletas" em vez de "Pedidos"). */
    labels: z
      .object({
        orders: z.string().default("Pedidos"),
        stock: z.string().default("Estoque"),
        deliveries: z.string().default("Entregas"),
        chat: z.string().default("WhatsApp"),
      })
      .default({ orders: "Pedidos", stock: "Estoque", deliveries: "Entregas", chat: "WhatsApp" }),
    /** Nomes dos status no ramo (clínica não tem "a caminho"). */
    statuses: z
      .object({ novo: z.string(), separando: z.string(), saiu: z.string(), entregue: z.string() })
      .optional(),
    /** Texto do alerta quando um item fica abaixo do mínimo. */
    lowAlert: z.string().optional(),
    /** Do problema à solução: a dor, o que o sistema faz, a automação e o ganho (sem números inventados). */
    story: z
      .array(
        z.object({ pain: z.string(), solution: z.string(), auto: z.string(), gain: z.string() }),
      )
      .default([]),
    pains: z.array(z.string()).min(3),
    modules: z.array(z.object({ name: z.string(), text: z.string() })).min(3),
    kpis: z
      .array(
        z.object({
          label: z.string(),
          value: z.number(),
          money: z.boolean().default(false),
          suffix: z.string().default(""),
        }),
      )
      .min(2),
    chart: z.array(z.number()).min(5),
    orders: z
      .array(
        z.object({
          code: z.string(),
          who: z.string(),
          items: z.string(),
          total: z.number(),
          status: kitStatus,
        }),
      )
      .min(3),
    incoming: z.array(z.object({ who: z.string(), items: z.string(), total: z.number() })).min(2),
    stock: z
      .array(
        z.object({
          item: z.string(),
          qty: z.number().int(),
          min: z.number().int(),
          unit: z.string().default("un."),
        }),
      )
      .min(3),
    deliveries: z.array(z.object({ who: z.string(), where: z.string(), eta: z.string() })).min(2),
    chat: z
      .array(z.object({ from: z.enum(["cliente", "bot", "equipe", "sistema"]), text: z.string() }))
      .min(3),
    status,
  }),
});

/**
 * Detalhes de cada sistema por ramo (id = id do kit): jornada do início ao fim, automações,
 * funcionalidades e o jeito de desenhar a tela principal. Tudo ilustrativo.
 */
const kitflows = defineCollection({
  loader: file("src/content/kitflows.yaml"),
  schema: z.object({
    /** Cor de destaque do sistema. */
    accent: z.string().regex(/^#[0-9a-f]{6}$/i),
    /** Tela principal: lista de pedidos, quadro (kanban), agenda ou comandas da cozinha. */
    view: z.enum(["list", "kanban", "agenda", "tickets"]),
    /** Nomes das colunas (quadro/agenda). */
    columns: z.array(z.string()).length(3).optional(),
    journey: z
      .array(
        z.object({
          title: z.string(),
          text: z.string(),
          /** O que o sistema faz sozinho nesta etapa. */
          auto: z.string().optional(),
          channel: z.string(),
        }),
      )
      .min(6),
    automations: z.array(z.object({ when: z.string(), action: z.string() })).min(5),
    features: z.array(z.object({ group: z.string(), items: z.array(z.string()).min(3) })).min(4),
  }),
});

/** Soft skills, cada uma com a prova de onde aparece. */
const softskills = defineCollection({
  loader: file("src/content/softskills.yaml"),
  schema: z.object({
    order: z.number().int(),
    name: z.string(),
    proof: z.string(),
    href: z.string().startsWith("/").optional(),
    status,
  }),
});

/** Prêmios e reconhecimentos (fatos, sem nomes de terceiros). */
const recognitions = defineCollection({
  loader: file("src/content/recognitions.yaml"),
  schema: z.object({
    order: z.number().int(),
    title: z.string(),
    by: z.string(),
    detail: z.string(),
    kind: z.enum(["premio", "convite", "mentoria", "reconhecimento"]),
    /** Texto do blog que conta a história (o card leva até ele e mostra a foto). */
    post: z.string().optional(),
    date: z.string().optional(),
    status,
  }),
});

/**
 * Recomendações recebidas no LinkedIn (prints enviados pelo proprietário). Sem nome, foto nem empresa de
 * quem escreveu: só o cargo em termos gerais e o contexto. O link leva às recomendações no LinkedIn.
 */
const recommendations = defineCollection({
  loader: file("src/content/recommendations.yaml"),
  schema: z.object({
    order: z.number().int(),
    /** Quem ensinou (mentor, professor) fica em destaque. */
    kind: z.enum(["mentor", "professor", "colega"]).default("colega"),
    text: z.string(),
    role: z.string(),
    context: z.string(),
    date: z.string(),
    status,
  }),
});

/** Blog: diário (textos do proprietário, adaptados) e artigos. Markdown em src/content/blog/. */
const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "src/content/blog" }),
  schema: z.object({
    order: z.number().int(),
    title: z.string(),
    summary: z.string(),
    kind: z.enum(["diario", "artigo"]),
    tags: z.array(z.string()).default([]),
    /** Texto livre ("abr 2026"); vazio se a data não foi confirmada. */
    date: z.string().optional(),
    status,
  }),
});

/** Guia: textos curtos de engenharia e IA (viram páginas em /guia e conhecimento do Nexus). */
const guia = defineCollection({
  loader: glob({ pattern: "*.md", base: "src/content/guia" }),
  schema: z.object({
    order: z.number().int(),
    title: z.string(),
    summary: z.string(),
    /** Para quem é: r (recrutador), e (empresa), d (dev). */
    audience: z.array(z.enum(["r", "e", "d"])).min(1),
    tags: z.array(z.string()).default([]),
    /** Fontes usadas (links oficiais). */
    refs: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    status,
  }),
});

/**
 * Voz do João: respostas dele, nas palavras dele, para o Nexus citar.
 * Só `publico: sim` entra no conhecimento; `nao` e `pendente` ficam só no arquivo (ver voz.test.ts).
 */
const voz = defineCollection({
  loader: file("src/content/voz.yaml"),
  schema: z.object({
    pergunta: z.string(),
    fonte: z.string(),
    temas: z.array(z.string()).default([]),
    resposta: z.string(),
    publico: z.enum(["sim", "nao", "pendente"]),
    so_se_perguntarem: z.boolean().default(false),
    limite: z.string().optional(),
    motivo: z.string().optional(),
    pendente_por: z.string().optional(),
    falta: z.string().optional(),
    uso: z.string().optional(),
    status,
  }),
});

/** Nexus Pergunte: perguntas e respostas aprovadas sobre o João (sem IA). */
const faq = defineCollection({
  loader: file("src/content/faq.yaml"),
  schema: z.object({
    order: z.number().int(),
    q: z.string(),
    keys: z.array(z.string()).min(1),
    answer: z.string(),
    links: z.array(z.object({ label: z.string(), href: z.string().startsWith("/") })).default([]),
    status,
  }),
});

/** Dúvidas sobre um projeto (o Nexus só usa quando o assunto é aquele projeto). */
const duvidas = defineCollection({
  loader: file("src/content/duvidas.yaml"),
  schema: z.object({
    project: z.string(),
    order: z.number().int(),
    q: z.string(),
    keys: z.array(z.string()).min(1),
    answer: z.string(),
    links: z.array(z.object({ label: z.string(), href: z.string().startsWith("/") })).default([]),
    status,
  }),
});

export const collections = {
  duvidas,
  voz,
  guia,
  faq,
  recommendations,
  kitflows,
  kits,
  softskills,
  recognitions,
  blog,
  career,
  scenarios,
  showcases,
  timeline,
  experiences,
  products,
  education,
  repos,
  solutions,
  skills,
};
