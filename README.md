# Beyond Code

Portfólio de João Victor Sitta. A ideia é que o site seja a prova: ferramentas que funcionam no navegador, simulações reais de engenharia e uma narrativa que vai da forma de cimento ao sistema.

> Em desenvolvimento local. Nada publicado. Plano e estado atual em [`docs/STATUS.md`](docs/STATUS.md).

## Rodar

Requisitos: Node ≥ 22.23.4 (`.nvmrc`) e pnpm 11.

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # Biome + astro check
pnpm test       # Vitest
pnpm build      # build estático em apps/web/dist
```

Em `pnpm dev`, os rascunhos aparecem para revisão. No `pnpm build`, só o conteúdo com `status: published`.

## Estrutura

```text
apps/web/src/
  pages/            rotas (finas)
  layouts/          layout base
  components/       UI compartilhada
  content/          textos em YAML (com status de publicação)
  features/
    portfolio/home/ seções da home
    immersive/      grafo, motion, preferência de animação
    reliability/    simulação de retries
    tools/          lógica das ferramentas
  lib/              utilidades do app
docs/               plano, arquitetura, imersão, pesquisa, backlog, ADRs
```

Arquitetura completa: [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md).
