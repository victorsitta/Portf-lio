/**
 * Índice da busca rápida (Ctrl+K), gerado no build. Só é baixado quando alguém abre a busca.
 * Respeita rascunhos: o que não aparece no site também não aparece aqui.
 */

import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { visibleCollection } from "../lib/content";
import { type SiteItem, sitePages } from "../lib/site-map";

export type SearchItem = SiteItem;

export const GET: APIRoute = async () => {
  const [solutions, kits, blog, experiences, repos, showcases, guia] = await Promise.all([
    visibleCollection("solutions"),
    visibleCollection("kits"),
    visibleCollection("blog"),
    visibleCollection("experiences"),
    visibleCollection("repos"),
    getCollection("showcases"),
    visibleCollection("guia"),
  ]);
  const items: SearchItem[] = [
    ...sitePages,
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
    ...guia.map((x) => ({ g: "Guia", t: x.data.title, d: x.data.summary, h: `/guia/${x.id}` })),
  ];
  return new Response(JSON.stringify(items), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};
