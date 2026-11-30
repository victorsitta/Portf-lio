---
order: 1
title: "Como este site foi feito (e por que o backend mora junto)"
summary: Astro gerando páginas estáticas, um Worker da Cloudflare na borda para as poucas rotas que precisam de servidor, tudo num monorepo. Uma escolha de arquitetura, não um atalho.
audience: [d, r]
tags: [arquitetura, astro, cloudflare, edge]
refs:
  - { label: "Astro: documentação", url: "https://docs.astro.build/" }
  - { label: "Cloudflare Workers: arquivos estáticos", url: "https://developers.cloudflare.com/workers/static-assets/" }
  - { label: "Cloudflare Durable Objects", url: "https://developers.cloudflare.com/durable-objects/" }
status: draft
---

Este site foi construído do zero por mim, em **TypeScript**, num **monorepo** com duas partes:

- `apps/web`: o site, em **Astro** com Tailwind. No build, todo o conteúdo (YAML e Markdown validados com Zod) vira HTML estático.
- `apps/edge`: um **Worker da Cloudflare** que entrega esses arquivos e, só nas rotas `/api/*`, roda código: o testador de webhook e o Nexus.

## "Mas o backend está junto do front?"

Está no mesmo **deploy**, não no mesmo **código**. A separação existe e é explícita: pastas diferentes, testes separados e um contrato pequeno entre as partes (as rotas `/api`). O que muda é onde roda.

Para um portfólio, um servidor separado seria custo e latência sem ganho:

- **Páginas estáticas** saem direto do CDN, rápidas e de graça.
- **O Worker roda na borda**, perto de quem acessa, e só acorda nas rotas de API.
- **Estado só onde precisa:** cada caixa de webhook é um Durable Object com SQLite que se apaga em 24 horas. Não existe banco de usuários, login ou dado pessoal guardado.

## O que este site não é

Não é um SaaS nem um sistema de cliente em produção. É uma vitrine com ferramentas reais. Se ele crescesse (contas, pagamentos, muitos usuários), o caminho seria separar a API num serviço próprio, com banco gerenciado e filas, mantendo o mesmo contrato das rotas.

## Qualidade

Biome, `astro check` e Vitest a cada mudança, CSP por página, cabeçalhos de segurança e nenhuma chave no navegador.
