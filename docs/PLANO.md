# Beyond Code — Plano de Execução

**Versão do plano:** 2.0 — 2026-11-28 (incorpora as pesquisas de mercado, viralização e bibliotecas)
**Base:** [`referencia/MASTER_PLAN_V1_1.md`](referencia/MASTER_PLAN_V1_1.md) (contrato original de produto)
**Documentos ligados:** [`ARQUITETURA.md`](ARQUITETURA.md) · [`IMERSAO.md`](IMERSAO.md) · [`PESQUISA.md`](PESQUISA.md) · [`BACKLOG.md`](BACKLOG.md) · [`STATUS.md`](STATUS.md)
**Estado atual:** nada implementado.

> Regra de ouro: tudo que custa dinheiro fica por último. As fases 0 a 11 custam **R$ 0**.
> Nada vai ao ar, nenhum serviço pago é ativado e nada é publicado sem a sua aprovação.

---

## 1. O conceito

**O site é a prova.** Em vez de dizer o que João sabe fazer, o site deixa cada visitante *usar* o que ele construiu, e mostra por dentro como foi feito.

| Quem chega | O que faz | O que conclui |
|---|---|---|
| Desenvolvedor | Usa uma ferramenta, sem cadastro, com 0 requisições de rede provadas | "É útil, rápido e confiável" |
| Recrutador / CTO | Lê um episódio de "Sistemas que não caem" e abre o **Ver por dentro** | "Ele entende backend de verdade e constrói com qualidade" |
| Empresa | Vê uma automação rodando passo a passo | "Ele resolve o meu problema" |

**Narrativa: da forma ao sistema.** Tudo começou com uma forma de cimento (Menino do Vaso, 2018, cronologia a validar). A forma vira oficina, e a oficina vira sistema.

### Três pilares, um motor

```text
                ┌──────────── flow-engine: um executor de workflows ────────────┐
                │                                                                │
   SISTEMAS QUE NÃO CAEM              PARA EMPRESAS                   STUDIO (depois)
   série interativa: retries,         automação passo a passo:        canvas para montar
   idempotência, filas…               formulário → fila → WhatsApp    e rodar fluxos
   → carro-chefe, viralização         simulado → conversão            → devs
```

Mais a **Oficina de ferramentas** (utilidade diária e SEO) e o **DevKit Brasil** (PIX, CNPJ alfanumérico, boleto, NF-e), que é a lacuna local.

Por quê: [`PESQUISA.md`](PESQUISA.md). Explicadores interativos são o formato que mais viraliza; utilitários sozinhos não viralizam, mas trazem uso e busca.

---

## 2. Como vai ficar

### 2.1 Identidade visual

- Grafite (`#0B0C11`, `#14151B`), branco suave (`#F5F5F7`), cinza (`#A1A1AA`), acento violeta (`#8B5CF6`).
- Textura de concreto sutil nas seções narrativas; nunca nas ferramentas.
- Geist Sans (texto e títulos editoriais grandes) + Geist Mono (código, dados, números).
- Sem excesso de cards, glow, neon ou "estética de IA".
- **Duas velocidades:** narrativa imersiva com scroll e 3D ([`IMERSAO.md`](IMERSAO.md)); ferramentas rápidas e silenciosas.
- WCAG 2.2 AA, teclado, `prefers-reduced-motion`, funciona sem JS nas páginas de conteúdo.

### 2.2 Home

```text
┌──────────────────────────────────────────────────────────────────────┐
│ JVS      Trajetória  Trabalho  Ferramentas  Laboratório  Contato  ⌘K │
├──────────────────────────────────────────────────────────────────────┤
│  [sistema vivo: grafo onde mensagens percorrem o fluxo; interativo]  │
│                                                                      │
│   Construo soluções na interseção                                    │
│   entre tecnologia, negócios e impacto.                              │
│   João Victor Sitta · desenvolvedor de software · São Carlos, SP     │
│                                                                      │
│   [ Quero contratar ]  [ Tenho um projeto ]  [ Preciso de ferramenta ]│
├──────────────────────────────────────────────────────────────────────┤
│ 01 ORIGEM  o grafo da capa se reorganiza e revela um vaso de concreto│
│            "Tudo começou com uma forma."  (texto linha a linha)      │
├──────────────────────────────────────────────────────────────────────┤
│ 02 DO MOLDE AO SISTEMA   timeline horizontal com scroll, 2018 → hoje │
├──────────────────────────────────────────────────────────────────────┤
│ 03 ENGENHARIA    Entende.ai · Draiven: diagramas que se desenham     │
├──────────────────────────────────────────────────────────────────────┤
│ 04 NA BANCADA    ferramenta funcionando aqui   ● 0 requisições de rede│
│   { "cole": "aqui" }  →  ✓ válido            [ Ver por dentro ↻ ]   │
├──────────────────────────────────────────────────────────────────────┤
│ 05 SISTEMAS QUE NÃO CAEM   mini-simulação: 100 clientes refazem a    │
│    requisição ao mesmo tempo. [ligar jitter] → o servidor sobrevive  │
│    → "Ler o episódio 1: Retries"                                     │
├──────────────────────────────────────────────────────────────────────┤
│ 06 PARA EMPRESAS  a mensagem percorre a automação conforme o scroll  │
│    Formulário ●──● Validação ──● Fila ──○ WhatsApp (simulado)        │
├──────────────────────────────────────────────────────────────────────┤
│ 07 CREDENCIAIS + ESTE SITE EM NÚMEROS (reais, do build)              │
├──────────────────────────────────────────────────────────────────────┤
│ 08 CONTATO                                                           │
└──────────────────────────────────────────────────────────────────────┘
```

### 2.3 Página de ferramenta, frente e verso

```text
FRENTE (o dev usa)                       VERSO "Ver por dentro" (o CTO avalia)
┌────────────────────────────────┐       ┌──────────────────────────────────┐
│ PIX BR Code          ● 0 req.  │       │ Como foi feito                   │
│ Decodifica no seu navegador.   │       │ Roda: 100% no navegador (CSP)    │
│ [ 00020126580014br.gov.bcb… ]  │  ↻    │ Testes: N passando (do build)    │
│ 00 Payload Format     01       │       │ JS desta página: X KB            │
│ 26 Merchant Account   …        │       │ Decisão: cálculo do CRC → ADR    │
│ 63 CRC16              ✓ A1B2   │       │ Código: packages/tool-core/pix   │
│ [Copiar] [Gerar QR] [Exemplo]  │       │ Última alteração: data do git    │
└────────────────────────────────┘       └──────────────────────────────────┘
```

O selo "0 req." conta requisições de verdade (PerformanceObserver), e a CSP da página bloqueia rede. O verso só mostra números gerados no build; se faltar algum, aparece "sem dados".

### 2.4 Mapa do site

| Rota | Conteúdo |
|---|---|
| `/` | home narrativa + 3 portas |
| `/about` | história completa (ensaio interativo) |
| `/experience`, `/experience/:slug` | cases profissionais revisados por você |
| `/products`, `/products/:slug` | Menino do Vaso (vaso 3D), plataforma de lojas, ONG Fênix |
| `/solutions` | problemas que resolvo + demo de automação |
| `/labs/sistemas-que-nao-caem/:episodio` | série interativa (carro-chefe) |
| `/tools`, `/tools/:slug` | oficina de ferramentas + DevKit Brasil |
| `/credentials` | certificações com status real |
| `/platform` | bastidores: arquitetura em vista explodida, ADRs, números |
| `/changelog`, `/contact`, `/privacy` | |
| `/studio` | fase 10 |

---

## 3. Arquitetura e stack

- **Arquitetura:** monólito modular com portas e adaptadores. Conectar uma IA, API ou banco não toca na regra de negócio; ferramentas são plug-ins. Detalhes em **[`ARQUITETURA.md`](ARQUITETURA.md)**.
- **Imersão:** níveis de animação, onde cada efeito entra e orçamento de performance. Detalhes em **[`IMERSAO.md`](IMERSAO.md)**.

| Camada | Escolha (verificada em 2026-11-28, ver [`pesquisa/bibliotecas.md`](pesquisa/bibliotecas.md)) |
|---|---|
| Linguagem | TypeScript strict |
| Site | **Astro 7** (SSG) + ilhas **React 19.3** (fixar < 19.4 por causa do R3F) |
| Estilo | Tailwind CSS 4.3 + tokens próprios |
| Conteúdo | MD/MDX + YAML no Git (Content Layer + Zod) |
| Motion / 3D | CSS scroll-driven + View Transitions → Motion → GSAP ScrollTrigger → Three.js/R3F (lazy) |
| Ferramentas | CodeMirror 6, jose, uuid/ulid, Web Crypto, uqr, cron-parser, jsdiff, papaparse, ajv, cmdk |
| Canvas | @xyflow/react + dagre |
| Testes | Vitest 5, Playwright + axe, size-limit, Lighthouse CI |
| Lint/format | Biome |
| Hospedagem | Cloudflare **Workers Static Assets** (plano gratuito, a reconfirmar) — **só com aprovação** |
| Backend | Hono 4 + D1 + Turnstile (fase 9) |
| IA | local no navegador (transformers.js) na fase 8; IA paga só na fase 12 |
| Pacotes | pnpm 11 (instalado) |

---

## 4. Fases

Cada fase entrega algo que **funciona sozinho** e termina com `STATUS.md`, `BACKLOG.md` e `CHANGELOG.md` atualizados. Tarefas detalhadas em [`BACKLOG.md`](BACKLOG.md).

### Bloco A — Do zero ao lançamento (R$ 0, local até a Fase 6)

| Fase | Entrega | Pronto quando |
|---|---|---|
| **0 — Fundação** | monorepo pnpm, Astro 7 + React + Tailwind, Biome, Vitest, Playwright, pacote `kernel`, fronteiras entre camadas verificadas, CI, ADRs 001–004 | `pnpm install && pnpm check && pnpm test && pnpm build` passam do zero |
| **1 — Design system "Oficina"** | tokens, componentes, estados, painel frente/verso, página `/_design` | contraste AA, teclado, **visual aprovado por você** |
| **2 — Portfólio essencial** | conteúdo com status draft/published, home (sem animação ainda), about, experience, products, credentials, contact, privacy, SEO | rascunho nunca aparece (teste), **textos aprovados por você** |
| **2B — Camada imersiva** | 3D do hero, narrativa com scroll, View Transitions, "reduzir animações" | Core Web Vitals no mobile, home legível com 3D desligado |
| **3 — Oficina de ferramentas v1** | registry de plug-ins, Ctrl+K, selo "0 requisições" + CSP, estado na URL `#`, PWA offline; ferramentas JSON, JWT, Encode/Decode (autodetecção), UUID/ULID/v7, Hash/HMAC | cada ferramenta testada, funciona offline, 0 requisições comprovadas |
| **3B — DevKit Brasil** | PIX BR Code (decodificar/gerar, CRC correto, QR), CPF/CNPJ com alfanumérico (lote, semente), boleto, chave NF-e | testes com vetores oficiais (manual BCB, Receita, FEBRABAN) |
| **4 — Ver por dentro + Bastidores** | script `build-facts`, verso em todas as ferramentas, `/platform`, `/changelog` | todo número exibido vem do build |
| **5 — Motor + carro-chefe** | `flow-engine` (DAG, retries, idempotência, falhas injetáveis); **"Sistemas que não caem" ep. 1: Retries**; demo para empresas em `/solutions` | motor testado; episódio funciona offline; 1 pessoa real entendeu a demo |
| **6 — Qualidade e lançamento** | auditoria de a11y, performance, SEO e segurança; `FINOPS.md`; **repositório GitHub e deploy (com aprovação)**; textos de lançamento (TabNews, Show HN) para você publicar | site no ar com sua aprovação |

> Ao fim do Bloco A o site já é diferente do padrão: narrativa imersiva, carro-chefe técnico, ferramentas que provam privacidade, DevKit Brasil e demo para empresas. Tudo a R$ 0.

### Bloco B — Crescimento (R$ 0)

| Fase | Entrega |
|---|---|
| **7 — Série + pipeline** | episódios 2 (Idempotência) e 3 (Rate limiting); pipeline encadeável entre ferramentas; diff semântico, cron multi-dialeto, conversores, timestamp |
| **8 — Ferramentas da era IA (locais)** | "Antes de colar na IA" (redator de segredos e dados pessoais), LLM Payload Lab (schema, tokens, custo), tudo no navegador |
| **9 — Backend gratuito** | API Hono + D1, Webhook Inspector, formulário de contato com Turnstile, `/status` |
| **10 — Studio + Lab** | canvas React Flow sobre o mesmo `flow-engine`, export JSON/Mermaid, lab de classificação |
| **11 — Nexus sem IA** | router determinístico + busca com fontes, funcionando sem LLM |

### Bloco C — O que custa (por último, só com aprovação)

| Fase | Entrega |
|---|---|
| **12 — Domínio e IA** | domínio próprio (pode antecipar se quiser); LLM no Nexus com orçamento atômico (teto R$ 60/mês); diagnóstico de negócios |
| **13 — Expansão** | episódios 4–5 (filas/outbox, circuit breaker), Raio-X de Codebase, SQL Lab com PGlite, versão em inglês, pacotes npm, CLI |

---

## 5. Como vamos trabalhar

1. **Uma fase (ou parte dela) por sessão.** Leio `STATUS.md` no início e atualizo `STATUS.md`, `BACKLOG.md` e `CHANGELOG.md` no fim.
2. **Você aprova:** textos sobre sua vida e trabalho, o visual da Fase 1, deploy, publicação e qualquer gasto.
3. **Eu valido antes de instalar:** versões, licenças e cotas em fontes oficiais, registradas em ADR.
4. **Nada fictício parece real:** simulações são rotuladas e dados pendentes ficam ocultos.
5. **Nada das empresas:** Entende.ai e Draiven aparecem só em texto revisado por você.
6. **Comandos reais:** check, testes e build rodam de verdade antes de qualquer "pronto"; falhas são registradas.

## 6. Decisões abertas (com padrão provisório)

| Decisão | Padrão provisório | Quando precisa |
|---|---|---|
| Nome da plataforma | "Beyond Code" | antes da Fase 6 |
| Conceito "forma → sistema" | adotado | antes da Fase 1 |
| Carro-chefe "Sistemas que não caem" | adotado | antes da Fase 5 |
| Peso das 3 portas (emprego × clientes) | equilibrado | antes da Fase 2 |
| E-mail público ou só formulário | só formulário | antes da Fase 6 |
| Repositório público ou privado | privado até a Fase 6 | Fase 6 |
| Licença open-source | MIT para `tool-core` e `flow-engine` | Fase 6 |
| Domínio próprio | gratuito `*.workers.dev` | Fase 12 (ou antes) |

## 7. O que preciso de você (nada bloqueia a Fase 0)

- Confirmar datas, cargos e atribuições na Entende.ai e na Draiven.
- Cronologia do Menino do Vaso e fotos com direito de uso, se quiser.
- Estágio real e links da plataforma de lojas e da ONG Fênix (com permissão da ONG).
- Credencial AWS Cloud Practitioner e data da prova AI Practitioner.
- GitHub, LinkedIn, currículo.
