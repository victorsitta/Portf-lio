/**
 * Nexus Pergunte: responde dúvidas sobre o João sem IA e sem servidor.
 * Reconhece palavras (sem acento, plural ou erro de digitação pequeno), troca sinônimos por um termo
 * comum e procura a pergunta aprovada mais parecida em `content/faq.yaml`.
 * Quando não tem certeza, diz que não sabe e sugere perguntas parecidas (nunca inventa).
 */

export interface FaqLink {
  label: string;
  href: string;
}

export interface FaqEntry {
  id: string;
  /** Pergunta como aparece nas sugestões. */
  q: string;
  /** Palavras que indicam esta pergunta (passam pelos mesmos sinônimos da pergunta da pessoa). */
  keys: string[];
  answer: string;
  links: FaqLink[];
}

export interface AskResult {
  entry: FaqEntry | null;
  /** 0 a 1: quanto a pergunta bateu com a resposta escolhida. */
  confidence: number;
  /** Outras perguntas parecidas, para sugerir. */
  related: FaqEntry[];
}

/** Palavras que não ajudam a achar o assunto. */
const STOP = new Set(
  `a o as os um uma uns umas de do da dos das no na nos nas em por para pra pro com sem e ou que qual quais
   como quando onde ele ela eles voce vc vcs eu me meu minha seu sua isso isto esse essa este esta
  joao victor sitta ja tem ter teve sabe domina fez faz fazer criou construiu desenvolveu hoje tempo depois sobre ao aos se nao sim mais muito muita bem tambem so ai la aqui entao porque pq sao
  foi era ser estar esta estao eh e ha the is do does what how`.split(/\s+/),
);

/**
 * Sinônimos → termo comum. A chave é a palavra já sem acento e sem plural.
 * Vários jeitos de perguntar a mesma coisa caem no mesmo termo.
 */
const GROUPS: Record<string, string[]> = {
  trabalho: [
    "trabalha",
    "trabalho",
    "emprego",
    "empregado",
    "atua",
    "atual",
    "atualmente",
    "cargo",
    "funcao",
    "empresa",
    "firma",
    "job",
  ],
  experiencia: [
    "experiencia",
    "senioridade",
    "junior",
    "jr",
    "pleno",
    "senior",
    "nivel",
    "anos",
    "carreira",
    "trajetoria",
    "historia",
  ],
  nuvem: [
    "aws",
    "amazon",
    "nuvem",
    "cloud",
    "ec2",
    "lambda",
    "s3",
    "google",
    "gcp",
    "azure",
    "infra",
    "infraestrutura",
    "devops",
  ],
  ia: [
    "ia",
    "inteligencia",
    "artificial",
    "llm",
    "gpt",
    "chatgpt",
    "claude",
    "gemini",
    "agente",
    "rag",
    "langchain",
    "ai",
    "openai",
    "bedrock",
    "modelo",
  ],
  // Grupos próprios, para "calor" não ser lido como "valor" nem "carga" como "cargo".
  calor: ["calor", "quente", "esquenta"],
  carga: ["carga", "carregamento"],
  parar: ["parar", "parou"],
  preco: [
    "preco",
    "custa",
    "custo",
    "valor",
    "orcamento",
    "quanto",
    "cobra",
    "investimento",
    "caro",
    "barato",
    "pagar",
    "pagamento",
  ],
  contato: [
    "contato",
    "whatsapp",
    "zap",
    "email",
    "falar",
    "conversar",
    "chamar",
    "ligar",
    "telefone",
    "contatar",
    "fale",
    "mensagem",
  ],
  contratar: [
    "contratar",
    "contrato",
    "contratacao",
    "vaga",
    "entrevista",
    "recrutar",
    "recrutador",
    "disponivel",
    "disponibilidade",
    "proposta",
    "freela",
    "freelance",
    "freelancer",
  ],
  curriculo: ["curriculo", "cv", "resume", "pdf", "resumo"],
  formacao: [
    "formacao",
    "faculdade",
    "graduacao",
    "estudou",
    "estuda",
    "estudo",
    "escola",
    "tecnico",
    "curso",
    "diploma",
    "ads",
    "uninter",
    "etec",
    "ifsp",
    "academico",
  ],
  certificado: [
    "certificado",
    "certificacao",
    "certificada",
    "certificado",
    "badge",
    "selo",
    "credly",
    "practitioner",
    "restart",
  ],
  projeto: ["projeto", "portfolio", "github", "repositorio", "repo", "codigo", "case"],
  frontend: [
    "front",
    "frontend",
    "react",
    "tailwind",
    "interface",
    "tela",
    "astro",
    "vite",
    "css",
    "html",
  ],
  backend: [
    "back",
    "backend",
    "node",
    "nodejs",
    "express",
    "api",
    "apis",
    "servidor",
    "webhook",
    "rest",
    "supabase",
  ],
  linguagem: [
    "linguagem",
    "typescript",
    "javascript",
    "js",
    "ts",
    "python",
    "sql",
    "programa",
    "programar",
    "stack",
    "tecnologia",
    "tecnologias",
  ],
  banco: ["banco", "dados", "postgres", "postgresql", "mysql", "dynamodb", "database"],
  docker: ["docker", "container", "conteiner", "kubernetes", "ci", "cd", "pipeline", "deploy"],
  ingles: ["ingles", "idioma", "english", "lingua"],
  local: [
    "onde",
    "cidade",
    "mora",
    "morar",
    "localizacao",
    "regiao",
    "remoto",
    "presencial",
    "hibrido",
    "carlos",
    "sp",
    "mudar",
    "estado",
  ],
  vaso: [
    "vaso",
    "vasos",
    "menino",
    "cimento",
    "empreendedor",
    "empreende",
    "empreendedorismo",
    "negocio",
    "proprio",
    "pai",
  ],
  loja: [
    "loja",
    "ecommerce",
    "commerce",
    "shopify",
    "vender",
    "venda",
    "online",
    "marketplace",
    "mercado",
    "shopee",
    "plataforma",
  ],
  automacao: [
    "automacao",
    "automatizar",
    "automatico",
    "n8n",
    "rpa",
    "chatbot",
    "bot",
    "typebot",
    "manychat",
    "workflow",
    "fluxo",
    "robo",
  ],
  crm: ["crm"],
  entende: ["entende", "entendeai"],
  draiven: ["draiven"],
  nanomed: ["nanomed"],
  recomendacao: [
    "recomendacao",
    "recomenda",
    "referencia",
    "depoimento",
    "linkedin",
    "indicacao",
    "dizem",
    "acham",
    "opiniao",
  ],
  premio: [
    "premio",
    "reconhecimento",
    "nota",
    "1000",
    "destaque",
    "transforme",
    "serasa",
    "ganhou",
  ],
  aviao: [
    "aviao",
    "avionica",
    "avionicos",
    "aeronave",
    "aeronautica",
    "mecatronica",
    "hardware",
    "arduino",
    "esp32",
    "eletronica",
    "clp",
  ],
  soft: [
    "soft",
    "softskill",
    "lideranca",
    "lider",
    "comunicacao",
    "time",
    "equipe",
    "comportamento",
    "pessoa",
    "perfil",
    "personalidade",
    "colaboracao",
  ],
  site: ["site", "portfolio", "pagina", "feito", "fizeram", "construido", "nexus"],
  // Ramos de negócio (cada um é um assunto próprio, com o sistema dele em /negocios).
  academia: ["academia", "ginasio", "crossfit", "studio"],
  oficina: ["oficina", "mecanica", "mecanico", "carro", "funilaria"],
  clinica: ["clinica", "consultorio", "paciente", "dentista"],
  lanchonete: ["lanchonete", "hamburgueria", "restaurante", "delivery", "cardapio"],
  deposito: ["deposito", "bebida", "distribuidora", "adega"],
  petshop: ["pet", "petshop", "veterinaria", "banho", "tosa"],
  logistica: ["logistica", "transportadora", "frete", "coleta"],
  roupa: ["roupa", "moda", "boutique", "vestuario"],
  sistema: [
    "sistema",
    "sob",
    "medida",
    "software",
    "app",
    "aplicativo",
    "personalizado",
    "solucao",
  ],
  prazo: ["prazo", "demora", "dias", "semanas", "entrega", "rapido"],
  suporte: ["suporte", "manutencao", "garantia", "atualizacao"],
  quem: ["quem", "apresenta", "apresentacao", "sobre"],
  salario: ["salario", "pretensao", "remuneracao", "ganha", "clt", "pj", "beneficio"],
  ferramenta: [
    "ferramenta",
    "postman",
    "webhook",
    "testador",
    "laboratorio",
    "dev",
    "pix",
    "boleto",
    "jwt",
    "json",
  ],
  arquitetura: [
    "arquitetura",
    "clean",
    "limpo",
    "camada",
    "camadas",
    "hexagonal",
    "ddd",
    "teste",
    "testes",
    "solid",
    "padrao",
  ],
};

/** Termo comum de cada palavra conhecida. */
const CANON = new Map<string, string>();
for (const [canon, words] of Object.entries(GROUPS)) {
  for (const w of words) if (!CANON.has(stem(w))) CANON.set(stem(w), canon);
}
const VOCAB = [...CANON.keys()];

/** Termos que são nomes próprios do portfólio (empresas e negócios), e não assuntos genéricos. */
const PROPER = new Set([
  "crm",
  "entende",
  "draiven",
  "nanomed",
  "vaso",
  "academia",
  "oficina",
  "clinica",
  "lanchonete",
  "deposito",
  "petshop",
  "logistica",
  "roupa",
]);

/** O termo é um assunto genérico (ex.: "automacao", "loja"), e não um nome próprio? */
export function isGenericTerm(term: string): boolean {
  return Object.hasOwn(GROUPS, term) && !PROPER.has(term);
}

/** Minúsculas, sem acento e só letras e números. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Plural e terminações comuns viram a mesma raiz ("certificações" → "certificacao"). */
export function stem(word: string): string {
  let w = word;
  if (w.length > 5 && w.endsWith("coes")) w = `${w.slice(0, -4)}cao`;
  else if (w.length > 4 && w.endsWith("oes")) w = `${w.slice(0, -3)}ao`;
  else if (w.length > 4 && w.endsWith("ais")) w = `${w.slice(0, -3)}al`;
  else if (w.length > 4 && w.endsWith("eis")) w = `${w.slice(0, -3)}el`;
  else if (w.length > 5 && /[rz]es$/.test(w)) w = w.slice(0, -2);
  else if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) w = w.slice(0, -1);
  return w;
}

/** Distância de edição (quantas letras trocar, tirar ou pôr), com limite para ser rápida. */
export function editDistance(a: string, b: string, max = 2): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const v = Math.min((prev[j] ?? 0) + 1, (cur[j - 1] ?? 0) + 1, (prev[j - 1] ?? 0) + cost);
      cur.push(v);
      if (v < best) best = v;
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length] ?? max + 1;
}

/** Palavra → termo comum (aceita erro de 1 letra em palavras de 5+ letras e 2 em 8+). */
function canonical(word: string): string {
  const w = stem(word);
  const exact = CANON.get(w);
  if (exact) return exact;
  if (w.length < 5) return w;
  const max = w.length >= 8 ? 2 : 1;
  let best: string | undefined;
  let bestD = max + 1;
  for (const v of VOCAB) {
    if (v.length < 4) continue;
    const d = editDistance(w, v, max);
    if (d < bestD) {
      bestD = d;
      best = v;
    }
  }
  return best ? (CANON.get(best) ?? w) : w;
}

/** Os termos que importam numa frase. */
export function terms(text: string): string[] {
  const out = new Set<string>();
  for (const raw of normalize(text).split(" ")) {
    if (!raw || STOP.has(raw)) continue;
    out.add(canonical(raw));
  }
  return [...out];
}

interface Indexed {
  entry: FaqEntry;
  keys: Set<string>;
  words: Set<string>;
}

/** Prepara o banco de perguntas uma vez (termos das palavras-chave e da própria pergunta). */
export function buildIndex(faq: FaqEntry[]): Indexed[] {
  return faq.map((entry) => ({
    entry,
    keys: new Set(entry.keys.flatMap((k) => terms(k))),
    words: new Set(terms(entry.q)),
  }));
}

/** Acha a resposta. Palavra-chave vale 3, palavra da pergunta vale 1; divide pelo tamanho da pergunta. */
export function ask(question: string, index: Indexed[]): AskResult {
  const q = terms(question);
  if (q.length === 0) return { entry: null, confidence: 0, related: [] };
  const scored = index
    .map((it) => {
      let score = 0;
      let hits = 0;
      for (const t of q) {
        if (it.keys.has(t)) {
          score += 3;
          hits++;
        } else if (it.words.has(t)) {
          score += 1;
          hits++;
        }
      }
      // Quanto da pergunta foi entendido, com um bônus pequeno por palavra-chave acertada.
      const confidence = Math.min(1, (hits / q.length) * 0.7 + Math.min(score, 6) / 20);
      return { it, score, confidence };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || b.confidence - a.confidence);
  const top = scored[0];
  if (!top || top.score < 3 || top.confidence < 0.35) {
    return {
      entry: null,
      confidence: top?.confidence ?? 0,
      related: scored.slice(0, 3).map((s) => s.it.entry),
    };
  }
  return {
    entry: top.it.entry,
    confidence: top.confidence,
    related: scored
      .slice(1)
      .filter((s) => s.score >= 3)
      .slice(0, 3)
      .map((s) => s.it.entry),
  };
}
