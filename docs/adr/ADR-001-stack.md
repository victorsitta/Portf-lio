# ADR-001 — Stack inicial

**Data:** 2026-11-28 · **Status:** aceita

## Contexto
Portfólio com narrativa imersiva, ferramentas no navegador e, depois, API e motor de workflows. Uma pessoa desenvolvendo, orçamento de R$ 0 a 100/mês, SEO importante (recrutadores e empresas chegam por links e busca).

## Decisão
| Camada | Escolha | Versão (npm, 2026-11-28) |
|---|---|---|
| Site | Astro (SSG) | 7.4.13 |
| Estilo | Tailwind CSS + @tailwindcss/vite | 4.3.5 |
| Fontes | Geist / Geist Mono (@fontsource-variable, OFL 1.1) | 5.3.0 |
| Motion | GSAP (ScrollTrigger, SplitText, MotionPath) | 3.15.1 (licença "Standard no-charge", não OSI) |
| Scroll suave | Lenis | 1.3.29 (MIT) |
| Tipos | TypeScript | 6.0.3 (o 7.x ainda não é aceito pelo @astrojs/check 0.9.12) |
| Testes | Vitest | 5.1.2 |
| Lint/format | Biome | 2.6.9 |
| Runtime | Node | ≥ 22.23.4 (exigido pelo Astro 7.4; máquina atualizada para 22.23.5) |
| Pacotes | pnpm | 11.22.0 |

React entra quando a primeira ilha interativa precisar (Fase 3). Até lá, o JS da home é TypeScript puro, que basta para as interações atuais.

## Alternativas consideradas
- **Só React + Vite:** perderia HTML pré-renderizado e SEO sem trabalho extra.
- **Next.js:** mais pesado e acoplado a um runtime de servidor; não precisamos de SSR agora.
- **ESLint + Prettier:** duas ferramentas e mais dependências. O Biome cobre TS, CSS e JSON. **Limitação:** em `.astro` ele não enxerga variáveis usadas no template, então `noUnusedVariables` e `noUnusedImports` ficam desligadas nesses arquivos; o `astro check` cobre os tipos.
- **Framer Motion / Motion para scroll narrativo:** bom para microinterações, mas o GSAP ScrollTrigger resolve pin e scrub com mais controle.

## Riscos
- A licença do GSAP pode ser revista pela Webflow. As versões já publicadas continuam com os termos originais.
- A Cloudflare comprou o Astro (jan/2026). O projeto continua MIT e com vários alvos de deploy.
- O TypeScript 7 ainda não é compatível com o `astro check`. Revisar quando o @astrojs/check aceitar.
