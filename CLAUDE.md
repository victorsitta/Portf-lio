# Beyond Code — instruções para o Claude

Portfólio de João Victor Sitta. **Anote todo pedido do proprietário em `docs/PEDIDOS.md`**
(com status) assim que ele pedir, e leia esse arquivo no início de cada sessão.
Leia `docs/STATUS.md` no início de cada sessão e atualize
`docs/STATUS.md`, `docs/BACKLOG.md` e `CHANGELOG.md` no fim. Plano: `docs/PLANO.md`.
Arquitetura: `docs/ARQUITETURA.md`. Nexus (o agente): `docs/NEXUS-ESPEC.md`. Imersão: `docs/IMERSAO.md`. Contrato original: `docs/referencia/`.

## Regras do proprietário (obrigatórias)

1. **Nada sai desta pasta.** Toda anotação, memória, arquivo e material fica dentro de `beyond-code/`.
   Não guardar memória fora (nada em `~/.claude/.../memory`). Não enviar e-mail, notificação,
   artifact, widget ou qualquer coisa para fora.
2. **Navegador só para ver o site local** (`http://localhost:4321`), no painel interno do app,
   **só nesta máquina (Windows)**. Nunca usar o Chrome conectado de outra máquina (há um "Browser 1"
   em macOS: não usar). Para dados externos (LinkedIn, Credly, GitHub), usar o que o proprietário
   enviar (PDF, prints, arquivos) ou leitura sem janela, e avisar antes.
   **Sempre e só nesta máquina e nesta pasta** (reforçado pelo proprietário em 2026-11-30): testes, PDFs e
   geração de arquivos rodam aqui; teste do site no ar só por leitura no terminal desta máquina; nunca abrir
   navegador em outra máquina; não guardar nada no Claude (memória) nem fora de `beyond-code/`.
3. **Dados pessoais nunca vão para o site:** endereço, telefone, CPF, RG, histórico escolar,
   contratos, status "buscando emprego". E-mail público só com decisão explícita.
   Decisão do proprietário (2026-11-29): WhatsApp e e-mail pessoal entram **só na seção Contato**,
   montados no navegador (não ficam inteiros no HTML). Nada de telefone ou e-mail em outros lugares,
   **exceto o currículo (página `/resumo` e PDF)**, onde o proprietário mandou pôr e-mail e telefone em
   2026-12-16 (montados no navegador na página; o PDF é público). Endereço, CPF e RG continuam proibidos.
   Antes de publicar um PDF de certificado, abrir e conferir que não tem dado pessoal.
4. **Nada das empresas** (Entende.ai, Draiven, Nanomed) além do texto aprovado: sem prints,
   código, clientes ou dados internos. O "20% → 100%" do CRM foi informado pelo proprietário.
   Aprovado em 2026-11-28: uma frase pública sobre cada empresa (do site oficial) e o link do site.
   Logos só com arquivo enviado pelo proprietário (em `apps/web/src/assets/logos/`).
5. Tudo que custa dinheiro fica por último; nenhum deploy, gasto ou publicação sem aprovação.
6. Commit só quando o proprietário pedir.
7. **Publicar = commit + push no repositório** (github.com/victorsitta/Portif-lio, `main`); a Cloudflare sobe
   sozinha a partir dele. **Nunca `wrangler deploy` desta máquina**: o wrangler daqui está logado em outra conta
   que o proprietário **não quer usar**. Em 2026-11-30 isso mandou uma cópia para lá por engano;
   ela foi apagada no mesmo dia.

## Como trabalhar

- Construir parte por parte; mostrar no site local; textos em pt-BR, diretos e com pouca letra.
- O proprietário quer visual imersivo, bonito e criativo (scroll, 3D onde fizer sentido),
  responsivo em celular, tablet e desktop, e que tudo seja clicável para "ver mais".
- Conteúdo fica em `apps/web/src/content/*.yaml` com `status: draft` até revisão.
- Certificados públicos em `apps/web/public/certificados/` (só depois de conferidos).
- Materiais de referência do proprietário em `docs/referencia/`.

## Comandos

```sh
pnpm dev      # http://localhost:4321
pnpm check    # Biome + astro check
pnpm test     # Vitest
pnpm build
```
