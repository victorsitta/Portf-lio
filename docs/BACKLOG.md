# Backlog — Beyond Code

Status: `todo` · `doing` · `done` · `blocked` · `cut`
IDs entre parênteses são do plano mestre (`referencia/MASTER_PLAN_V1_1.md`). Não renumerar.

## Fase 0 — Fundação (R$ 0)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F0-01 (FND-01) | Revalidar versões/licenças de `pesquisa/bibliotecas.md` e registrar ADR-001 (stack) | ADR com alternativas e riscos | done |
| F0-02 (FND-02) | Monorepo pnpm + Astro 7 + Tailwind 4.3 + TS strict (React entra na Fase 3) | `pnpm dev` abre página | done |
| F0-03 | Biome, Vitest 5, Playwright + axe, script `check` | install/check/test/build passam | doing (falta Playwright + axe) |
| F0-04 | git init, `.gitignore`, `.env.example`, README, CHANGELOG | sem segredos versionados | done (sem commits ainda) |
| F0-05 | Workflow GitHub Actions (CI) | permissões mínimas | todo |
| F0-06 | ADR-002 (conceito + 3 pilares), ADR-003 (conteúdo em Git) | registrados | todo |
| F0-07 | ADR-004 arquitetura + pacote `kernel` (Result, AppError, Clock, Random, Money) | testes do kernel passam | todo |
| F0-08 | Verificação de fronteiras entre camadas no `pnpm check` | import proibido quebra o check | todo |
| F0-09 | Configs compartilhadas em `tooling/` | todos os pacotes herdam | todo |
| F0-10 | Helper de suíte de contrato para portas | exemplo com `Clock` | todo |
| F0-11 | size-limit configurado (orçamento por página) | falha se exceder | todo |

## Fase 1 — Design system "Oficina" (R$ 0)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F1-01 (UX-01) | Tokens (cor, tipo, espaço, raio, sombra, motion) | contraste AA verificado | doing (tokens em `global.css`; falta medir contraste) |
| F1-02 | Componentes base + estados | navegáveis por teclado | todo |
| F1-03 | Painel frente/verso ("Ver por dentro") | acessível, reduced-motion | todo |
| F1-04 | Página `/_design` não indexada | todos os componentes visíveis | todo |
| F1-05 | Aprovação visual do proprietário | aprovado | todo |

## Fase 2 — Portfólio essencial (R$ 0)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F2-01 (CNT-01) | Coleções de conteúdo + Zod + status draft/published | rascunho nunca renderiza (teste) | done (timeline, experiences, credentials; teste unitário) |
| F2-02 (WEB-01, UX-11) | Home (estrutura e conteúdo) + 3 portas | funciona sem JS | doing (pronta, aguardando revisão de textos) |
| F2-03 (WEB-02) | `/about`, `/experience` + cases | textos aprovados pelo proprietário | todo |
| F2-04 (WEB-03) | `/products` + detalhes | status real | todo |
| F2-05 (WEB-04) | `/credentials`, `/contact`, `/privacy` | pendentes ocultos | todo |
| F2-06 (SEO-01) | SEO base, sitemap, OG, JSON-LD | validado | todo |
| F2-07 (UX-12, UX-13) | Jornadas "contratar" e "projeto" | E2E | todo |

## Fase 2B — Camada imersiva (R$ 0), ver `IMERSAO.md`
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F2B-01 | ADR-005 motion/3D (GSAP no-charge, Lenis opcional, R3F) | registrado | todo |
| F2B-02 | `motion-preference.ts` + "reduzir animações" | E2E com motion on/off | doing (funciona e foi verificado no navegador; falta E2E) |
| F2B-03 | Capa "sistema vivo" + Origem grafo → vaso | sem bloquear conteúdo | done (SVG + GSAP scrub; sem WebGL) |
| F2B-04 | Narrativa: origem, timeline horizontal, diagramas desenhados, fluxo empresas | sem scroll-jacking | done |
| F2B-05 | View Transitions entre páginas | fallback sem suporte | todo |
| F2B-06 | Vaso 3D por geometria de torno (`/products/menino-do-vaso`) | fallback | todo |

## Fase 3 — Oficina de ferramentas v1 (R$ 0)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F3-01 | Pacote `tool-core` + registry de manifestos + catálogo `/tools` | manifesto inválido quebra o build | todo |
| F3-02 | Selo "0 requisições" (PerformanceObserver) + CSP `connect-src 'none'` | teste E2E confirma 0 requisições | todo |
| F3-03 | Ctrl+K (cmdk) + estado no fragmento `#` + PWA offline | funciona offline | todo |
| F3-04 (TOOL-01) | JSON (formatar, validar, árvore, Web Worker para arquivos grandes) | erro com linha/coluna | todo |
| F3-05 (TOOL-02) | JWT (decodificar, alertas `alg:none`/exp, verificar com WebCrypto) | aviso decodificar ≠ verificar | todo |
| F3-06 (TOOL-04) | Encode/Decode com autodetecção (Base64, URL, HTML, hex) | Unicode correto | todo |
| F3-07 (TOOL-03) | UUID v4/v7, ULID; inspeção do timestamp do v7 | fonte criptográfica | todo |
| F3-08 (TOOL-05) | Hash/HMAC (SHA via Web Crypto, MD5/BLAKE3 via hash-wasm) | arquivo via streaming | todo |
| F3-09 | Ferramenta "na bancada" na home | lazy | doing (validador de JSON + selo de rede, como prévia) |

## Fase 3B — DevKit Brasil (R$ 0)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F3B-01 | PIX BR Code: decodificar (TLV colorido), validar CRC16, gerar + QR | vetores do manual do BCB | todo |
| F3B-02 | CPF/CNPJ (incluindo alfanumérico): validar, gerar em lote, semente reproduzível, explicar o DV | regras oficiais da Receita | todo |
| F3B-03 | Boleto: linha digitável ↔ código de barras, DV, fator de vencimento | especificação FEBRABAN | todo |
| F3B-04 | Chave NF-e (44 dígitos): decodificar e validar | DV módulo 11 | todo |

## Fase 4 — Ver por dentro + Bastidores (R$ 0)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F4-01 | Script `build-facts` (testes, bundle, git) | JSON gerado no build | todo |
| F4-02 | Verso em todas as ferramentas | sem dados → "sem dados" | todo |
| F4-03 (DOC-01) | `/platform` (arquitetura em vista explodida) + `/changelog` | números reais | todo |

## Fase 5 — Motor + carro-chefe (R$ 0)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F5-01 (EXE-01) | `flow-engine`: DAG, estados, retries com backoff/jitter, idempotência, falhas injetáveis | testes de falha/duplicidade | todo |
| F5-02 | "Sistemas que não caem" ep. 1: Retries, backoff e jitter | simulação real, "quebre você mesmo", reduced-motion | todo |
| F5-03 | Mini-simulação do ep. 1 na home | lazy, sem travar scroll | done (`retry-sim.ts` testado; migrar para `flow-engine` na Fase 5) |
| F5-04 (EXE-02) | Demo pequeno comércio fictício (formulário → fila → WhatsApp simulado) | rótulo de simulação | todo |
| F5-05 (BIZ-01 parcial) | `/solutions` | sem promessa de ROI | todo |

## Próximos pedidos do proprietário (2026-11-28)
| ID | Item | Status |
|---|---|---|
| P-01 | Seções exclusivas por visão (recrutador, empresa, dev); "Tudo" mostra o essencial | todo |
| P-02 | Galeria de certificados mais bonita (e páginas de projeto) | todo |
| P-03 | Nexus: explicar mais cada passo, conduzir a imersão | todo |
| P-04 | Logos da Draiven e Entende.ai (aguardando arquivos e autorização) | bloqueado |
| P-05 | Links prontos por seção (ex.: `/#resumo`, `/solucoes?setor=`) num menu "compartilhar" | todo |

## Fase 6 — Qualidade e lançamento (R$ 0, exige aprovação)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F6-01 (WEB-05) | Auditoria de a11y, Lighthouse, SEO | relatório real | todo |
| F6-02 (SEC-01) | Headers de segurança, política de privacidade | testados | todo |
| F6-03 | `docs/FINOPS.md` (cotas oficiais Workers Static Assets) | fontes e data | todo |
| F6-04 | Repositório GitHub + conta Cloudflare | **aprovação do proprietário** | todo |
| F6-05 | Deploy em `*.workers.dev` | **aprovação do proprietário** | todo |
| F6-06 | Rascunhos de lançamento (TabNews, Show HN, LinkedIn) | o proprietário publica | todo |

## Fases 7–13
Detalhar quando a Fase 6 terminar. Resumo em [`PLANO.md`](PLANO.md) §4:
7 série ep. 2–3 + pipeline · 8 ferramentas IA locais · 9 backend gratuito · 10 Studio + Lab · 11 Nexus sem IA · 12 domínio + IA (custo) · 13 expansão.
