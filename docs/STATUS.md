# Status — Beyond Code

> Leia este arquivo no começo de cada sessão. Atualize no fim.

**Última atualização:** 2026-11-30
**Fase atual:** site no ar (https://portif-lio.joaositta28.workers.dev), 67 páginas com rascunhos, Worker com testador de webhook
**Próxima ação:** proprietário responde as perguntas abertas de `REVISAO-CRITICA.md` (preço, suporte, depoimentos,
Docker, contexto do CRM, modelo de trabalho), liga `PUBLIC_ALLOW_INDEX=true` e revisa os textos. Do meu lado:
mais demos no `/laboratorio`, catálogo agrupado por problema, páginas de projeto com problema/papel/decisões,
Playwright e Lighthouse.

## Rodada de 2026-11-30 (tudo pela IA, PDF, segurança)
- Nexus: agente com ferramentas (`gpt-6-luna` pesquisa, `gpt-6.1-terra` responde); fora do tema e diagnóstico
  também pela IA (`registrar_diagnostico` → resumo + soluções no cartão). Plano B local só se a IA estiver fora.
- Corrigido no ar: ficha de acesso recusada sem Origin (`requestOrigin` em `guard.ts`).
- Currículo: `@page` sem margem e respiro em `.cv` (PDF não sai mais cortado/escuro); `<main>` duplicado removido.
- Segurança conferida: chave só no Worker (segredo), ficha assinada 30 min presa ao visitante, só navegador e
  só o próprio site, limites 10/min e 80/dia por pessoa, 30/min e 400/dia no total, CSP + cabeçalhos, sem source
  maps nem segredos no build, nada de conversa guardado. Falta do lado do proprietário: limite de gasto na OpenAI.
- Testes: 169 site + 33 Worker, 0 erros de tipo. Não enviado ao GitHub ainda.

## Rodada de 2026-11-29 (qualidade e ferramentas)
- Segurança: `public/_headers` (frame-ancestors, nosniff, HSTS, Referrer/Permissions-Policy, COOP) e CSP por página
  (meta no `BaseLayout`; `/ferramentas` libera `connect-src *` para o cliente HTTP). Página `/privacidade`.
- Endereço padrão no `astro.config.mjs` (prévia no WhatsApp e sitemap funcionam sem `SITE_URL`).
- `/ferramentas#api`: cliente HTTP estilo Postman + testador de webhook (Worker `apps/edge`, Durable Object com
  SQLite, apaga em 24 h, até 50 requisições, 60/min, 64 KB por corpo, descarta IP e cookies).
- Boleto (bancário e arrecadação) e chave de NF-e em "Mais ferramentas".
- Busca rápida Ctrl+K / "/" em todas as páginas (`/busca.json` gerado no build).
- "Como eu construo": caminho do pedido só desce, conceito + "por que importa" em cada passo, glossário com filtro.
- Acessibilidade: axe-core (WCAG 2.2 AA) nas 66 páginas; corrigidos os contrastes encontrados.
- Testes: 107 no site + 6 no Worker.

## Rodada de 2026-11-29 (Dev, Guia, WhatsApp, proteções)
- Visão Dev com Kit do dev primeiro; simulador "Sistemas que não caem · Ep. 1" completo (`features/reliability`).
- Guia em `src/content/guia/*.md` (12 textos com fontes) → /guia, home por visão e conhecimento do Nexus.
- /whatsapp (`features/whatsapp`): simulação da Cloud API da Meta.
- Nexus: ficha de acesso assinada (`apps/edge/src/nexus/token.ts`), bloqueio de scripts, teto geral por minuto.
- Nada enviado ao GitHub; IA ainda desligada (faltam os nomes dos modelos).

## Rodada de 2026-11-29 (Nexus)
- `features/nexus/`: `ask.ts` (termos, sinônimos, erro de digitação), `agent.ts` (agente local), `knowledge.ts`,
  `chat-client.ts`, `NexusChat.astro` (todas as páginas). `pages/nexus/conhecimento.json.ts` gera a base no build.
- `apps/edge/src/nexus/`: `graph.ts` (grafo), `llm.ts` (API formato OpenAI), `flow.ts` (nós), `guard.ts`
  (limites e validação), `handler.ts` (POST /api/nexus + Durable Object `NexusGuard`, migração v2).
- IA desligada até o proprietário pôr a chave e os modelos (ver HOSPEDAGEM.md). Testes: 148 site + 26 Worker.
- Nada enviado ao GitHub nesta rodada (também está pendente a correção dos cartões invisíveis).

## Rodada de 2026-11-29 (celular)
- Varredura automática a 375/768 px (texto < 11 px, toque < 24 px, corte lateral, fixos grandes) em ~70 páginas.
- `features/immersive/mobile-more.ts` ([data-mobile-more]) e `.swipe-row` em `global.css` para encurtar o celular.
- `features/immersive/zoom.ts` ([data-zoom]) amplia prints dos projetos. Testes: 127 no site + 9 no Worker.
- Falta subir para o GitHub (aguarda aprovação do proprietário).

> A tabela abaixo é de 2026-11-28; o histórico completo está no `CHANGELOG.md`.

## Mapa dos documentos
| Documento | Para quê |
|---|---|
| [`PLANO.md`](PLANO.md) | o que, em que ordem, como vai ficar |
| [`ARQUITETURA.md`](ARQUITETURA.md) | camadas, pastas, como conectar API/IA |
| [`IMERSAO.md`](IMERSAO.md) | motion, scroll, 3D: onde cada efeito entra |
| [`PESQUISA.md`](PESQUISA.md) | pesquisa consolidada e decisões (relatórios em `pesquisa/`) |
| [`BACKLOG.md`](BACKLOG.md) | todas as tarefas com status |
| [`adr/`](adr/) | decisões registradas |

## O que existe (local, nada publicado)

| Página | Conteúdo |
|---|---|
| `/` | capa com globo 3D de partículas + etiquetas, seletor "O que você procura?" (lente), números reais; Origem (globo vira vaso 3D); letreiro; trajetória em 7 peças com ícones; Entende.ai e Draiven com ilustrações animadas; produtos; formação (resumo); projetos (destaques); bancada (validador JSON); laboratório (retries); empresas (fluxo + 6 soluções); contato; Nexus guia |
| `/experience/[slug]` | case completo (Entende.ai, Draiven) |
| `/products/[slug]` | Menino do Vaso (com 4 prints reais da loja) e ONG Fênix |
| `/solucoes`, `/solucoes/[slug]` | catálogo de 8 soluções para empresas com filtro e página de cada uma |
| `/projetos` | 19 repositórios do GitHub com descrição dos READMEs, filtro e demos |
| `/certificacoes` | formação, 7 certificações (Credly) e cursos, com verificar/baixar |
| `/sobre` | história completa em 7 peças |
| `/ferramentas` | área do desenvolvedor: JSON, laboratório, o que vem por aí |

| Item | Situação |
|---|---|
| Testes | 50 unitários passando (Vitest) |
| Check | Biome limpo, `astro check` 0 erros |
| Build | passa; produção esconde rascunhos (hoje tudo é rascunho) |
| Git | `main` inicializado, **sem commits** |
| Custos | R$ 0 |

## Fontes usadas nesta sessão (sem abrir janela, salvo indicado)
- GitHub: página pública e READMEs dos 22 repositórios.
- Credly: lido no painel interno do app, nesta máquina (com permissão).
- meninodovaso.com.br: 4 prints no painel interno (popup de cupom fechado; aviso de cookies só escondido, sem aceitar).
- LinkedIn: bloqueado (exige login). **Pendente.**

## Atualização 2026-11-28 (noite) — LinkedIn
- Fonte: `Downloads/Profile.pdf` + prints colados. Endereço e telefone do PDF **não** foram usados.
- Experiências: Entende.ai (Full Stack Jr, desde 21/08/2026), Draiven (desde jun/2026; o proprietário tinha dito "fim de maio", o LinkedIn diz junho), **Nanomed** nova (Marketing e TI Jr, mar–jun/2026).
- Formação com datas: UNINTER (ADS, 2022–2025), IFSP (técnico em aviônicos, 2018–2021), ETEC (mecatrônica, 2022–2023), Escola da Nuvem (306 h, 2026).
- Certificações reorganizadas em Formação, Certificações, Badges, Cursos e Carreira (mais de 40 itens, com código de credencial).
- Competências ampliadas: AWS (CLF-C02), fundamentos de IA (AIF-C01), e-commerce, colaboração, idiomas.
- AgroMonitor retirado do site a pedido; LinkedIn, GitHub e Credly no contato e no rodapé.

## Atualização 2026-11-28 (noite) — certificados e projetos
- Certificados conferidos e copiados para `apps/web/public/certificados/` (sem dados pessoais): Escola da Nuvem, Alura (Pensamento Computacional, Imersão Agentes de IA, Imersão Agentes de IA para Negócios), Indicium Lighthouse e 7 Data Talks.
- **Diploma UNINTER NÃO publicado** (tem CPF e data de nascimento). Contrato e histórico escolar não foram usados.
- Os PDFs da Alura mostram a URL com o usuário `joaositta28`: o proprietário aprovou manter (2026-11-28).
- Selos: AWS Cloud Practitioner e ONE em `src/assets/badges/`.
- Projetos: prints de VIDA+ (modo claro), CloudScale, Ecos, Renda Visível e Menino do Vaso em `src/assets/projetos/` (tirados no painel interno, nesta máquina, a pedido).
- Novo projeto: Agente RAG no n8n (prints da imersão). VIDA+ API retirada (backend agora em Supabase Edge Functions).
- Memórias do Claude agora ficam só em `CLAUDE.md` deste projeto (nada fora da pasta).

## Atualização 2026-11-28 (noite) — páginas de projeto
- Prints de todas as páginas públicas: VIDA+ (7, modo claro), Ecos (6), Renda Visível (6), Menino do Vaso (7), CloudScale (1), Agente RAG n8n (3). Página de Contato da loja **não** foi usada (telefone, e-mail, endereço).
- Nova página `/projetos/<id>` com explicação, destaques e legenda de cada tela (`src/content/showcases.yaml`).
- Cards de projeto refeitos: print inteiro ou capa ilustrada gerada por código (`ProjectCover.astro`), card inteiro clicável.
- Achados nos projetos do proprietário: Renda Visível dá 404 ao abrir `/auth` direto (falta rewrite de SPA na Vercel); a imagem da página Sobre da loja do Menino do Vaso não carrega (bloco cinza).

## Atualização 2026-11-28 (madrugada) — home, catálogo e ícones
- Capa: frase nova ("Do molde de cimento ao código: ideias viram sistemas que funcionam."), subtítulo de uma linha, seletor "Ver como" e botão **Copiar link desta visão** (`/?para=recrutador|empresa|dev`).
- Letreiro em duas faixas (o que construo / como trabalho), em sentidos opostos; saiu "Sistemas que não caem" da home (o laboratório virou "Laboratório de resiliência").
- Seção "Resumo" (fatos + linha do tempo 2018 → hoje), `/resumo` para imprimir, botão voltar ao topo com anel de progresso, palavras gigantes ao fundo, inclinação 3D e cursor.
- Catálogo para empresas: 20 produtos por **setor**, com selo **já construí** (tem prova real) ou **sob encomenda** (construo depois de fechar). Filtro por setor com link (`/solucoes?setor=restaurantes-e-delivery`).
- 8 ilustrações novas: agenda, cardápio, fidelidade, cobrança/Pix, Instagram, workflow, chatbot, nuvem.
- Draiven: Instagram (resposta automática), chatbots Typebot e workflows n8n. Entende.ai: "Nuvem e deploy". Páginas de case com índice lateral que acompanha a rolagem e números grandes.
- Ícones das tecnologias (pacote `simple-icons`, CC0) nas etiquetas e numa parede de logos em Competências. Serviços AWS não têm ícone no pacote (ficam só com texto).
- Projetos na home: vitrine em linhas largas (telas empilhadas num navegador, com profundidade no scroll) + trilho lateral "Mais projetos" (sem card sobrando sozinho).

## Atualização 2026-11-28 (madrugada, 2) — bancada e menus por visão
- Bancada dev virou caixa com abas (uma ferramenta por vez, troca com clique ou setas do teclado): JSON, JWT, UUID v7, Base64, SHA-256, CNPJ alfanumérico e PIX copia e cola. Todas funcionam no navegador, com testes (`features/tools/*.ts`, 22 testes). `/ferramentas` usa a mesma caixa; "em breve" agora lista só URL/HTML, regex, cron e diff.
- Cabeçalho: troca Tudo / Recrutador / Empresa / Dev em todas as páginas, e o menu muda conforme a visão (ex.: Dev → Projetos, Ferramentas, Laboratório, Stack, GitHub). No celular, a troca fica no menu de tela cheia.
- "Mais projetos" com setas ← → (somem nas pontas).

## Atualização 2026-11-29 (madrugada) — visões, produtos, blog
- **Registro de pedidos:** `docs/PEDIDOS.md` (todo pedido do proprietário, com status). Ler no início da sessão.
- **Estratégia por visão:** a home é uma coluna flexível e cada visão reordena as seções (Dev: ferramentas primeiro; Empresa: produtos primeiro; Recrutador: o João primeiro). Numeração por JS. Origem, letreiro e resumo só em Tudo/Recrutador; a esfera sai de cena no fim da capa quando a Origem está escondida.
- **Seções exclusivas:** Recrutador (por que contratar + reconhecimentos), Empresa (como trabalhamos + dúvidas), Dev (como este site foi feito), com selo da visão.
- **Produtos:** 27 no catálogo; cada página tem "Um dia de..." (dia sem/com, celular simulado, ganhos ilustrativos) em `content/scenarios.yaml`.
- **Blog** (`/blog`): 6 textos de diário (posts do LinkedIn adaptados, sem nomes de terceiros) e 3 artigos de IA; todos rascunho. Originais em `docs/referencia/linkedin-posts.md`.
- **Reconhecimentos** (`content/recognitions.yaml`): Nota 1000, Colega para Toda Hora, convite para a 5ª turma, mentoria, Alura.
- **Capa:** "Do avião ao algoritmo"; esfera em malha fechada, balões coloridos com logo, girar com mouse/arrastar.
- **Formação** refeita; cards sem inclinação (sobem e brilham); "Produtos próprios" saiu da home (foi para /projetos).
- Empresas: frase pública de cada uma (site oficial) + link; logos aguardam arquivos.

## Atualização 2026-11-29 (madrugada, 2)
- Trajetória: peças clicáveis com painel (o que fiz, o que aprendi, soft skills, prova); percurso maior para mostrar as 7.
- Novas seções: IA na AWS (parte por visão), Como eu construo (história de um pedido atravessando as camadas, com código), catálogo de soft skills com prova.
- Menino do Vaso nas experiências (case próprio + Instagram). Frase da capa: "Do vaso ao algoritmo".
- Catálogo: selos "já fiz algo assim" / "feito sob medida"; 13 ilustrações novas (nenhum produto repete animação).
- Fotos do LinkedIn no blog e nos reconhecimentos (`assets/blog/`).
- Faixa de credenciais corrigida (velocidade 7× por herdar o acelerador do letreiro).

## Atualização 2026-11-29 (madrugada, 3) — abrir negócio
- `/negocios`: 8 sistemas por ramo (depósito de bebidas, transportadora, oficina, academia, pet shop, lanchonete, loja de roupas, clínica). Conteúdo em `content/kits.yaml` (dados fictícios).
- Cada página tem "sem sistema x com sistema", módulos e uma **demonstração ao vivo** (`KitDemo.astro`): janela de app com telas, pedidos que chegam sozinhos, indicadores que sobem, avisos, estoque baixando, rota animada e conversa.
- Links: menu da visão Empresa ("Abrir negócio"), chamada na seção de empresas da home e no catálogo.
- Menu do topo: 5 itens por visão com submenus (`components/SiteHeader.astro`).
- Nexus (`features/nexus/`): 17 passos, apresentação por visão, ordem da página, dicas, "Experimente" (clica pela pessoa), destaque da seção e pontos.
- Atenção: a home é `display:flex`; todo `pin` do GSAP precisa de `pinSpacing: true`.

## Atualização 2026-11-29 — sistemas por ramo completos
- `content/kitflows.yaml`: para cada ramo, cor, tela principal (list/kanban/agenda/tickets), jornada, automações e funcionalidades.
- `KitDemo.astro` desenha a tela principal conforme o ramo; `KitStory.astro` mostra jornada, automações e funcionalidades.

## Atualização 2026-11-29 — ferramentas e auditoria
- `/ferramentas`: 17 ferramentas (7 na bancada + 10 em `MoreTools.astro`, lógica em `features/tools/devtools.ts`, 13 testes).
- Auditoria em `docs/AUDITORIA.md`: 65 páginas, 0 links quebrados, 0 vazamento no celular, 0 erros de JS.

## Atualização 2026-11-29 — GitHub
- Repositório: https://github.com/victorsitta/Portif-lio (público). Hospedagem: `docs/HOSPEDAGEM.md`.
- `docs/referencia/` fica fora do git (contém e-mail pessoal e materiais privados).
- `PUBLIC_INCLUDE_DRAFTS=true` mostra os rascunhos no build de produção.

## Atualização 2026-11-29 — galerias e SEO
- Galerias: `ShotsWall.astro` (mural de telas), `/certificacoes` com vitrine e filtros (`issuer.ts`), `/sobre` refeita.
- SEO/compartilhamento: `og.png`, favicon, metadados, `sitemap.xml`, `robots.txt`, dados estruturados; variáveis `SITE_URL` e `PUBLIC_ALLOW_INDEX`.

## Pendências do proprietário
- Logos da Draiven e da Entende.ai: salvar os arquivos em `apps/web/src/assets/logos/` (ex.: `draiven.svg`, `entende-ai.svg`) e confirmar que pode usar (a regra 4 do CLAUDE.md hoje só permite texto).
- Revisar todos os textos (estão como `status: draft` em `apps/web/src/content/*.yaml`).
- Ano de início na Draiven ("final de maio") e na Entende.ai ("21 de agosto"): editar `since` em `experiences.yaml`.
- Retrato: salvar como `apps/web/src/assets/retrato.jpg` (o recorte do peito para cima é automático).
- Certificados: PDFs em `apps/web/public/certificados/` com os nomes de `education.yaml`.
- LinkedIn: entrar no painel interno ou salvar o perfil em PDF.
- Canal de contato (formulário ou e-mail) e se o "20% → 100%" do CRM pode ser público.

## Riscos
- Biome não analisa variáveis usadas em templates `.astro` (regras desligadas nesses arquivos; tipos cobertos pelo `astro check`).
- Ainda faltam Playwright/axe, CI e orçamento de bundle (size-limit).
- Three.js (~181 KB gz) é carregado sob demanda, só na home e só com movimento ativo.
