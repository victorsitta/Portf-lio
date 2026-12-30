/**
 * Mapa do site para o Google, gerado no build com todas as páginas visíveis.
 * Precisa de SITE_URL (endereço público) para os links absolutos.
 */

import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { visibleCollection } from "../lib/content";

export const GET: APIRoute = async ({ site }) => {
  const statics = [
    "/",
    "/recrutador/",
    "/empresa/",
    "/dev/",
    "/projetos/",
    "/solucoes/",
    "/negocios/",
    "/ferramentas/",
    "/certificacoes/",
    "/blog/",
    "/sobre/",
    "/resumo/",
  ];
  const [solutions, kits, experiences, posts, products, showcases] = await Promise.all([
    visibleCollection("solutions"),
    visibleCollection("kits"),
    visibleCollection("experiences"),
    visibleCollection("blog"),
    visibleCollection("products"),
    getCollection("showcases"),
  ]);
  const paths = [
    ...statics,
    ...solutions.map((s) => `/solucoes/${s.id}/`),
    ...kits.map((k) => `/negocios/${k.id}/`),
    ...experiences.map((e) => `/experience/${e.id}/`),
    ...posts.map((p) => `/blog/${p.id}/`),
    ...products.map((p) => `/products/${p.id}/`),
    ...showcases.map((s) => `/projetos/${s.id}/`),
  ];
  const base = site ?? new URL("https://example.invalid");
  const urls = paths.map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
