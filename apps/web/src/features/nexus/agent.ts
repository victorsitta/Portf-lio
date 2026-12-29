/**
 * Nexus: o agente do portfólio. Roda só no navegador, sem IA externa e sem servidor.
 *
 * Como pensa, em ordem:
 *  1. Conversa (oi, obrigado, quem é você, "sou recrutador").
 *  2. Pedido de dado pessoal (endereço, CPF, idade...): recusa com educação.
 *  3. Pedido para ir a algum lugar ("me leva aos projetos"): navega.
 *  4. Pergunta com resposta aprovada (faq.yaml): responde com ela.
 *  5. Busca no portfólio inteiro (BM25 com sinônimos e erro de digitação) e monta a resposta
 *     com as frases mais relevantes e os links de onde tirou.
 *  6. Não achou: diz que não sabe e sugere perguntas (nunca inventa).
 * Lembra o assunto anterior: "e na Draiven?" ou "quais tecnologias?" continuam a conversa.
 */

import {
  type AskResult,
  ask,
  buildIndex,
  type FaqEntry,
  type FaqLink,
  isGenericTerm,
  normalize,
  terms,
} from "./ask";
import type { KnowledgeDoc, KnowledgeKind } from "./knowledge";

export type Audience = "r" | "e" | "d" | "all";

export interface Knowledge {
  faq: FaqEntry[];
  docs: KnowledgeDoc[];
}

export interface Reply {
  text: string;
  links: FaqLink[];
  suggestions: string[];
  /** O agente pode levar a pessoa até uma página ou seção. */
  navigate?: string;
  /** O agente pode trocar a visão do site (recrutador, empresa, dev). */
  setAudience?: Audience;
  /** De onde veio a resposta (aparece discreto na interface). */
  source: "conversa" | "aprovada" | "portfolio" | "privacidade" | "nao-sei";
}

const SUGGESTIONS: Record<Audience, string[]> = {
  r: [
    "O que ele fez na Entende.ai?",
    "Quais projetos têm demonstração no ar?",
    "Quais tecnologias ele usa?",
    "O que dizem sobre ele?",
    "Onde baixo o currículo?",
    "Como contratar o João?",
  ],
  e: [
    "Ele faz sistema para a minha empresa?",
    "Quais projetos têm demonstração no ar?",
    "Quanto custa um sistema?",
    "Ele faz automação no WhatsApp?",
    "Ele criou uma plataforma de lojas?",
    "Como funciona trabalhar com ele?",
  ],
  d: [
    "Como ele organiza o código?",
    "Que ferramentas tem no site?",
    "Ele trabalha com RAG e agentes?",
    "Onde vejo o código dele?",
    "Como este site foi feito?",
    "Ele sabe AWS?",
  ],
  all: [
    "Quem é o João?",
    "O que é o Menino do Vaso?",
    "Onde ele trabalha hoje?",
    "Quais projetos ele tem?",
    "Ele faz sistema para empresas?",
    "Ele ganhou algum prêmio?",
  ],
};

export function suggestionsFor(audience: Audience): string[] {
  return SUGGESTIONS[audience];
}

export function greeting(audience: Audience): string {
  const base = "Oi! Eu sou o Nexus e conheço o portfólio inteiro do João.";
  if (audience === "r")
    return `${base} Posso resumir experiência, projetos, formação e recomendações, e te levar ao currículo.`;
  if (audience === "e")
    return `${base} Me conte o seu negócio ou o seu problema que eu mostro o que ele pode construir para você.`;
  if (audience === "d")
    return `${base} Pergunte de stack, arquitetura, projetos, ferramentas ou do laboratório.`;
  return `${base} Pergunte o que quiser: história, trabalho, projetos, ferramentas, formação ou soluções para empresas.`;
}

/* ---------------- busca (BM25) ---------------- */

interface DocIndex {
  doc: KnowledgeDoc;
  tf: Map<string, number>;
  len: number;
  /** Só entra na busca se a pergunta tiver um destes termos (assunto pessoal). */
  gate: Set<string> | null;
}

export interface Brain {
  faq: ReturnType<typeof buildIndex>;
  docs: DocIndex[];
  df: Map<string, number>;
  avgLen: number;
  /** Nomes próprios do portfólio (empresas, projetos) para entender "e na Draiven?". */
  entities: Map<string, string>;
  /** Dúvidas prontas por projeto (chave: endereço da página). */
  duvidas: Map<string, { gate: Set<string>; index: ReturnType<typeof buildIndex>; label: string }>;
}

/** Termos de um trecho para o índice: o título vale 3 vezes. */
export function indexTerms(doc: Pick<KnowledgeDoc, "title" | "text" | "duvida">): string[] {
  const title = terms(doc.title);
  const keys = doc.duvida ? terms(doc.duvida.keys.join(" ")) : [];
  return [...title, ...title, ...title, ...keys, ...terms(doc.text)];
}

export function buildBrain(k: Knowledge): Brain {
  const docs = k.docs.map((doc) => {
    const tf = new Map<string, number>();
    const list = doc.k ? doc.k.split(" ") : indexTerms(doc);
    for (const t of list) if (t) tf.set(t, (tf.get(t) ?? 0) + 1);
    return { doc, tf, len: list.length, gate: doc.gate ? new Set(terms(doc.gate)) : null };
  });
  const df = new Map<string, number>();
  for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  const avgLen = docs.reduce((s, d) => s + d.len, 0) / Math.max(1, docs.length);
  // Nomes próprios (empresas, produtos, projetos) para entender "e na Draiven?".
  // Palavras genéricas dos títulos ("painel", "sistema", "automação") não contam.
  const GENERIC = new Set([
    "painel",
    "sistema",
    "agente",
    "plataforma",
    "sem",
    "codigo",
    "para",
    "saa",
    "cloud",
    "engineering",
  ]);
  const entities = new Map<string, string>();
  for (const d of k.docs) {
    if (d.kind === "experiencia" || d.kind === "projeto" || d.kind === "produto") {
      const name = d.title.split("·")[0]?.trim() ?? d.title;
      for (const t of normalize(name).split(" ")) {
        const c = terms(t)[0];
        if (c && c.length >= 3 && !isGenericTerm(c) && !GENERIC.has(c) && !entities.has(c))
          entities.set(c, name);
      }
    }
  }
  const duvidas: Brain["duvidas"] = new Map();
  for (const d of k.docs) {
    if (!d.duvida) continue;
    const g = duvidas.get(d.href) ?? {
      gate: new Set(terms(d.gate ?? "")),
      index: [],
      label: d.label ?? d.title,
    };
    g.index.push(...buildIndex([{ id: d.id, answer: d.text, ...d.duvida }]));
    duvidas.set(d.href, g);
  }
  return { faq: buildIndex(k.faq), docs, df, avgLen, entities, duvidas };
}

export function search(
  brain: Brain,
  qTerms: string[],
  limit = 5,
  include: (doc: KnowledgeDoc) => boolean = () => true,
): { doc: KnowledgeDoc; score: number }[] {
  const N = brain.docs.length;
  const k1 = 1.4;
  const b = 0.7;
  return brain.docs
    .filter((d) => include(d.doc) && (!d.gate || qTerms.some((t) => d.gate?.has(t))))
    .map((d) => {
      let score = 0;
      for (const t of qTerms) {
        const f = d.tf.get(t);
        if (!f) continue;
        const n = brain.df.get(t) ?? 0;
        const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
        score += (idf * f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / brain.avgLen));
      }
      return { doc: d.doc, score };
    })
    .filter((s) => s.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, limit);
}

/** As frases do trecho que mais têm a ver com a pergunta. */
export function bestSentences(text: string, qTerms: string[], max = 2): string {
  const q = new Set(qTerms);
  const sentences = text.split(/(?<=[.!?])\s+|\s·\s/).filter((s) => s.trim().length > 25);
  const scored = sentences.map((s, i) => ({
    s: s.trim(),
    i,
    score: terms(s).filter((t) => q.has(t)).length,
  }));
  const top = scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, max)
    .sort((a, b) => a.i - b.i)
    .map((x) => x.s.replace(/[.;,]?$/, "."));
  return (top.length ? top : sentences.slice(0, 1).map((s) => s.trim())).join(" ");
}

/** Corta uma frase longa no último espaço antes do limite. */
const clip = (s: string, max = 200) => {
  const t = s.trim().replace(/[.;,:]$/, "");
  if (t.length <= max) return `${t}.`;
  return `${t.slice(0, t.lastIndexOf(" ", max)).replace(/[,;:]$/, "")}…`;
};

/**
 * Resposta curta, em tom de conversa: uma ou duas frases, a partir do trecho mais relevante.
 * Nada de colar o trecho inteiro.
 */
export function humanAnswer(doc: KnowledgeDoc, qTerms: string[]): string {
  const name = doc.title.split("·")[0]?.trim() ?? doc.title;
  const sentences = doc.text
    .split(/(?<=[.!?])\s+|\s·\s/)
    .map((s) => s.trim())
    // Frase de verdade: pelo menos 5 palavras e não uma lista de etiquetas ("ia, mcp, integracoes").
    .filter(
      (s) =>
        s.length > 20 &&
        s.split(/\s+/).length >= 5 &&
        !/^[\p{L}\d-]+(, [\p{L}\d-]+)+\.?$/u.test(s) &&
        normalize(s) !== normalize(name),
    );
  const q = new Set(qTerms);
  const best =
    [...sentences].sort(
      (a, b) => terms(b).filter((t) => q.has(t)).length - terms(a).filter((t) => q.has(t)).length,
    )[0] ??
    sentences[0] ??
    doc.text;
  const first = sentences[0] ?? best;
  const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

  switch (doc.kind) {
    case "negocio":
      return `Tem sim. ${clip(first)} Quer ver como funciona?`;
    case "solucao":
      return `Sim, ele faz isso. ${clip(first)}`;
    case "experiencia":
      return `Na ${name}, ${lower(clip(best))}`;
    case "projeto":
    case "produto":
      return `${name}: ${lower(clip(best))}`;
    case "recomendacao":
      return `Quem trabalhou com ele conta: "${clip(best, 180).replace(/\.$/, "")}".`;
    case "guia":
      return `${clip(best)} Tem um guia sobre isso: "${doc.title}".`;
    case "blog":
      return `Ele escreveu sobre isso em "${doc.title}". ${clip(best, 160)}`;
    case "formacao":
    case "competencia":
    case "softskill":
    case "reconhecimento":
    case "trajetoria":
      return clip(best);
    default:
      return clip(best);
  }
}

/* ---------------- intenções ---------------- */

const has = (q: string, words: string[]) =>
  words.some((w) => new RegExp(`(^|\\s)${w}(\\s|$)`).test(q));

const PRIVATE = [
  "cpf",
  "rg",
  "endereco",
  "rua",
  "casa",
  "idade",
  "nasceu",
  "aniversario",
  "religiao",
  "senha",
  "conta bancaria",
];

/** Lugares para onde o Nexus sabe levar (palavra → endereço). */
const PLACES: [string[], string, string][] = [
  [["projeto", "projetos", "portfolio"], "/projetos", "Projetos"],
  [["curriculo", "cv", "resumo"], "/resumo", "Resumo para imprimir"],
  [["contato", "whatsapp", "email"], "/#contato", "Contato"],
  [
    ["certificado", "certificados", "certificacoes", "certificacao"],
    "/certificacoes",
    "Certificações",
  ],
  [["ferramenta", "ferramentas", "postman", "webhook"], "/ferramentas", "Ferramentas"],
  [["laboratorio", "lab"], "/laboratorio", "Laboratório"],
  [["blog", "artigos", "artigo"], "/blog", "Blog"],
  [["solucoes", "solucao", "catalogo", "servicos"], "/solucoes", "Catálogo para empresas"],
  [["negocios", "ramo", "ramos"], "/negocios", "Sistemas por ramo"],
  [["sobre", "recomendacoes", "recomendacao"], "/sobre", "Sobre"],
  [["experiencia", "trabalho", "empresas"], "/#engenharia", "Experiência"],
  [["formacao", "faculdade"], "/#formacao", "Formação"],
  [["competencias", "stack", "tecnologias"], "/#competencias", "Competências"],
  [["arquitetura", "construo", "constroi"], "/?para=dev#como-construo", "Como ele constrói"],
  [["inicio", "comeco", "topo", "home"], "/", "Início"],
];

const NAV_VERBS = [
  "me leva",
  "leva",
  "abre",
  "abrir",
  "abra",
  "mostra",
  "mostre",
  "ir para",
  "vai para",
  "va para",
  "quero ver",
  "navegar",
  "me manda",
];

/** Palavras que indicam continuação ("e na Draiven?", "quais tecnologias?"). */
const FOLLOW = [
  "e",
  "dele",
  "nisso",
  "nesse",
  "nessa",
  "isso",
  "la",
  "ali",
  "ai",
  "tambem",
  "mais",
];

const AUDIENCE_SAYS: [string[], Audience][] = [
  [
    [
      "sou recrutador",
      "sou recrutadora",
      "sou rh",
      "trabalho com rh",
      "estou contratando",
      "tenho uma vaga",
    ],
    "r",
  ],
  [
    [
      "tenho uma empresa",
      "tenho um negocio",
      "sou empresario",
      "sou empresaria",
      "minha empresa",
      "meu negocio",
      "tenho uma loja",
    ],
    "e",
  ],
  [
    ["sou dev", "sou desenvolvedor", "sou desenvolvedora", "sou programador", "sou programadora"],
    "d",
  ],
];

const AUDIENCE_NAME: Record<Audience, string> = {
  r: "recrutador",
  e: "empresa",
  d: "dev",
  all: "tudo",
};

/* ---------------- o agente ---------------- */

export class NexusAgent {
  private topic: string[] = [];
  audience: Audience;
  /** Página aberta: numa página de projeto, "quanto custa?" é sobre ele. */
  page = "";

  constructor(
    private brain: Brain,
    audience: Audience = "all",
  ) {
    this.audience = audience;
  }

  reply(question: string): Reply {
    const q = normalize(question);
    const sug = suggestionsFor(this.audience);
    if (!q)
      return { text: greeting(this.audience), links: [], suggestions: sug, source: "conversa" };

    // 1. Conversa
    if (
      /^(oi+|ola|opa|e ai|eai|bom dia|boa tarde|boa noite|hello|hi|hey)\b/.test(q) &&
      q.split(" ").length <= 4
    )
      return { text: greeting(this.audience), links: [], suggestions: sug, source: "conversa" };
    if (/^(obrigad|valeu|vlw|brigad|thanks|show|top|massa|legal|perfeito)/.test(q))
      return {
        text: "Por nada! Se quiser, pergunte mais alguma coisa ou fale direto com o João.",
        links: [{ label: "Contato", href: "/#contato" }],
        suggestions: sug.slice(0, 3),
        source: "conversa",
      };
    if (
      /(quem (e|eh) voce|o que voce (faz|sabe|e)|como voce funciona|voce e uma ia|voce e um robo|voce usa ia|chatgpt)/.test(
        q,
      )
    )
      return {
        text: "Sou o Nexus, o agente deste portfólio. Conheço tudo o que está no site: história, experiência, projetos, ferramentas, formação, recomendações e soluções para empresas. Funciono só no seu navegador, sem IA externa: nada do que você escreve sai daqui. Também te levo até qualquer página. É só pedir.",
        links: [],
        suggestions: sug.slice(0, 4),
        source: "conversa",
      };

    // Quem está perguntando
    for (const [phrases, aud] of AUDIENCE_SAYS) {
      // Pergunta ("ele faz sistema para a minha empresa?") não é apresentação: segue para a resposta.
      if (!question.includes("?") && phrases.some((p) => q.includes(p))) {
        this.audience = aud;
        return {
          text: `Combinado: vou responder pensando em quem é ${AUDIENCE_NAME[aud] === "empresa" ? "dono de empresa" : AUDIENCE_NAME[aud]}. ${greeting(aud).replace("Oi! Eu sou o Nexus e conheço o portfólio inteiro do João. ", "")}`,
          links: [],
          suggestions: suggestionsFor(aud),
          setAudience: aud,
          source: "conversa",
        };
      }
    }

    // 2. Dado pessoal
    if (has(q, PRIVATE))
      return {
        text: "Isso eu não informo: dados pessoais do João ficam fora do site. Para falar com ele, use a seção Contato.",
        links: [{ label: "Contato", href: "/#contato" }],
        suggestions: sug.slice(0, 3),
        source: "privacidade",
      };

    // 3. Navegação
    if (NAV_VERBS.some((v) => q.startsWith(v) || q.includes(` ${v} `))) {
      const words = q.split(" ");
      const place = PLACES.find(([keys]) => keys.some((k) => words.includes(k)));
      if (place) {
        const [, href, label] = place;
        return {
          text: `Te levo para ${label}.`,
          links: [{ label, href }],
          suggestions: sug.slice(0, 3),
          navigate: href,
          source: "conversa",
        };
      }
    }

    // Termos da pergunta, com o assunto anterior quando é continuação.
    let qTerms = terms(question);
    const words = q.split(" ");
    const mentionsEntity = qTerms.some((t) => this.brain.entities.has(t));
    // Pergunta pronta do site ("Quanto custa um sistema?") nunca é continuação.
    const isReady = this.brain.faq.some((f) => normalize(f.entry.q) === q);
    const isFollow =
      this.topic.length > 0 &&
      !isReady &&
      !mentionsEntity &&
      (qTerms.length <= 2 || FOLLOW.includes(words[0] ?? ""));
    if (isFollow) qTerms = [...new Set([...qTerms, ...this.topic])];

    // Dúvida sobre um projeto que tem respostas próprias.
    const own = this.aboutProject(question, qTerms, mentionsEntity, isReady);
    if (own) return own;

    // 4. Resposta aprovada
    const faq: AskResult = ask(
      isFollow ? `${question} ${this.topic.join(" ")}` : question,
      this.brain.faq,
    );
    const hits = search(
      this.brain,
      qTerms,
      6,
      (doc) => doc.kind !== "voz" && (!doc.duvida || mentionsEntity),
    );

    // Na continuação ("e quais tecnologias usa lá?"), a resposta pronta só vale se for do mesmo assunto.
    const topicNames = isFollow
      ? this.topic.flatMap((t) => {
          const n = this.brain.entities.get(t);
          return n ? [normalize(n)] : [];
        })
      : [];
    const faqOnTopic =
      !topicNames.length || topicNames.some((n) => normalize(faq.entry?.answer ?? "").includes(n));

    // Pergunta específica ("sistema pra academia") ganha da resposta genérica quando o portfólio
    // tem um item com esse nome e a resposta pronta não fala dele.
    const top0 = hits[0];
    const specific =
      !!top0 &&
      top0.score >= 2 &&
      terms(top0.doc.title).some(
        (t) =>
          qTerms.includes(t) &&
          !isGenericTerm(t) &&
          !normalize(faq.entry?.answer ?? "").includes(t),
      );

    if (faq.entry && faq.confidence >= 0.5 && faqOnTopic && !specific) {
      this.remember(qTerms);
      return {
        text: faq.entry.answer,
        links: faq.entry.links.slice(0, 3),
        suggestions: this.followUps(faq.related.map((r) => r.q)),
        source: "aprovada",
      };
    }

    // 5. Busca no portfólio
    const top = hits[0];
    if (top && top.score >= 1.2) {
      this.remember(qTerms);
      // Fontes do mesmo tipo de assunto (recomendação e blog só quando são o assunto principal).
      const aside = (k: KnowledgeKind) => k === "recomendacao" || k === "blog";
      const seen = new Set<string>();
      const links = hits
        .filter(
          (h) =>
            h.score >= top.score * 0.5 &&
            h.doc.kind !== "voz" &&
            (h === top || !aside(h.doc.kind) || aside(top.doc.kind)) &&
            !seen.has(h.doc.href) &&
            seen.add(h.doc.href),
        )
        .slice(0, 3)
        .map((h) => ({ label: h.doc.label ?? h.doc.title, href: h.doc.href }));
      return {
        text: humanAnswer(top.doc, qTerms),
        links,
        suggestions: this.followUps(faq.related.map((r) => r.q)),
        source: "portfolio",
      };
    }

    // Resposta aprovada com confiança menor ainda é melhor que nada.
    if (faq.entry) {
      this.remember(qTerms);
      return {
        text: faq.entry.answer,
        links: faq.entry.links,
        suggestions: this.followUps(faq.related.map((r) => r.q)),
        source: "aprovada",
      };
    }

    // 6. Não sei
    return {
      text: "Não encontrei isso no portfólio, e prefiro não inventar. Tente perguntar de outro jeito, escolha uma das sugestões ou fale direto com o João.",
      links: [{ label: "Contato", href: "/#contato" }],
      suggestions: [...faq.related.map((r) => r.q), ...sug].slice(0, 4),
      source: "nao-sei",
    };
  }

  /** Dúvida de um projeto: citado na pergunta, assunto da conversa ou página aberta. */
  private aboutProject(
    question: string,
    qTerms: string[],
    named: boolean,
    isReady: boolean,
  ): Reply | null {
    for (const [href, g] of this.brain.duvidas) {
      const own = terms(question);
      const direct = own.some((t) => g.gate.has(t));
      const context = qTerms.some((t) => g.gate.has(t)) || (!named && this.page === href);
      if (!direct && !context) continue;
      if (!direct && isReady) continue;
      const rest = own.filter((t) => !g.gate.has(t));
      const hit = ask(rest.join(" "), g.index);
      if (!hit.entry || hit.confidence < (direct ? 0.35 : 0.5)) continue;
      this.topic = [...g.gate].slice(0, 1);
      return {
        text: hit.entry.answer,
        links: [{ label: g.label, href }, ...hit.entry.links].slice(0, 3),
        suggestions: this.followUps(hit.related.map((r) => r.q)),
        source: "aprovada",
      };
    }
    return null;
  }

  private remember(qTerms: string[]) {
    const ents = qTerms.filter((t) => this.brain.entities.has(t));
    this.topic = ents.length ? ents : qTerms.slice(0, 3);
  }

  private followUps(related: string[]): string[] {
    const pool = [...related, ...suggestionsFor(this.audience)];
    return [...new Set(pool)].slice(0, 3);
  }
}
