# Backlog — Beyond Code

Status: `todo` · `doing` · `done` · `blocked` · `cut`
IDs entre parênteses são do plano mestre (`referencia/MASTER_PLAN_V1_1.md`). Não renumerar.

- [x] Corrigir a rolagem da capa de escolha de perfil no celular.

## Plano de refatoração (2026-11-30) — `docs/referencia/plano-refatoracao-2026-11-30.md`
- [x] P0: diagnóstico e inventário conferidos (`docs/DIAGNOSTICO-REFATORACAO.md`).
- [x] P2: cases no padrão de 10 pontos (Entende.ai, Draiven, Nanomed, Menino do Vaso).
- [x] P1: hero com um seletor só e sem contadores.
- [x] P1: home "Tudo" de 18 para 9 seções, com a seção "Daqui em diante" dando os caminhos.
- [x] P1: hero com cara de portfólio (retrato, nome, onde estou hoje, duas ações).
- [x] P2: até 6 destaques em projetos (só os com página e tela real).
- [x] P2: páginas de projeto com problema, decisões e limites, no padrão dos cases.
- [x] ❓ Papel no VIDA+ respondido (2026-11-30): desenvolveu tudo sozinho, como voluntário.
- [x] P1: hero próprio por visão e ordem de cada jornada revista.
- [x] P4: 27 soluções agrupadas em 5 frentes, com benefício e teste.
- [x] P4: medição local (LCP/CLS/axe/fluxos) com relatório datado em docs/auditoria/.
- [ ] Rodar a auditoria a cada rodada e comparar com a de 2026-11-30.
- [ ] ❓ Proprietário: Docker (onde usou), tamanho do time e janela do "20% → 100%", vínculo e modelo de
      trabalho, faixa de preço e suporte, depoimentos de clientes, nomes de quem recomendou.

## Pendências do Nexus e segurança (2026-11-30)
- [x] Proprietário definiu limite de gasto mensal na OpenAI (2026-11-30).
- [ ] Opcional: regra de limite de taxa no painel da Cloudflare (WAF) para `/api/nexus*`.
- [ ] Opcional: segredo próprio `NEXUS_TOKEN_SECRET` (hoje a ficha é assinada com derivação da chave).
- [x] Enviado e testado no ar (2026-11-30).

## Fase 0 — Fundação (R$ 0)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F0-01 (FND-01) | Revalidar versões/licenças de `pesquisa/bibliotecas.md` e registrar ADR-001 (stack) | ADR com alternativas e riscos | done |
| F0-02 (FND-02) | Monorepo pnpm + Astro 7 + Tailwind 4.3 + TS strict (React entra na Fase 3) | `pnpm dev` abre página | done |
| F0-03 | Biome, Vitest 5, Playwright + axe, script `check` | install/check/test/build passam | doing (falta Playwright + axe) |
| F0-04 | git init, `.gitignore`, `.env.example`, README, CHANGELOG | sem segredos versionados | done (GitHub: victorsitta/Portif-lio) |
| F0-05 | Workflow GitHub Actions (CI) | permissões mínimas | done (`.github/workflows/ci.yml`, `contents: read`) |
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
| F2-03 (WEB-02) | `/about`, `/experience` + cases | textos aprovados pelo proprietário | doing (`/sobre` e `/experience/*` prontos; aguardando revisão de textos) |
| F2-04 (WEB-03) | `/products` + detalhes | status real | done (`/products/*`, `/projetos`) |
| F2-05 (WEB-04) | `/credentials`, `/contact`, `/privacy` | pendentes ocultos | done (`/certificacoes`, seção Contato, `/privacidade`) |
| F2-06 (SEO-01) | SEO base, sitemap, OG, JSON-LD | validado | done (falta `PUBLIC_ALLOW_INDEX=true` no painel) |
| F2-07 (UX-12, UX-13) | Jornadas "contratar" e "projeto" | E2E | doing (visões Recrutador/Empresa/Dev prontas; falta E2E) |

## Fase 2B — Camada imersiva (R$ 0), ver `IMERSAO.md`
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F2B-01 | ADR-005 motion/3D (GSAP no-charge, Lenis opcional, R3F) | registrado | todo (usado three.js puro, sem R3F) |
| F2B-02 | `motion-preference.ts` + "reduzir animações" | E2E com motion on/off | doing (funciona e foi verificado no navegador; falta E2E) |
| F2B-03 | Capa "sistema vivo" + Origem grafo → vaso | sem bloquear conteúdo | done (esfera three.js com balões de tecnologia + fallback) |
| F2B-04 | Narrativa: origem, timeline horizontal, diagramas desenhados, fluxo empresas | sem scroll-jacking | done |
| F2B-05 | View Transitions entre páginas | fallback sem suporte | done (CSS `@view-transition`) |
| F2B-06 | Vaso 3D por geometria de torno (`/products/menino-do-vaso`) | fallback | todo |

## Fase 3 — Oficina de ferramentas v1 (R$ 0)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F3-01 | Pacote `tool-core` + registry de manifestos + catálogo `/tools` | manifesto inválido quebra o build | todo |
| F3-02 | Selo "0 requisições" (PerformanceObserver) + CSP `connect-src 'none'` | teste E2E confirma 0 requisições | todo |
| F3-03 | Ctrl+K (cmdk) + estado no fragmento `#` + PWA offline | funciona offline | doing (Ctrl+K feito, sem dependência; falta PWA offline) |
| F3-04 (TOOL-01) | JSON (formatar, validar, árvore, Web Worker para arquivos grandes) | erro com linha/coluna | done (sem árvore/Worker) |
| F3-05 (TOOL-02) | JWT (decodificar, alertas `alg:none`/exp, verificar com WebCrypto) | aviso decodificar ≠ verificar | done (decodificar e alertas) |
| F3-06 (TOOL-04) | Encode/Decode com autodetecção (Base64, URL, HTML, hex) | Unicode correto | done (Base64 e URL) |
| F3-07 (TOOL-03) | UUID v4/v7, ULID; inspeção do timestamp do v7 | fonte criptográfica | done (sem ULID) |
| F3-08 (TOOL-05) | Hash/HMAC (SHA via Web Crypto, MD5/BLAKE3 via hash-wasm) | arquivo via streaming | done (SHA-256) |
| F3-09 | Ferramenta "na bancada" na home | lazy | done (7 ferramentas em abas) |

## Fase 3B — DevKit Brasil (R$ 0)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F3B-01 | PIX BR Code: decodificar (TLV colorido), validar CRC16, gerar + QR | vetores do manual do BCB | done (sem QR) |
| F3B-02 | CPF/CNPJ (incluindo alfanumérico): validar, gerar em lote, semente reproduzível, explicar o DV | regras oficiais da Receita | done (sem lote) |
| F3B-03 | Boleto: linha digitável ↔ código de barras, DV, fator de vencimento | especificação FEBRABAN | done (bancário e arrecadação, novo ciclo do fator 2025) |
| F3B-04 | Chave NF-e (44 dígitos): decodificar e validar | DV módulo 11 | done (exemplo do manual + CNPJ alfanumérico) |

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
| F5-05 (BIZ-01 parcial) | `/solutions` | sem promessa de ROI | done (`/solucoes`, 27 produtos; `/negocios`, 8 sistemas) |

## Próximos pedidos do proprietário (2026-11-28)
| ID | Item | Status |
|---|---|---|
| P-01 | Seções exclusivas por visão (recrutador, empresa, dev); "Tudo" mostra o essencial | done |
| P-02 | Galeria de certificados mais bonita (e páginas de projeto) | done |
| P-03 | Nexus: explicar mais cada passo, conduzir a imersão | done |
| P-04 | Logos da Draiven e Entende.ai (aguardando arquivos e autorização) | done |
| P-05 | Links prontos por seção (ex.: `/#resumo`, `/solucoes?setor=`) num menu "compartilhar" | done (link por visão no hero) |

## Pedidos de 2026-11-29
| ID | Item | Status |
|---|---|---|
| P-06 | Cliente HTTP estilo Postman (`/ferramentas#api`) | done |
| P-07 | Testador de webhook (Worker `apps/edge` + Durable Object, 24 h) | done (testado local com `wrangler dev`) |
| P-08 | Revisão crítica como recrutador, empresa e dev; contexto conectado | doing |
| P-09 | Celular perfeito (varredura de 70 páginas, faixas deslizantes, ver mais, ampliar prints) | done |
| P-10 | Nexus: agente do portfólio (grafo, RAG, GPT independente de modelo, agente local de reserva) | done (falta a chave do proprietário) |

## Fase 6 — Qualidade e lançamento (R$ 0, exige aprovação)
| ID | Tarefa | Aceite | Status |
|---|---|---|---|
| F6-01 (WEB-05) | Auditoria de a11y, Lighthouse, SEO | relatório real | doing (axe em todas as páginas; Lighthouse pendente) |
| F6-02 (SEC-01) | Headers de segurança, política de privacidade | testados | done (`public/_headers`, CSP por página, `/privacidade`) |
| F6-03 | `docs/FINOPS.md` (cotas oficiais Workers Static Assets) | fontes e data | todo |
| F6-04 | Repositório GitHub + conta Cloudflare | **aprovação do proprietário** | done |
| F6-05 | Deploy em `*.workers.dev` | **aprovação do proprietário** | done (https://portif-lio.joaositta28.workers.dev) |
| F6-06 | Rascunhos de lançamento (TabNews, Show HN, LinkedIn) | o proprietário publica | todo |

## Fases 7–13
Detalhar quando a Fase 6 terminar. Resumo em [`PLANO.md`](PLANO.md) §4:
7 série ep. 2–3 + pipeline · 8 ferramentas IA locais · 9 backend gratuito · 10 Studio + Lab · 11 Nexus sem IA · 12 domínio + IA (custo) · 13 expansão.

## Nexus com voz (plano em docs/NEXUS-VOZ.md, 2026-11-30)
- V0: gerar os MP3 do tour nesta maquina e narrar o tour guiado (custo zero por visitante).
- V0: ouvir a resposta do chat pela voz do navegador (AudioContext, nao SpeechSynthesis no iOS).
- V1: /api/nexus/voz/ficha no Worker (chave efemera + cota de minutos) e conversa ao vivo por WebRTC com push-to-talk.
- V2: as ferramentas na sessao de voz (ele fala e navega o site).
- V3: "cole a vaga" em voz, painel do motor com custo ao vivo, ficha tecnica em /nexus.
- Depende da decisao do proprietario sobre o gasto (ver secao 9 do plano).

## Nexus em nome do João (plano em docs/NEXUS-EM-NOME-DO-JOAO.md)
- [x] Dois níveis de resposta, regras de estilo, teste de tique, 4 rodadas, limites (2026-11-30).
- [ ] Entrevista com o proprietário (50 perguntas) → voz.yaml, opinioes.yaml, historias.yaml.
- [x] Cartão de citação do João no chat quando a resposta vem do voz.yaml (2026-11-30).
- [x] Modo consultor para empresas e pedido de cotação pelo WhatsApp (2026-11-30).
- [ ] Testar o caminho com a IA de verdade (cartão + consultor) quando o proprietário autorizar o gasto.
- [ ] Trecho da fonte na tela (não só o link).
- [ ] ler_codigo: lista fechada de arquivos do repositório publicada como JSON no build.
- [ ] "Cole a vaga" com encaixe decidido pela prova encontrada.
- [ ] Ciclo do recado quando ele não sabe; Ctrl+K; copiar a conversa.
- [ ] Bateria de ~40 perguntas rodando nesta máquina.
