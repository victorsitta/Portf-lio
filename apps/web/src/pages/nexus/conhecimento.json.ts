import { existsSync } from "node:fs";
import { resolve } from "node:path";
/**
 * Conhecimento do Nexus, gerado no build com o portfólio inteiro. Só é baixado quando alguém abre o
 * Nexus ou quando o Worker consulta a base para responder.
 * Respeita rascunhos: o que não aparece no site também não entra aqui.
 */

import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { indexTerms } from "../../features/nexus/agent";
import {
  docsFrom,
  duvidaDocs,
  type KnowledgeDoc,
  markdownToText,
  vozDocs,
} from "../../features/nexus/knowledge";
import { visibleCollection } from "../../lib/content";
import { currentVisibility, isVisible } from "../../lib/publication";
import { CV_PDF } from "../../lib/site";
import { sitePages } from "../../lib/site-map";

/** Só alguns campos de cada item (sem dados de demonstração, números ilustrativos nem ids). */
const pick = <T extends Record<string, unknown>>(data: T, keys: (keyof T)[]) =>
  Object.fromEntries(keys.map((k) => [k, data[k]]));

export const GET: APIRoute = async () => {
  const [
    faq,
    experiences,
    repos,
    showcases,
    products,
    solutions,
    kits,
    education,
    skills,
    softskills,
    recognitions,
    recommendations,
    career,
    timeline,
    blog,
    guia,
    voz,
    duvidas,
  ] = await Promise.all([
    visibleCollection("faq"),
    visibleCollection("experiences"),
    visibleCollection("repos"),
    getCollection("showcases"),
    visibleCollection("products"),
    visibleCollection("solutions"),
    visibleCollection("kits"),
    visibleCollection("education"),
    visibleCollection("skills"),
    visibleCollection("softskills"),
    visibleCollection("recognitions"),
    visibleCollection("recommendations"),
    visibleCollection("career"),
    visibleCollection("timeline"),
    visibleCollection("blog"),
    visibleCollection("guia"),
    getCollection("voz"),
    visibleCollection("duvidas"),
  ]);

  const certificateHref = (certificate?: string) =>
    certificate &&
    /^\/certificados\/[\w-]+\.pdf$/.test(certificate) &&
    existsSync(resolve("public", `.${certificate}`))
      ? certificate
      : "/certificacoes";

  const projectPage = (id: string) => showcases.some((s) => s.id === id);

  const docs: KnowledgeDoc[] = [
    {
      id: "pagina:curriculo-pdf",
      kind: "pagina",
      title: "Currículo de João Victor Sitta (PDF)",
      href: CV_PDF,
      text: "Currículo profissional de João Victor Sitta, desenvolvedor full stack com atuação em IA e automações. O PDF é gerado a partir da versão pública em /resumo. As experiências, os projetos, as competências e a formação do currículo também estão indexados em documentos próprios.",
    },
    // As palavras do João: só o que ele liberou (publico: sim), respeitando o rascunho como o resto.
    ...vozDocs(voz.filter((v) => isVisible(v.data.status, currentVisibility))),
    ...docsFrom(
      "pagina",
      sitePages.map((p) => ({ id: p.h, title: p.t, href: p.h, data: { g: p.g, d: p.d } })),
    ),
    ...docsFrom(
      "experiencia",
      experiences.map((e) => ({
        id: e.id,
        title: `${e.data.org} · ${e.data.role}`,
        href: `/experience/${e.id}`,
        data: pick(e.data, [
          "org",
          "role",
          "since",
          "until",
          "about",
          "summary",
          "capabilities",
          "stack",
        ]),
        extra: e.data.current ? "Trabalho atual." : "Experiência anterior.",
      })),
    ),
    ...docsFrom(
      "projeto",
      repos.map((r) => {
        const show = showcases.find((s) => s.id === r.id);
        return {
          id: r.id,
          title: r.data.name,
          href: projectPage(r.id) ? `/projetos/${r.id}` : "/projetos",
          data: {
            ...pick(r.data, ["name", "description", "stack"]),
            ...(show
              ? pick(show.data, [
                  "intro",
                  "role",
                  "highlights",
                  "flow",
                  "forRecruiters",
                  "forBusiness",
                  "shots",
                ])
              : {}),
          },
        };
      }),
    ),
    ...duvidaDocs(
      duvidas.filter((d) => projectPage(d.data.project)),
      new Map(repos.map((r) => [r.id, r.data.name])),
    ),
    ...docsFrom(
      "produto",
      products.map((p) => ({
        id: p.id,
        title: p.data.name,
        href: `/products/${p.id}`,
        data: pick(p.data, ["name", "kind", "since", "stage", "summary", "story"]),
      })),
    ),
    ...docsFrom(
      "solucao",
      solutions.map((s) => ({
        id: s.id,
        title: s.data.name,
        href: `/solucoes/${s.id}`,
        data: pick(s.data, [
          "name",
          "category",
          "sectors",
          "tagline",
          "problem",
          "outcomes",
          "steps",
        ]),
      })),
    ),
    ...docsFrom(
      "negocio",
      kits.map((k) => ({
        id: k.id,
        title: `Sistema para ${k.data.name.toLowerCase()}`,
        href: `/negocios/${k.id}`,
        data: pick(k.data, ["name", "tagline", "sectors", "story", "pains", "modules"]),
      })),
    ),
    ...docsFrom(
      "formacao",
      education.map((e) => ({
        id: e.id,
        title: e.data.title,
        href: certificateHref(e.data.certificate),
        data: pick(e.data, ["kind", "title", "institution", "detail", "date", "state"]),
      })),
    ),
    ...docsFrom(
      "competencia",
      skills.map((s) => ({ id: s.id, title: s.data.group, href: "/#competencias", data: s.data })),
    ),
    ...docsFrom(
      "softskill",
      softskills.map((s) => ({
        id: s.id,
        title: s.data.name,
        href: s.data.href ?? "/#competencias",
        data: s.data,
      })),
    ),
    ...docsFrom(
      "reconhecimento",
      recognitions.map((r) => ({
        id: r.id,
        title: r.data.title,
        href: r.data.post ? `/blog/${r.data.post}` : "/recrutador#recrutador",
        data: pick(r.data, ["title", "by", "detail", "date"]),
      })),
    ),
    ...docsFrom(
      "recomendacao",
      recommendations.map((r) => ({
        id: r.id,
        title: `Recomendação de ${r.data.role}`,
        href: "/sobre",
        data: pick(r.data, ["role", "context", "date", "text"]),
      })),
    ),
    ...docsFrom("trajetoria", [
      ...career.map((c) => ({ id: c.id, title: c.data.label, href: "/#resumo", data: c.data })),
      ...timeline.map((t) => ({
        id: t.id,
        title: t.data.title,
        href: "/recrutador#trajetoria",
        data: t.data,
      })),
    ]),
    ...docsFrom(
      "guia",
      guia.map((g) => ({
        id: g.id,
        title: g.data.title,
        href: `/guia/${g.id}`,
        data: pick(g.data, ["title", "summary", "tags"]),
        extra: markdownToText(g.body ?? ""),
      })),
    ),
    ...docsFrom(
      "blog",
      blog.map((b) => ({
        id: b.id,
        title: b.data.title,
        href: `/blog/${b.id}`,
        data: pick(b.data, ["title", "summary", "tags"]),
        extra: markdownToText(b.body ?? ""),
      })),
    ),
  ];

  const body = {
    faq: faq.map((f) => ({
      id: f.id,
      q: f.data.q,
      keys: f.data.keys,
      answer: f.data.answer,
      links: f.data.links,
    })),
    // O índice vai pronto: quem responde (navegador ou servidor) só processa a pergunta.
    docs: docs.map((d) => ({ ...d, k: indexTerms(d).join(" ") })),
  };
  return new Response(JSON.stringify(body), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};
