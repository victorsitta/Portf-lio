/**
 * Índice da busca rápida (Ctrl+K), gerado no build. Só é baixado quando alguém abre a busca.
 * Respeita rascunhos: o que não aparece no site também não aparece aqui.
 */

import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { visibleCollection } from "../lib/content";

export type SearchItem = { t: string; d: string; h: string; g: string };

const pages: SearchItem[] = [
  { g: "Páginas", t: "Início", d: "Do vaso ao algoritmo", h: "/" },
  { g: "Páginas", t: "Sobre", d: "Quem sou, trajetória e reconhecimentos", h: "/sobre" },
  { g: "Páginas", t: "Projetos", d: "Telas explicadas, código e negócio", h: "/projetos" },
  {
    g: "Páginas",
    t: "Formação e certificações",
    d: "AWS, Google Cloud, cursos e badges",
    h: "/certificacoes",
  },
  {
    g: "Páginas",
    t: "Catálogo para empresas",
    d: "Soluções pelo seu problema e por setor",
    h: "/solucoes",
  },
  { g: "Páginas", t: "Abrir um negócio", d: "O sistema do seu ramo, funcionando", h: "/negocios" },
  { g: "Páginas", t: "Blog", d: "Diário e artigos de IA", h: "/blog" },
  { g: "Páginas", t: "Área do desenvolvedor", d: "Ferramentas no navegador", h: "/ferramentas" },
  { g: "Páginas", t: "Currículo em PDF", d: "Resumo para imprimir ou baixar", h: "/resumo" },
  { g: "Páginas", t: "Privacidade", d: "O que este site guarda", h: "/privacidade" },
  { g: "Seções", t: "Trajetória", d: "Do vaso ao algoritmo, em 7 peças", h: "/#trajetoria" },
  { g: "Seções", t: "Experiência", d: "Onde trabalho e o que entrego", h: "/#engenharia" },
  {
    g: "Seções",
    t: "Onde usei cada tecnologia",
    d: "Trabalho e projetos, por tecnologia",
    h: "/#onde-usei",
  },
  {
    g: "Seções",
    t: "Como eu construo",
    d: "Código limpo, arquitetura e escala",
    h: "/#como-construo",
  },
  { g: "Seções", t: "IA na AWS", d: "Bedrock, agentes e RAG", h: "/#ia-aws" },
  { g: "Seções", t: "Por que me contratar", d: "Para recrutadores", h: "/#recrutador" },
  {
    g: "Seções",
    t: "Recomendações",
    d: "16 no LinkedIn: professores, mentor e colegas",
    h: "/sobre#recs-title",
  },
  { g: "Seções", t: "Soluções para empresas", d: "O que eu construo para você", h: "/#empresas" },
  { g: "Seções", t: "Contato", d: "WhatsApp, e-mail e LinkedIn", h: "/#contato" },
  {
    g: "Ferramentas",
    t: "Cliente HTTP",
    d: "Estilo Postman: método, cabeçalhos, corpo, curl",
    h: "/ferramentas#api",
  },
  {
    g: "Ferramentas",
    t: "Testador de webhook",
    d: "Endereço que recebe e mostra ao vivo",
    h: "/ferramentas#api",
  },
  {
    g: "Ferramentas",
    t: "JSON, JWT, UUID, Base64, SHA-256",
    d: "Bancada de ferramentas",
    h: "/ferramentas#bancada",
  },
  {
    g: "Ferramentas",
    t: "PIX e CNPJ",
    d: "BR Code e CNPJ alfanumérico",
    h: "/ferramentas#bancada",
  },
  {
    g: "Ferramentas",
    t: "Boleto e chave de NF-e",
    d: "Linha digitável, código de barras, 44 posições",
    h: "/ferramentas#mais-ferramentas",
  },
  {
    g: "Ferramentas",
    t: "Regex, diff, CSV, cron, cores",
    d: "Mais ferramentas",
    h: "/ferramentas#mais-ferramentas",
  },
  {
    g: "Laboratório",
    t: "Limitador de requisições",
    d: "Token bucket e janela deslizante",
    h: "/laboratorio#limitador",
  },
  {
    g: "Laboratório",
    t: "Circuit breaker",
    d: "Fechado, aberto e meio-aberto",
    h: "/laboratorio#breaker",
  },
  { g: "Laboratório", t: "Cache LRU", d: "Taxa de acerto ao vivo", h: "/laboratorio#cache" },
  {
    g: "Laboratório",
    t: "Hashing consistente",
    d: "Anel com servidores e chaves",
    h: "/laboratorio#hash",
  },
  { g: "Laboratório", t: "RAG", d: "IA que responde com seus documentos", h: "/laboratorio#rag" },
  {
    g: "Laboratório",
    t: "Idempotência",
    d: "Webhook repetido sem cobrar duas vezes",
    h: "/laboratorio#idempotencia",
  },
  {
    g: "Laboratório",
    t: "System design: encurtador de links",
    d: "Conta de guardanapo e cache",
    h: "/laboratorio#encurtador",
  },
  {
    g: "Ferramentas",
    t: "Laboratório de retries",
    d: "Sistemas que não caem",
    h: "/ferramentas#laboratorio",
  },
];

export const GET: APIRoute = async () => {
  const [solutions, kits, blog, experiences, repos, showcases] = await Promise.all([
    visibleCollection("solutions"),
    visibleCollection("kits"),
    visibleCollection("blog"),
    visibleCollection("experiences"),
    visibleCollection("repos"),
    getCollection("showcases"),
  ]);
  const items: SearchItem[] = [
    ...pages,
    ...experiences.map((e) => ({
      g: "Experiência",
      t: e.data.org,
      d: e.data.role,
      h: `/experience/${e.id}`,
    })),
    ...repos
      .filter((r) => showcases.some((s) => s.id === r.id))
      .map((r) => ({
        g: "Projetos",
        t: r.data.name,
        d: r.data.description ?? "",
        h: `/projetos/${r.id}`,
      })),
    ...solutions.map((s) => ({
      g: "Para empresas",
      t: s.data.name,
      d: s.data.tagline,
      h: `/solucoes/${s.id}`,
    })),
    ...kits.map((k) => ({
      g: "Abrir um negócio",
      t: k.data.name,
      d: k.data.tagline,
      h: `/negocios/${k.id}`,
    })),
    ...blog.map((b) => ({ g: "Blog", t: b.data.title, d: b.data.summary, h: `/blog/${b.id}` })),
  ];
  return new Response(JSON.stringify(items), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};
