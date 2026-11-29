# Hospedagem na Cloudflare

Repositório: https://github.com/victorsitta/Portif-lio (público). O site é estático (Astro): a
Cloudflare só roda o build e serve os arquivos. Plano gratuito; domínio próprio é opcional e pago.

## Configuração (Cloudflare Pages · conectar ao GitHub)
| Campo | Valor |
|---|---|
| Repositório | `victorsitta/Portif-lio`, branch `main` |
| Framework | Astro (ou "Nenhum") |
| Comando de build | `pnpm build` |
| Pasta de saída | `apps/web/dist` |
| Pasta raiz | deixar vazia (raiz do repositório) |

### Variáveis de ambiente
| Nome | Valor | Por quê |
|---|---|---|
| `NODE_VERSION` | `22.23.5` | O Astro 7 exige Node 22.23.4 ou mais novo |
| `PNPM_VERSION` | `11.22.0` | Mesma versão usada aqui |
| `PUBLIC_INCLUDE_DRAFTS` | `true` | **Todo o conteúdo ainda está como rascunho.** Sem esta variável, o site sai quase vazio (só 7 páginas). Com ela, sai completo (65 páginas). |

Para esconder os rascunhos de novo: apague `PUBLIC_INCLUDE_DRAFTS` e faça um novo deploy. O ideal, com
o tempo, é revisar cada texto e trocar `status: draft` por `status: published` nos arquivos de
`apps/web/src/content/`.

## O que NÃO vai para o GitHub
- `docs/referencia/` (contrato e materiais com dados pessoais): fica só nesta máquina (`.gitignore`).
- `node_modules/`, `dist/`, `.astro/`, `.env`.

## Depois de cada mudança
`git add -A && git commit -m "..." && git push` — a Cloudflare refaz o site sozinha a cada push.
