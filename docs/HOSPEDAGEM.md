# Hospedagem na Cloudflare

Repositório: https://github.com/victorsitta/Portif-lio (público). O site é estático (Astro): a
Cloudflare roda o build e serve os arquivos. Plano gratuito; domínio próprio é opcional e pago.

O projeto foi criado como **Worker** (Workers Builds), que usa `npx wrangler deploy`.
A configuração está em `wrangler.jsonc`, na raiz: ela diz para servir a pasta `apps/web/dist`.
Sem esse arquivo, o wrangler tentava adivinhar o app na raiz do monorepo e falhava
("application detection logic has been run in the root of a workspace").

## Configuração no painel (Workers & Pages → o seu Worker → Settings → Build)
| Campo | Valor |
|---|---|
| Comando de build | `pnpm build` |
| Comando de deploy | `npx wrangler deploy` |
| Diretório raiz | **vazio** (ou `/`). Nunca `apps/web/dist`: essa pasta só existe depois do build, e a Cloudflare falha com "root directory not found" |

**O nome do Worker no painel precisa ser igual ao `name` do `wrangler.jsonc` (`portif-lio`).**
Se você deu outro nome ao Worker, troque o `name` no arquivo para o mesmo nome.

### Variáveis de BUILD (Settings → Build → Variables and secrets)
Atenção: são as variáveis **de build**. As "Variables and Secrets" de execução do Worker não
chegam ao build, e por isso o primeiro deploy saiu com só 9 páginas.

| Nome | Valor | Por quê |
|---|---|---|
| `NODE_VERSION` | `22.23.5` | O Astro 7 exige Node 22.23.4 ou mais novo (o log já detectou certo pelo `.nvmrc`) |
| `PUBLIC_INCLUDE_DRAFTS` | (não precisa) | Desde 2026-11-29 os rascunhos aparecem por padrão (a variável tinha se perdido e o site caiu para 15 páginas). Só use `false` para esconder. |
| `SITE_URL` | endereço do site, ex.: `https://portif-lio.SEU-USUARIO.workers.dev` | Links canônicos, `sitemap.xml` e imagem de prévia com endereço completo (o WhatsApp e o LinkedIn exigem) |
| `PUBLIC_ALLOW_INDEX` | (não precisa) | Desde 2026-11-29 o site é indexado por padrão. Só use `false` (variável de **build**) para esconder do Google. |

Para esconder os rascunhos de novo: apague `PUBLIC_INCLUDE_DRAFTS` e faça um novo deploy. O ideal,
com o tempo, é revisar cada texto e trocar `status: draft` por `status: published` nos arquivos de
`apps/web/src/content/`.

## Conferido aqui (2026-11-29)
`npx wrangler deploy --dry-run` leu os 284 arquivos de `apps/web/dist` sem erro (ensaio, sem publicar).

## Testador de webhook (Worker + Durable Object) — 2026-11-29
O `wrangler.jsonc` agora tem `main: apps/edge/src/index.ts`. Só `/api/*` e `/h/*` passam pelo Worker
(`run_worker_first`); o resto continua saindo direto dos arquivos.
- Cada endereço de teste é um Durable Object com SQLite (disponível no **plano gratuito**), apagado em 24 h por alarme.
- Limites: 50 requisições guardadas, 60 por minuto, corpo até 64 KB guardado (1 MB recebido), IP e cookies descartados.
- No plano gratuito, se o limite diário for atingido, as chamadas falham; não há cobrança.
- O primeiro deploy com o Durable Object roda a migração `v1` sozinho (`new_sqlite_classes`).
- Testar local: `pnpm build` e depois `pnpm dev:edge` (http://127.0.0.1:8787). O site em `pnpm dev` (4321) usa esse
  Worker local para o webhook.
- O wrangler está fixado em `4.163.0` na raiz (`npx wrangler deploy` usa essa versão).

## Endereço
Site: https://portif-lio.joaositta28.workers.dev (padrão no `astro.config.mjs`; `SITE_URL` só para domínio próprio).
Indexação ligada por padrão no código (2026-11-29). A variável criada em "tempo de execução" no painel não
tem efeito (o site é estático e só lê variáveis de build); pode ser apagada.

## O que NÃO vai para o GitHub
- `docs/referencia/` (contrato e materiais com dados pessoais): fica só nesta máquina (`.gitignore`).
- `node_modules/`, `dist/`, `.astro/`, `.env`.

## Depois de cada mudança
`git add -A && git commit -m "..." && git push` — a Cloudflare refaz o site sozinha a cada push.

## Aparecer no Google e no WhatsApp (2026-11-29)
- Imagem de prévia: `apps/web/public/og.png` (1200×630). Textos do blog usam a foto do próprio texto.
- Ícone da aba: `favicon.svg`; ícone de celular: `apple-touch-icon.png`.
- `sitemap.xml` (65 endereços) e `robots.txt` são gerados no build.
- Dados estruturados (Person) na home: nome, cargo, cidade e perfis.
- Próximo passo: cadastrar o site no Google Search Console e enviar o `sitemap.xml`.

## Nexus com IA (2026-11-29)

O Nexus funciona sem nada configurado: o agente local responde no navegador com o conhecimento do site.
Para ligar a IA (roteador pequeno + modelo de resposta, formato OpenAI, troca de provedor só na configuração):

1. Chave da IA como **segredo** (fica criptografada na Cloudflare, nunca no código nem no GitHub).
   Na pasta `beyond-code`, rode e cole a chave quando pedir (não cole a chave no chat):
   `pnpm exec wrangler secret put NEXUS_LLM_API_KEY`
2. Em `wrangler.jsonc` → `vars`: `NEXUS_ROUTER_MODEL` (modelo pequeno e barato), `NEXUS_ANSWER_MODEL`
   (modelo da resposta) e `NEXUS_ENABLED: "true"`. Para outro provedor compatível, troque `NEXUS_LLM_BASE_URL`.
3. No painel da OpenAI, defina um **limite de gasto mensal** (proteção extra além dos limites do site).

Limites do site (em `vars`): 6 perguntas por minuto e 60 por dia por pessoa, 400 por dia no total.
Ao passar, o site usa o agente local. Teste local sem chave: `node apps/edge/scripts/fake-llm.mjs` e
`wrangler dev` com as variáveis de `apps/edge/.dev.vars.example` apontando para `http://127.0.0.1:8799/v1`
(chave `teste-local`).
