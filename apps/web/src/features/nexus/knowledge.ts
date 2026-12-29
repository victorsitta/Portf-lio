/**
 * Base de conhecimento do Nexus: o portfólio inteiro em pedaços de texto com título e link.
 * Gerada no build a partir do mesmo conteúdo que monta as páginas (nada escrito duas vezes).
 * Só entra o que já é público no site.
 */

export type KnowledgeKind =
  | "faq"
  | "pagina"
  | "experiencia"
  | "projeto"
  | "produto"
  | "solucao"
  | "negocio"
  | "formacao"
  | "competencia"
  | "softskill"
  | "reconhecimento"
  | "recomendacao"
  | "trajetoria"
  | "blog"
  | "guia"
  | "voz";

export interface KnowledgeDoc {
  id: string;
  kind: KnowledgeKind;
  title: string;
  text: string;
  href: string;
  /** Termos já processados (sinônimos, plural, erro de digitação), separados por espaço. Feito no build. */
  k?: string;
  /** Frase do João, exatamente como está no voz.yaml (vira o cartão de citação). */
  quote?: string;
  /**
   * Trecho que só pode ser usado quando a pergunta é sobre aquilo (vida pessoal).
   * Palavras separadas por espaço; a busca só considera o trecho se a pergunta tiver uma delas.
   */
  gate?: string;
  /** Nome do link quando o título do trecho não serve (ex.: a página do projeto). */
  label?: string;
  /** Dúvida com resposta pronta sobre um projeto. */
  duvida?: { q: string; keys: string[]; links: { label: string; href: string }[] };
}

/** Campos visuais ou internos que não ajudam a responder. */
const SKIP = new Set([
  "status",
  "order",
  "art",
  "theme",
  "color",
  "icon",
  "logo",
  "image",
  "cover",
  "photo",
  "photos",
  "file",
  "accent",
  "svg",
  "hue",
  "x",
  "y",
  "w",
  "h",
  "href",
  "url",
  "repo",
  "certificate",
  "credential",
  "badge",
  "slug",
  "post",
]);

const clean = (s: string) => s.replace(/\s+/g, " ").trim();

/** Qualquer objeto de conteúdo vira frases legíveis ("rótulo: valor"). */
export function flatten(value: unknown, depth = 0): string[] {
  if (value == null || depth > 4) return [];
  if (typeof value === "string") return value.trim() ? [clean(value)] : [];
  if (typeof value === "number" || typeof value === "boolean") return [];
  if (value instanceof Date) return [value.toISOString().slice(0, 10)];
  if (Array.isArray(value)) {
    if (value.every((v) => typeof v === "string")) return value.length ? [value.join(", ")] : [];
    return value.flatMap((v) => {
      const inner = flatten(v, depth + 1);
      return inner.length ? [inner.join(" · ")] : [];
    });
  }
  if (typeof value === "object") {
    const out: string[] = [];
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (SKIP.has(k)) continue;
      out.push(...flatten(v, depth + 1));
    }
    return out;
  }
  return [];
}

/** Markdown do blog → texto corrido (sem imagens, links viram só o texto). */
export function markdownToText(md: string): string {
  return clean(
    md
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/<[^>]+>/g, " ")
      .replace(/^#+\s*/gm, "")
      .replace(/[*_`>]/g, ""),
  );
}

/** Corta textos longos em pedaços de ~700 caracteres, sem quebrar frases. */
export function chunk(text: string, size = 700): string[] {
  const sentences = text.split(/(?<=[.!?])\s+/);
  const out: string[] = [];
  let cur = "";
  for (const s of sentences) {
    if (cur && cur.length + s.length > size) {
      out.push(cur.trim());
      cur = "";
    }
    cur += `${s} `;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

/** Monta os documentos de uma coleção (um ou mais pedaços por item). */
export function docsFrom(
  kind: KnowledgeKind,
  items: { id: string; title: string; href: string; data: unknown; extra?: string }[],
): KnowledgeDoc[] {
  return items.flatMap((it) => {
    const text = clean([...flatten(it.data), it.extra ?? ""].join(". ").replace(/\.\s*\./g, "."));
    return chunk(text).map((t, i) => ({
      id: `${kind}:${it.id}${i ? `:${i}` : ""}`,
      kind,
      title: it.title,
      text: t,
      href: it.href,
    }));
  });
}

/** Palavras que dizem que a pergunta é sobre o projeto (a primeira é o nome dele). */
export const PROJECT_GATES: Record<string, string> = {
  agromonitor: "agromonitor agro silo grao armazem",
};

export interface DuvidaEntry {
  id: string;
  data: {
    project: string;
    q: string;
    keys: string[];
    answer: string;
    links: { label: string; href: string }[];
  };
}

/** Dúvidas de um projeto viram trechos que só entram quando o assunto é ele. */
export function duvidaDocs(entries: DuvidaEntry[], names: Map<string, string>): KnowledgeDoc[] {
  return entries.map((e) => {
    const label = names.get(e.data.project) ?? e.data.project;
    return {
      id: `duvida:${e.id}`,
      kind: "projeto" as const,
      title: `${label.split("·")[0]?.trim()} · ${e.data.q}`,
      text: e.data.answer,
      href: `/projetos/${e.data.project}`,
      gate: PROJECT_GATES[e.data.project] ?? e.data.project,
      label,
      duvida: { q: e.data.q, keys: e.data.keys, links: e.data.links },
    };
  });
}

/** Assuntos pessoais: decisão do João (2026-11-30), só quando a pessoa pergunta. */
export const PERSONAL_GATE =
  "noiva noivo namorada namorado casado casada casamento esposa familia pais pai mae sonho sonhos vida pessoal futuro filhos";

export interface VozEntry {
  id: string;
  data: {
    pergunta: string;
    resposta: string;
    temas: string[];
    publico: "sim" | "nao" | "pendente";
    so_se_perguntarem: boolean;
  };
}

/**
 * As respostas do João que podem ir para o site. Só `publico: sim`.
 * O texto indexado junta a pergunta e a resposta; a citação é a resposta, sem mexer.
 */
export function vozDocs(entries: VozEntry[]): KnowledgeDoc[] {
  return entries
    .filter((e) => e.data.publico === "sim")
    .map((e) => ({
      id: `voz:${e.id}`,
      kind: "voz" as const,
      title: `Nas palavras do João: ${e.data.pergunta}`,
      text: clean(`${e.data.pergunta} ${e.data.resposta} ${e.data.temas.join(" ")}`),
      href: "/sobre",
      quote: e.data.resposta,
      ...(e.data.so_se_perguntarem ? { gate: PERSONAL_GATE } : {}),
    }));
}
