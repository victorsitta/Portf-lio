# Bibliotecas verificadas

**Data:** 2026-11-28 · Fonte: registro npm (versão, licença, data), GitHub (estrelas), bundlephobia (tamanho gzip, sem peer deps nem WASM), docs oficiais. Revalidar versões na Fase 0 antes de instalar.

## Escolhidas

| Área | Biblioteca | Versão | Licença | Nota |
|---|---|---|---|---|
| Site | astro | 7.4.x | MIT | Astro 7 (jun/2026): compilador Rust, Vite 8, Content Layer obrigatório. A Cloudflare comprou a Astro em jan/2026; continua MIT |
| Site | @astrojs/react | 7.1.x | MIT | |
| Site | react / react-dom | 19.3.x | MIT | **Fixar < 19.4** por causa do React Three Fiber |
| Estilo | tailwindcss + @tailwindcss/vite | 4.3.x | MIT | configuração em CSS (`@theme`) |
| Fonte | geist | 1.9.x | OFL 1.1 | uso comercial ok |
| Microinteração | motion | 14.x | MIT | só nas ilhas; usar `LazyMotion` |
| Scroll narrativo | gsap + @gsap/react | 3.15.x / 2.1.x | Standard no-charge (Webflow) | grátis, inclusive todos os plugins; **não é OSI**; proíbe editor visual de animação sem código concorrente da Webflow (não é o nosso caso) |
| Scroll suave | lenis | 1.3.x | MIT | **opcional**; altera wheel/touch; só se houver motivo real |
| 3D | three + @react-three/fiber + drei | 0.187 / 9.8 / 10.7 | MIT | three ~181 KB gz: sempre lazy (`client:visible`) |
| Nativo | CSS scroll-driven animations | — | — | Chrome 115, Safari 26, Firefox 159: os três motores |
| Nativo | View Transitions | — | — | mesmo documento nos três motores; entre documentos Chrome/Safari |
| Editor | CodeMirror 6 (@uiw/react-codemirror) | 6.x / 4.25 | MIT | ~100–150 KB gz (estimativa); repositório saiu do GitHub, mas o npm segue ativo |
| JWT | jose | 6.2.x | MIT | `decodeJwt` |
| IDs | crypto.randomUUID + uuid (v7) + ulid | — / 14 / 3 | MIT | |
| Hash | Web Crypto + hash-wasm | — / 4.13 | MIT | importar só MD5/BLAKE3 |
| QR | uqr | 0.1.x | MIT | ~4 KB gz, SVG |
| Cron | cron-parser + cronstrue | 5.10 / 3.51 | MIT | cronstrue tem pt_BR |
| Diff | diff (jsdiff) | 9.0 | BSD-3 | |
| CSV | papaparse | 5.7 | MIT | modo worker |
| JSON→TS | quicktype-core | 26 | Apache-2.0 | ~305 KB gz: só sob demanda, em worker |
| Diagramas | mermaid | 12.4 | MIT | ~159 KB gz, import dinâmico |
| JSON Schema | ajv | 8.20 | MIT | usa `new Function`: ajustar CSP |
| SQL | @sqlite.org/sqlite-wasm (PGlite extra) | 3.54 / 0.6 | Apache-2.0 | PGlite ~3 MB |
| Código | shiki | 4.6 | MIT | no build |
| Cor | culori | 4.0 | MIT | contraste WCAG 2 |
| Paleta Ctrl+K | cmdk | 1.1 | MIT | releases lentas |
| Canvas | @xyflow/react + @dagrejs/dagre | 13.0 / 3.1 | MIT | manter a atribuição (sem Pro) |
| API | hono | 4.13 | MIT | v5 em RC |
| ORM | drizzle-orm | 0.45 | Apache-2.0 | pré-1.0 |
| Antiabuso | Turnstile + @marsidev/react-turnstile | — / 1.6 | grátis / MIT | |
| IA local | @huggingface/transformers | 4.3 | Apache-2.0 | WASM, WebGPU opcional |
| IA local (extra) | Chrome Built-in AI | — | — | Prompt API estável desde o Chrome 148; só desktop; melhoria progressiva |
| Testes | vitest / @playwright/test / @axe-core/playwright | 5.1 / 1.65 / 4.14 | MIT / Apache / MPL (dev) | |
| Lint + formatação | @biomejs/biome | 2.6 | MIT/Apache | `eslint-plugin-astro` só se `.astro` ficar descoberto |
| Orçamento | size-limit, @lhci/cli | 14.3 / 0.16 | MIT / Apache | |

## Evitar

| Biblioteca | Motivo |
|---|---|
| tldraw | licença proprietária; para de renderizar sem license key |
| Spline | marca d'água no plano free |
| Monaco | vários MB no navegador |
| Theatre.js | parado desde 2024, 1.0 nunca saiu |
| diff-match-patch, ulidx, dagre (antigo), apcach | parados |
| APCA (`apca-w3`) | licença restrita |

## Cloudflare: plano gratuito (fontes oficiais)

| Serviço | Limite gratuito |
|---|---|
| Workers | 100 mil req/dia, 10 ms de CPU por invocação |
| D1 | 5 mi linhas lidas/dia, 100 mil escritas/dia, 5 GB |
| Queues | 10 mil operações/dia, retenção de 24 h |
| Durable Objects (SQLite) | 100 mil req/dia |
| Turnstile | 20 widgets, ilimitado |
| Hospedagem | a Cloudflare recomenda **Workers Static Assets** em vez de Pages para projetos novos |

Fontes: [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) · [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) · [Queues pricing](https://developers.cloudflare.com/queues/platform/pricing/) · [Pages → Workers](https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/) · [GSAP license](https://gsap.com/standard-license) · [Astro 7](https://astro.build/blog/astro-7/) · [tldraw license key](https://tldraw.dev/sdk-features/license-key)

Esses números precisam ser reconfirmados em `docs/FINOPS.md` antes de qualquer deploy.
