# Diagnóstico da refatoração (P0) — 2026-11-30

Plano do proprietário: `docs/referencia/plano-refatoracao-2026-11-30.md`.
Este arquivo é a etapa P0 do plano: conferir o inventário, dizer o que é fato e o que é hipótese,
e apontar onde o plano novo **desfaz pedidos anteriores do proprietário** (que estão em `PEDIDOS.md`).

## 1. Stack real (não impor framework novo)

| Camada | O que é |
|---|---|
| Site | Astro 5 (ilhas), TypeScript, Tailwind v4, GSAP/three para o 3D e o scroll |
| Conteúdo | YAML em `apps/web/src/content/*.yaml` + Markdown em `content/guia` e `content/blog` |
| Backend | Worker na Cloudflare (`apps/edge`), Durable Objects (webhook bin, limites do Nexus) |
| Hospedagem | Cloudflare Workers com arquivos estáticos, `wrangler.jsonc`, nome do Worker `portif-lio` |
| Qualidade | Biome + `astro check`, Vitest, axe-core, GitHub Actions |

O site de referência citado no plano (`portif-lio.joaositta28.workers.dev`) **é este projeto**, não
um site de terceiros. O endereço pouco intuitivo vem do nome do Worker.

## 2. Inventário conferido (fatos, não hipóteses)

| Item | Plano dizia | Conferido no repositório |
|---|---|---|
| Rotas | — | 25 arquivos de página → ~67 páginas no build |
| Seções da home | "metade do conteúdo" | **23 componentes** em `pages/index.astro` |
| Modos de visualização | 4 | **4** (Tudo / Recrutador / Empresa / Dev), por `data-lens` + `order` no CSS |
| Tecnologias | 114 | 14 grupos em `skills.yaml`, **43 itens de lista**; o número 114 vinha de outra contagem (hoje o rótulo já diz "tecnologias e conceitos") |
| Projetos públicos | 19 | **19** em `repos.yaml` |
| Soluções comerciais | 27 | **27** em `solutions.yaml` (já agrupadas por 6 problemas do cliente) |
| Kits por ramo | — | **8** em `kits.yaml` (`/negocios`) |
| Ferramentas e simuladores | 22 e 9 | o Kit do dev anuncia 22 ferramentas e **9** simuladores |
| Recomendações | 16 | **16** em `recommendations.yaml` (já numa faixa compacta de ~550 px) |
| Trajetória | 7 fases | **7** em `timeline.yaml` |
| Credenciais | "13 badges vs 34 credenciais" | `education.yaml`: 4 certificações + 10 badges = **14 conquistadas**, 21 cursos, 2 técnicos, 1 graduação, + 15 itens de carreira (não contados). Já existe contagem única em `lib/credentials.ts` |

Ou seja: **os números do plano conferem** (projetos, soluções, recomendações, trajetória, visões).
O "114 tecnologias" e a divergência de credenciais já foram corrigidos na rodada de 2026-11-29.

## 3. O que o plano pede e já está feito

- Contagem de credenciais unificada (`lib/credentials.ts`), sem rótulos enganosos.
- Catálogo agrupado por problema do cliente (6 grupos) e selos honestos
  ("já fiz algo assim", "feito sob medida", "construindo agora").
- Números das páginas de produto marcados como "Metas ilustrativas".
- Recomendações compactadas; "onde usei cada tecnologia" compactado.
- Currículo em PDF de 1 página, sem telefone, e-mail ou endereço.
- Segurança: CSP e cabeçalhos, chave do Nexus só no Worker, limites por pessoa e teto geral,
  ficha de acesso assinada, sem source maps nem segredos no build, página `/privacidade`.
- Acessibilidade: axe-core (WCAG 2.2 AA) nas ~66 páginas, contrastes corrigidos.
- Varredura de celular a 375/768 px.
- CI no GitHub Actions (lint, tipos, testes, build).
- Boa parte da revisão crítica de 2026-11-29 (`REVISAO-CRITICA.md`) é o mesmo diagnóstico do plano novo.

## 4. Conflitos com pedidos anteriores do proprietário

Estes itens do plano **desfazem** coisas que o proprietário pediu explicitamente. Nada será mexido
sem a decisão dele.

| Plano novo | Pedido anterior (em `PEDIDOS.md`) |
|---|---|
| Três jornadas, sem "Tudo" como padrão | 4 visões com menu próprio, link por visão e seções exclusivas |
| Tirar contadores do topo | números reais no topo, derivados do conteúdo |
| Visual editorial e minimalista, menos animação | "visual imersivo, bonito e criativo (scroll, 3D)" |
| Mover a história do vaso para Sobre | "Do vaso ao algoritmo" em todo lugar, inclusive na capa e na formação |
| Home com metade do conteúdo | cada parte "completa, com simulações e desenhos diferentes" |
| Laboratório e ferramentas fora da home | Kit do dev primeiro na visão Dev |
| Até 6 projetos em destaque | vitrine ampla + mural de 30 telas |
| Nexus discreto | Nexus como guia completo (18 passos) e assistente comercial |
| 5 categorias de solução | 27 soluções, cada uma com ilustração própria, + 8 kits por ramo |
| Domínio profissional próprio | nada que custe dinheiro sem aprovação (regra 5) |

## 5. Dados que ainda dependem do proprietário

Já abertos em `REVISAO-CRITICA.md` e confirmados pelo plano:
Docker (onde foi usado), tamanho do time e prazo do "20% → 100%" na Entende.ai, modelo de trabalho,
faixa de preço e forma de cobrança, suporte depois da entrega, depoimentos de clientes,
nomes de quem recomendou, quais cursos fracos esconder da contagem.

## 6. Baseline

Medido nesta sessão (2026-11-30): `pnpm check` 0 erros / 0 avisos / 1 dica (150 arquivos) e
`pnpm test` 169 testes do site + 34 do Worker, todos passando. Comandos: `pnpm check`, `pnpm test`.
Não há baseline de Lighthouse nem de Playwright — o plano pede; ainda não existe.
