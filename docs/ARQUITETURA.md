# Arquitetura — Beyond Code

**Versão:** 1.0 — 2026-11-28 · Decisão formal: ADR-004 (a registrar na Fase 0)
**Estilo:** monólito modular com **portas e adaptadores** (arquitetura hexagonal), em monorepo pnpm.

> Objetivo: trocar ou acrescentar uma API, uma IA, um banco ou um provedor de mensagens **sem mexer na regra de negócio**, e acrescentar uma ferramenta nova **sem mexer no resto do site**.

---

## 1. A ideia em um desenho

```text
                 ┌────────────────────────────────────────────┐
                 │  APPS (entrega)                            │
                 │  apps/web (Astro + React)   apps/api (Hono)│
                 │  rotas finas · UI · composition root       │
                 └───────────────┬────────────────────────────┘
                                 │ chama
                 ┌───────────────▼────────────────────────────┐
                 │  APPLICATION (casos de uso)                │
                 │  decodeJwt · executeWorkflow · askNexus    │
                 └───────┬───────────────────────┬────────────┘
                         │ usa                   │ depende de interfaces
                 ┌───────▼──────────┐   ┌────────▼───────────────┐
                 │  DOMAIN          │   │  PORTS (interfaces)    │
                 │  regras puras    │   │  LLMProvider · Storage │
                 │  zero IO         │   │  MessageProvider · ... │
                 └──────────────────┘   └────────▲───────────────┘
                                                 │ implementam
                 ┌───────────────────────────────┴────────────┐
                 │  ADAPTERS / INTEGRATIONS (mundo externo)   │
                 │  fake · memória · navegador · D1 · Gemini  │
                 │  WhatsApp simulado · Meta Cloud (futuro)   │
                 └────────────────────────────────────────────┘
```

**Regra de dependência:** as setas só apontam para dentro. O domínio não conhece ninguém. Os casos de uso conhecem o domínio e as **interfaces** (portas), nunca as implementações. Só o *composition root* de cada app sabe qual adaptador concreto será usado.

---

## 2. Camadas

| Camada | Pode importar | Não pode importar | Exemplos |
|---|---|---|---|
| `domain/` | `kernel` | nada mais (nem framework, nem `fetch`, nem `Date.now()` direto) | `Workflow`, `validateGraph()`, `decodeJwtParts()`, `Money` |
| `application/` | `domain`, `ports`, `kernel`, `contracts` | adapters, apps, SDKs externos | `executeWorkflow(deps)(input)`, `askNexus(deps)(question)` |
| `ports/` | `domain`, `kernel` | implementações | `interface LLMProvider`, `interface Clock` |
| `adapters/` e `integrations/` | `ports`, `domain`, `kernel`, SDKs externos | `application` de outro módulo, apps | `FakeLLMProvider`, `D1ProjectRepository` |
| `apps/*` | tudo, via `index.ts` público de cada pacote | caminhos internos (`pkg/src/domain/x`) | páginas, rotas Hono, composition |

Essas regras **são verificadas automaticamente** no `pnpm check` (dependency-cruiser ou eslint-plugin-boundaries; escolha validada na Fase 0). Import proibido quebra o CI.

---

## 3. Estrutura de pastas

```text
beyond-code/
├─ apps/
│  ├─ web/                         # Astro: site, ferramentas, demos (entrega)
│  │  └─ src/
│  │     ├─ pages/                 # rotas FINAS: só montam layout + feature
│  │     ├─ layouts/
│  │     ├─ features/              # uma pasta por funcionalidade do site
│  │     │  ├─ portfolio/          # home, about, experience, products
│  │     │  ├─ tools/              # catálogo + ilhas das ferramentas
│  │     │  ├─ solutions/          # demo de automação para empresas
│  │     │  ├─ platform/           # bastidores, "ver por dentro"
│  │     │  └─ nexus/              # interface do agente (fase 9)
│  │     ├─ components/            # UI compartilhada do site (seções, nav)
│  │     ├─ content/               # coleções MD/YAML (cases, produtos...)
│  │     ├─ composition/           # ⚙ escolhe adaptadores (fake | local | real)
│  │     └─ lib/api-client/        # cliente tipado da apps/api (fase 7)
│  │
│  └─ api/                         # Hono em Workers (nasce na fase 7)
│     └─ src/
│        ├─ routes/v1/             # rotas FINAS: validar → caso de uso → responder
│        ├─ middleware/            # rate limit, request-id, erros, CORS
│        └─ composition/           # ⚙ injeta D1, IA, filas nos casos de uso
│
├─ packages/
│  ├─ kernel/                      # base comum mínima (sem regra de negócio)
│  │  └─ Result, AppError, Id, Clock, Random, Money (centavos), assert
│  ├─ contracts/                   # schemas Zod compartilhados web ↔ api
│  │  └─ DTOs, envelope de eventos, catálogo de códigos de erro, OpenAPI
│  ├─ ui/                          # design system (tokens + componentes) — fase 1
│  │
│  ├─ tool-core/                   # MÓDULO: lógica das ferramentas (puro)
│  │  └─ src/<ferramenta>/{domain,index}.ts
│  ├─ flow-engine/                 # MÓDULO: executor de workflows
│  │  └─ src/{domain,application,ports,adapters}/
│  ├─ nexus/                       # MÓDULO: agente (router, RAG, tools) — fase 9
│  │  └─ src/{domain,application,ports,adapters}/
│  │
│  └─ integrations/                # ADAPTADORES para o mundo externo
│     ├─ ai/                       # porta LLMProvider + adaptadores
│     │  ├─ fake/                  # determinístico, para testes (R$ 0)
│     │  ├─ browser-local/         # IA no navegador, sem API (R$ 0) — a validar
│     │  └─ gemini/ · workers-ai/  # pagos/cotas — fase 10
│     ├─ messaging/                # porta MessageProvider
│     │  ├─ simulator/             # WhatsApp simulado (padrão)
│     │  └─ meta-cloud/            # oficial, só com aprovação (futuro)
│     ├─ storage/                  # portas de repositório/KV
│     │  ├─ memory/ · browser/ (IndexedDB) · d1/
│     ├─ http/                     # HttpClient com allowlist + proteção SSRF
│     └─ telemetry/                # Logger com redação de segredos
│
├─ tooling/                        # configs compartilhadas (tsconfig, eslint, vitest)
├─ scripts/                        # build-facts, verificações
└─ docs/
```

**Crescimento sem bagunça:** nenhuma pasta é criada vazia. Um módulo pequeno pode ter só `domain/`. As camadas `application/`, `ports/` e `adapters/` aparecem quando existir IO de verdade. A estrutura acima é o **mapa**: cada parte nasce na fase que a usa.

**Por que um pacote por integração:** a dependência do SDK de uma IA não entra no bundle do site, e cada integração pode ser testada, trocada ou removida sozinha.

---

## 4. Como conectar uma API ou IA (o fluxo completo)

Exemplo: o Nexus responde perguntas. Hoje roda sem IA. Amanhã liga o Gemini. **O caso de uso não muda.**

```ts
// packages/integrations/ai/src/port.ts — a PORTA (o que o sistema precisa)
export interface LLMProvider {
  readonly id: string;
  readonly capabilities: { streaming: boolean; tools: boolean; structuredOutput: boolean };
  generate(req: GenerateRequest, signal?: AbortSignal): Promise<Result<GenerateResponse, AiError>>;
  estimateCost(req: GenerateRequest): Money; // em micro-unidades, nunca float
}

// packages/nexus/src/application/ask-nexus.ts — CASO DE USO (não sabe quem é a IA)
export const askNexus =
  (deps: { llm: LLMProvider; knowledge: KnowledgeSearch; budget: BudgetGuard; clock: Clock }) =>
  async (question: Question): Promise<Result<Answer, NexusError>> => {
    const routed = routeIntent(question);                 // domínio puro
    if (routed.kind === 'deterministic') return answerFromFacts(routed);
    const reservation = await deps.budget.reserve(deps.llm.estimateCost(/*...*/));
    if (!reservation.ok) return fallbackWithoutAi(question); // orçamento esgotado → sem IA
    // ...busca contexto, chama deps.llm.generate, valida saída, devolve com fontes
  };

// apps/api/src/composition/ai.ts — COMPOSITION ROOT (único lugar que escolhe)
export function createLlmProvider(env: Env): LLMProvider {
  switch (env.AI_PROVIDER) {
    case 'gemini': return new GeminiLLMProvider({ apiKey: env.GEMINI_API_KEY });
    case 'fake':
    default:       return new FakeLLMProvider();
  }
}
```

### Receita para acrescentar qualquer integração nova

1. **Porta existe?** Use. Se não existir, crie a interface em `integrations/<área>/src/port.ts`, pequena e com nome do *que* faz, não de *quem* faz (`MessageProvider`, não `WhatsAppService`).
2. **Implemente o adaptador** em `integrations/<área>/<provedor>/`.
3. **Passe na suíte de contrato:** cada porta tem `describe<Porta>Contract(factory)`, uma bateria de testes que **todo** adaptador precisa passar (fake, local e real). Assim, trocar de provedor não quebra comportamento.
4. **Registre no composition root** do app, escolhido por variável de ambiente.
5. **Feature flag / kill switch** se tiver custo ou risco.
6. **ADR curto** se a escolha tiver trade-off relevante.

Nenhum passo exige editar domínio ou caso de uso.

### Portas previstas

| Porta | Para quê | Adaptadores (ordem de chegada) |
|---|---|---|
| `Clock`, `Random` | testes determinísticos | sistema · fixo (testes) |
| `KeyValueStore` / repositórios | persistência | memória → IndexedDB → D1 |
| `MessageProvider` | mensagens | simulador → Meta Cloud (aprovação) |
| `QueuePort` | filas/eventos | memória → Cloudflare Queues |
| `LLMProvider` | IA generativa | fake → navegador local → Gemini/Workers AI |
| `EmbeddingProvider` | busca semântica | pré-computado → real |
| `KnowledgeSearch` | busca no conteúdo | lexical → híbrida |
| `BudgetGuard` | teto de gasto | memória → D1/Durable Object (atômico) |
| `HttpClient` | chamadas externas | fetch com allowlist + SSRF guard |
| `Logger` | telemetria | console redigido → logs do Workers |
| `FeatureFlags` | ligar/desligar | config estática → D1 |

---

## 5. Ferramentas como plug-ins

Cada ferramenta é um módulo autocontido. **Acrescentar uma ferramenta = criar uma pasta.** Catálogo, busca, sitemap, SEO, "ver por dentro" e (depois) o índice do Nexus se atualizam sozinhos.

```text
packages/tool-core/src/jwt/
  decode.ts            # lógica pura
  decode.test.ts       # testes (alimentam o "ver por dentro")
  index.ts

apps/web/src/features/tools/jwt-decoder/
  manifest.ts          # metadados (abaixo)
  JwtDecoder.tsx       # ilha React (só UI, chama tool-core)
  content.mdx          # explicação, exemplos, FAQ indexável
```

```ts
// manifest.ts — contrato de toda ferramenta
export const manifest = defineTool({
  slug: 'jwt-decoder',
  title: 'JWT Decoder',
  category: 'auth',
  keywords: ['jwt', 'token', 'decode'],
  execution: 'browser',              // 'browser' | 'server'
  io: { input: 'text', output: 'json' }, // permite encadear ferramentas no futuro
  limits: { maxInputBytes: 65_536 },
  status: 'published',               // draft não aparece
  version: '1.0.0',
  source: 'packages/tool-core/src/jwt',
});
```

O registry descobre os manifestos automaticamente (`import.meta.glob`) e valida cada um com Zod no build. Um manifesto inválido quebra o build, não a produção.

O campo `io` (tipos de entrada e saída) deixa pronto o encadeamento de ferramentas (a saída de uma alimenta a próxima), sem reescrever nada depois.

---

## 6. Padrões de código (clean code aplicado)

- **TypeScript strict**, sem `any` (lint bloqueia); `unknown` + validação Zod nas bordas.
- **Validação só nas bordas:** dados que entram (formulário, HTTP, arquivo, resposta de IA) passam por Zod. Dentro do sistema, os tipos são confiáveis.
- **Erros esperados viram `Result<T, E>`**, como token inválido, JSON malformado ou orçamento esgotado. `throw` fica para bug. Códigos de erro catalogados em `contracts`.
- **Funções puras no domínio:** tempo e aleatoriedade entram por `Clock`/`Random`, para que os testes sejam determinísticos.
- **Injeção de dependência por função** (`useCase(deps)(input)`), sem framework de DI nem decorators.
- **API pública por `index.ts`:** cada pacote expõe só o que é para fora. Importar arquivo interno de outro pacote é proibido pelo lint.
- **Nada de `utils/` genérico:** função mora no módulo a que pertence; se for realmente comum, vai para `kernel` com nome específico.
- **Nomes:** arquivos `kebab-case`, componentes `PascalCase`, casos de uso verbo+substantivo (`executeWorkflow`), portas pelo papel (`LLMProvider`), adaptadores provedor+papel (`GeminiLLMProvider`).
- **Testes ao lado do código** (`*.test.ts`); E2E em `apps/web/e2e/`.
- **Dinheiro em inteiros** (centavos/micro-unidades), nunca float.
- **Rotas e páginas finas:** recebem, validam, chamam caso de uso, respondem. Regra de negócio em página ou rota é bug de arquitetura.
- **Abstrair na borda, não no meio:** porta só onde há IO ou troca real de provedor. Sem interface para coisa que tem uma implementação só e nenhum motivo para mudar.

---

## 7. Fluxo de uma requisição (fase 7 em diante)

```text
Navegador ──► apps/web (ilha React)
               └─ lib/api-client  (tipado a partir de packages/contracts)
                     │  POST /api/v1/studio/projects/:id/execute
                     ▼
apps/api ─► middleware (request-id, rate limit, sessão, erros)
            └─ routes/v1/execute.ts   valida com Zod (contracts)
                 └─ executeWorkflow(deps)(input)        ← application
                      ├─ domain: validateGraph, planExecution
                      ├─ ports: ProjectRepository, QueuePort, Clock
                      └─ adapters injetados pelo composition root:
                         D1ProjectRepository, CloudflareQueue, SystemClock
            ◄─ resposta 202 { executionId } no formato de contracts
```

O mesmo `flow-engine` roda **no navegador** na fase 5 (adaptadores de memória) e **no servidor** na fase 7 (D1 + filas). O código do motor é o mesmo; mudam só os adaptadores.

---

## 8. Caminho de crescimento

| Quando acontecer… | A arquitetura permite… |
|---|---|
| uma IA ficar mais barata ou melhor | trocar o adaptador em `composition/`, rodar a suíte de contrato |
| precisar de banco de verdade | adaptador D1 da mesma porta; domínio intacto |
| um módulo ficar pesado (ex.: executor) | extrair o pacote para um Worker próprio sem reescrever: a fronteira já existe |
| entrar em inglês | conteúdo por locale nas coleções; UI com dicionário; rotas `/en/*` |
| publicar ferramenta como open-source/npm | `tool-core` já é puro, testado e sem dependência do site |
| conectar WhatsApp oficial | adaptador `meta-cloud` da porta `MessageProvider`, atrás de flag e aprovação |

---

## 9. Verificação automática (entra no `pnpm check`)

| Verificação | Ferramenta (validar na Fase 0) |
|---|---|
| Tipos | `tsc --noEmit` / `astro check` |
| Lint + formatação | ESLint + Prettier ou Biome (decisão na Fase 0) |
| Fronteiras entre camadas | dependency-cruiser ou eslint-plugin-boundaries |
| Testes unitários + contrato | Vitest |
| E2E + acessibilidade | Playwright + axe |
| Tamanho de bundle | size-limit (orçamento por página) |
| Segredos e dependências | scan no CI |
