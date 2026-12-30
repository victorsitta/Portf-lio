# Status — Beyond Code

## Foco atual — 2026-12-29

**Publicado.** Projetos à frente nas quatro visões, menos texto no Recrutador e na Empresa,
experiência em cartões compactos, formação com os 4 selos AWS, `/certificacoes` com a lista recolhida, 19 badges novos
(55 credenciais), 6 selos do Google baixados do Credly, Nexus com sugestões por visão. Detalhe em `docs/PEDIDOS.md`.
Conferido: desktop (1707 px) e celular (375 px) sem rolagem lateral nas quatro visões; `pnpm check` 0 erros; 52 + 184
testes; build 83 páginas. **Não rodado:** verificador de links, auditoria, PDF do currículo.
Correção: o currículo redesenhado de 2026-12-16 **já está publicado** (commit 43799fb); a nota abaixo ficou velha.

Decisões do proprietário em aberto: AWS e Python aparecem como "stack principal" mas a AWS só está em repositório de
estudo; tirar "Trajetória" do Recrutador (repete a história do vaso); 12 projetos sem página própria; número real da
Draiven; modelo de trabalho e tamanho do time.

**Tarde de 2026-12-29:** tudo publicado por commit + push. 18 projetos com página (7 com telas, 11 de estudo), prova
ligada a cada grupo de competências, Nexus corrigido. Check 0 erros, 52 + 184 testes, build 94 páginas, 11.061 links
sem quebra.

**Depois, no mesmo dia:** página de projeto com imagens primeiro e explicações no fim. Nexus tira dúvidas do AgroMonitor (`duvidas.yaml`). AgroMonitor em 2º nos principais (15 telas e vídeo), Menino do Vaso em um projeto só,
EcoS fora dos principais. Check 0 erros, 52 + 184 testes, build 94 páginas, 11.084 links sem quebra.

**Publicação autorizada em 2026-12-29 ("pode subir"):** VIDA+ atualizado, LoveDev Hub com página própria, PDF do currículo refeito, telas em mais 6 projetos e
README do perfil do GitHub pronto. Check 0 erros, 52 + 205 testes, build 95 páginas, 11.241 links sem quebra.
Os dois foram ao ar em 2026-12-29. Depois: README deste repositório refeito, vídeo novo do AgroMonitor e CI corrigido (testava antes do build).

**Noite de 2026-12-29, publicado ("Pode publicar tudo"):**
- README do perfil do GitHub, 4ª versão, em `docs/github-perfil/` (abrir `previa.html`).
- Visões viraram páginas: `/recrutador`, `/empresa` e `/dev`; a home é a completa. Um componente só (`home/HomePage.astro`),
  com a lista de seções de cada página. `/?para=dev` redireciona.
- Entrada em modal por cima da home, com mãozinha simulando cliques. Vem de `/entrada` depois do carregamento e o
  `robots.txt` bloqueia esse endereço. Miniaturas em `src/assets/entrada/` (refazer se o topo das páginas mudar muito).
- Bolinha do mouse vira anel vazado sobre links e menus.
Conferido: `pnpm check` 0 erros, 52 + 207 testes, build 99 páginas.

**Publicado 2026-12-29:** currículo (`/resumo` e PDF) completo como o README.

**Publicado 2026-12-29:** 5ª versão do README do perfil (minimalista, responsiva, badges do Credly e Google Skills).

## Foco anterior — 2026-12-16

**Local, ainda não publicado (aguarda OK dele):** currículo redesenhado com e-mail e telefone (exceção à regra 3, decisão dele),
ADS até dez 2024. PDF de 1 página conferido desenhado; sem CPF, RG nem endereço. E-mail/telefone não aparecem inteiros no HTML de `/resumo`.

**Publicado em 2026-12-16 (autorizado por ele: "já pode dar push"):** commit + push na `main`; a Cloudflare sobe sozinha (nada de wrangler).
Valores dos cases vindos do currículo dele: Nanomed "ajudei a gerar R$ 2.100 em vendas online em abril" (venda da empresa, não ganho dele),
Menino do Vaso "R$ 200 → R$ 5.000" (confirmado como feito dele, de volta ao currículo), Entende.ai sem número. Inglês: Básico.
PDF do currículo conferido **desenhado** (não só o texto): 1 página A4, sem telefone, e-mail nem CPF.
Pendências só dele: data de emissão do AWS AI Practitioner e do Amazon Connect.

O proprietário confirmou vínculo PJ na Entende.ai, responsabilidade individual pelo CRM e evolução de cerca de 20% a 100% em um mês. Case ampliado com cotações, localizadores, fechamento por evento, bilhetes, faturamento e ordens de pagamento. Vídeo e exemplo do painel ficaram fora a pedido do proprietário porque exibem dados reais. Currículo atualizado com projetos complementares; PDF regenerado em uma página A4.
Os cases de experiência ganharam resumo de contribuição, resultado e evidência; VIDA+ e CloudScale agora explicitam o que demonstram para recrutadores. AWS Certified AI Practitioner e Amazon Connect Fundamentals foram incluídos com os badges enviados pelo proprietário e links individuais de verificação. A data de emissão não foi informada. Alterações locais, ainda não publicadas.
O proprietário quer priorizar recrutadores. A visão Recrutador agora destaca projetos entre os motivos de contratação.

**Fechado em 2026-12-16 (11h, depois que o Codex parou por limite de uso às 01:13):** a visão Recrutador ganhou três blocos
(`features/portfolio/home/ForRecruiters.astro`): "IA aplicada, sem misturar" (assistente do Hub em produção × protótipos CloudScale e agente RAG no n8n),
"O que cada credencial comprova" (4 credenciais AWS, com o aviso de que credencial não é experiência de entrega) e "A stack, com contexto"
(TypeScript, Node.js, Python, React, AWS, Docker ligados aos cases por `tech-usage.ts`, nada digitado à mão).
Currículo (`pages/resumo.astro`): cabeçalho sem Credly duplicado, "Ver contexto" na linha do resumo, Idiomas dentro de Competências.
**PDF regenerado nesta máquina: 1 página A4, sem telefone, e-mail nem CPF** (conferido por extração de texto).
Corrigido: o cartão "Full stack de verdade" e a FAQ citavam RAG/Gemini/LangChain no assistente da Entende.ai; voltou ao "só por cima" decidido em 2026-11-30.
`pnpm check` 0 erros (3 avisos antigos de `!important` em `global.css`), 52 + 184 testes, build 83 páginas, 9.569 links sem quebra.
Conferido no site local (1024 px): os blocos aparecem e não há rolagem lateral. **Não conferido:** celular (375 px), auditoria completa (`pnpm --filter @beyond/web auditoria`), leitura visual do PDF (sem leitor de PDF aqui). **Nada publicado, sem commit.**
Próximos passos: revisar o PDF olhando a folha e, se o proprietário aprovar, commit + push (regra 7).

**Segunda passada (2026-12-16, 12h) — leitura como recrutador, líder técnico e RH:**
- Ilustração e limite do assistente da Entende.ai corrigidos para o "só por cima" (sem RAG/Gemini/"aprende com cada erro").
- Visão Recrutador: 37.500 → ~29.000 px. `#como-construo` agora só na visão Dev (menu e FAQ apontam para `/?para=dev#como-construo`);
  Competências recolhe 43 itens estudados (serviços AWS, IA generativa, IA na nuvem) em "Estudado e certificado, ainda sem uso em produção".
- Novo bloco `#qualidade` ("Qualidade, medida"), com menu "Provas > Qualidade medida". Números **digitados** em `ForRecruiters.astro` (`quality`).
- Cartão "Resultado" dos cases sem número diz que o volume é da empresa; `since` da Entende.ai = "agosto de 2026".
- Blocos novos no celular: faixa que desliza (qualidade, credenciais) e "Ver mais" (stack). 375 px sem rolagem lateral.
- Auditoria de 2026-12-16 em `docs/auditoria/2026-12-16.md`: 0 violações axe nas 11 páginas, LCP 188–944 ms, 0 erros de console, teclado e erros de entrada ok.
  (O script sai com erro por causa dos dois itens conhecidos de /ferramentas, já explicados no relatório.)
- `pnpm check` 0 erros, 52 + 184 testes, build 83 páginas, 9.733 links sem quebra. **Nada publicado, sem commit.**
- **Só o proprietário resolve:** um número real da Draiven e da Nanomed, datas de emissão de dois badges, modelo de trabalho, tamanho do time.

> Leia este arquivo no começo de cada sessão. Atualize no fim.

**Última atualização:** 2026-12-16
**Fase atual:** site no ar (https://portif-lio.joaositta28.workers.dev), 67 páginas com rascunhos, Worker com testador de webhook
**Próxima ação:** proprietário responde as perguntas abertas de `REVISAO-CRITICA.md` (preço, suporte, depoimentos,
Docker, contexto do CRM, modelo de trabalho), liga `PUBLIC_ALLOW_INDEX=true` e revisa os textos. Do meu lado:
mais demos no `/laboratorio`, catálogo agrupado por problema, páginas de projeto com problema/papel/decisões,
Playwright e Lighthouse.

- A capa de escolha de perfil agora usa rolagem nativa mesmo com o Lenis pausado. Correção local, aguardando publicação.

## Rodada de 2026-11-30 (plano do Nexus com voz)
- Pedido: o Nexus falar, narrar o tour e responder por atalho em qualquer página; econômico e acertivo.
- Pesquisa feita (documentação oficial da OpenAI + relatos reais na internet, leitura sem janela):
  `gpt-6-luna` e `gpt-6.1-terra` são de texto e não falam; quem fala é `gpt-realtime-2.1-mini`
  (US$ 10/20 por 1M de tokens de áudio, chave efêmera, ferramentas) ou `gpt-live-1.1` (US$ 0,05/min).
- Plano completo em `docs/NEXUS-VOZ.md`: 3 camadas (MP3 pré-gerado do tour = custo zero; voz do navegador
  como reserva; conversa ao vivo atrás de clique, push-to-talk e teto de minutos), atalhos, o que o agente
  deveria fazer para recrutador/empresa/dev, 10 ajustes vindos do que deu errado para outras pessoas.
- **Nada implementado, nada gasto, nada publicado.**
- **Decisão do proprietário: voz fora.** O Nexus fica só em texto. `docs/NEXUS-VOZ.md` fica arquivado como plano.
- Em vez disso: `docs/NEXUS-COMPLETO.md` — o que falta no agente para ficar completo com a IA que já temos
  (12 lacunas, A a L), uma seção sobre respostas que não pareçam de robô (com verificação automática de estilo)
  e 11 ideias novas. Minha ordem: estilo primeiro, depois `ler_codigo`, depois inglês + atalho + levar a
  conversa, depois "cole a vaga". Esperando o proprietário escolher.

## No ar desde 2026-11-30 (commit c0110b1)
- Publicação: commit + push em `main` (github.com/victorsitta/Portf-lio) e a Cloudflare publica sozinha.
  Nunca `wrangler deploy` desta máquina (regra 7 do CLAUDE.md).
- No ar: Nexus com a voz do João, modo consultor, cotação pelo WhatsApp, panorama das empresas, convite aos 5 s.
- O proprietário vai fazer as perguntas de teste ele mesmo.

## Rodada de 2026-11-30 (voz do João, modo consultor, cotação)
- `voz.yaml` ligado (só público; pessoal só quando perguntam), cartão de citação, modo consultor para empresas,
  pedido de cotação pronto no WhatsApp da seção Contato. 45 + 184 testes, `pnpm check` limpo. **Não está no ar.**
- Não testado com a IA de verdade (gasta): só com modelo falso e conversa salva.

## Nexus: documento único
- `docs/NEXUS-ESPEC.md` é a especificação que vale (o que faz, o que falta em ordem, regras, pendências).

## Rodada de 2026-11-30 (Nexus mais humano e mais fundo — implementado)
- Feito no motor (`apps/edge/src/nexus/flow.ts`): resposta curta por padrão e até 250 palavras quando pedem
  detalhe; regras contra tique de robô e de propaganda com fato; 4 rodadas e 6 turnos no pesquisador.
- Limites em `wrangler.jsonc`: 600/dia no site, 120/dia e 14/min por pessoa, 900 tokens. **Não está no ar.**
- Testes: 38 Worker + 172 site, `pnpm check` limpo.
- Recomendação do agente ideal na seção 0 de `docs/NEXUS-EM-NOME-DO-JOAO.md`.
- Entrevista rodada 1 respondida: `voz.yaml` com 12 entradas (9 públicas depois da revisão, 3 pendentes de
  decisão: família/noiva e o detalhe do assistente do Hub da Entende.ai). Ainda não ligado ao Nexus.
- **Próxima ação:** proprietário responde a rodada 2 e as 3 decisões; depois ligar `voz.yaml` no Nexus com
  o cartão de citação, trecho da fonte, `ler_codigo` e "cole a vaga".

## Rodada de 2026-11-30 (o Nexus falando em nome do João)
- `docs/NEXUS-EM-NOME-DO-JOAO.md`: por que ele soa artificial hoje (nenhuma frase dele foi escrita pelo
  proprietário), os três arquivos de conteúdo que resolvem isso (`voz.yaml`, `opinioes.yaml`,
  `historias.yaml`), as regras de propaganda com evidência em vez de elogio, o que muda no motor para
  aprofundar (dois níveis de resposta, página inteira antes do detalhe, 5 rodadas, revisor antes de enviar)
  e o ciclo do recado.
- **Próxima ação do proprietário: responder as 50 perguntas da seção 7.** Sem as palavras dele, o resto é
  maquiagem. Nada implementado ainda.

## Rodada de 2026-11-30 (tudo pela IA, PDF, segurança)
- Nexus: agente com ferramentas (`gpt-6-luna` pesquisa, `gpt-6.1-terra` responde); fora do tema e diagnóstico
  também pela IA (`registrar_diagnostico` → resumo + soluções no cartão). Plano B local só se a IA estiver fora.
- Corrigido no ar: ficha de acesso recusada sem Origin (`requestOrigin` em `guard.ts`).
- Currículo: `@page` sem margem e respiro em `.cv` (PDF não sai mais cortado/escuro); `<main>` duplicado removido.
- Segurança conferida: chave só no Worker (segredo), ficha assinada 30 min presa ao visitante, só navegador e
  só o próprio site, limites 10/min e 80/dia por pessoa, 30/min e 400/dia no total, CSP + cabeçalhos, sem source
  maps nem segredos no build, nada de conversa guardado. Limite de gasto na OpenAI definido pelo proprietário.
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

## Rodada de 2026-11-30 (plano mestre de refatoração — P0)
- Plano do proprietário copiado para `docs/referencia/plano-refatoracao-2026-11-30.md` e anotado em `PEDIDOS.md`.
- Diagnóstico em `docs/DIAGNOSTICO-REFATORACAO.md`: inventário conferido (23 seções na home, 4 visões,
  19 projetos, 27 soluções, 8 kits, 16 recomendações, 7 fases, 14 credenciais conquistadas), o que o plano
  já encontra pronto, e a lista de conflitos com pedidos anteriores do proprietário.
- Baseline: `pnpm check` 0 erros (150 arquivos), `pnpm test` 169 (site) + 34 (Worker) passando.
- **Nada de código mudou.** P1–P4 aguardam a decisão do proprietário sobre os conflitos.

## Rodada de 2026-11-30 (credibilidade e hero)
- Cases no padrão de 10 pontos: novo bloco `case` em `content.config.ts` + `features/portfolio/CaseStudy.astro`,
  renderizado em `/experience/[slug]` antes das capacidades, com índice "O case" na lateral.
  Preenchido para Entende.ai, Draiven, Nanomed e Menino do Vaso — só com o que é verificável; o que depende
  do proprietário ficou como comentário no YAML, fora do site.
- Hero: saiu o segundo seletor de visão (ficava logo abaixo do menu do topo) e saíram os 4 contadores.
  Entraram a graduação em ADS e a AWS Certified Cloud Practitioner, lidas de `education.yaml`.
  O "Copiar link desta visão" foi para o menu do topo, ao lado do seletor.
- Conferido no local (1440 px e 375 px): home nas visões Tudo e Recrutador, `/experience/entende-ai`
  e `/experience/draiven`.

## Rodada de 2026-11-30 (home enxuta e hero de portfólio)
- Home "Tudo": 18 → 9 seções (topo, origem, resumo, engenharia, código, formação, competências,
  explorar, contato). Mecanismo novo `data-deep` em `global.css`: a seção some só em "Tudo" e continua
  inteira na visão que pede por ela. Marcadas: kit-dev, letreiro, trajetória, como-construo, ia-aws,
  guias, onde-usei, bancada, laboratório e empresas.
- Nova seção `Explore.astro` ("Daqui em diante", só em "Tudo"): 12 caminhos em três colunas, cada um
  para a página dedicada ou para a visão que mostra a seção inteira (`/?para=dev#como-construo`).
- Links corrigidos para o que saiu de "Tudo": menu do topo, `lib/site-map.ts` (busca e Nexus) e
  `features/nexus/agent.ts`. O passeio do Nexus já se adapta sozinho (só seções visíveis).
- Hero: assinatura "Do vaso ao algoritmo", retrato + nome + cargo, a frase grande, "onde estou hoje"
  lido de `experiences.yaml` com link para cada case, duas ações e as credenciais numa linha.
- Conferido no local a 1440 px e 375 px nas quatro visões. `pnpm check` 0 erros, `pnpm test` 169 + 34,
  `pnpm build` 83 páginas.

## Rodada de 2026-11-30 (projetos, visões e correção do fluxo)
- Projetos: `featured` passou de 13 para **6 destaques**, só os que têm página própria e tela real
  (plataforma de lojas, CloudScale, agente RAG no n8n, VIDA+, EcoS, Renda Visível). Os outros 13
  continuam inteiros no arquivo de /projetos, com filtro. A home virou "Trabalhos selecionados":
  três em linha larga, três em cartão, e o trilho "Mais projetos" saiu (o arquivo é /projetos).
- Fluxo "Do formulário ao WhatsApp" parava na Validação: a régua da animação era a seção inteira
  (que segue com o catálogo embaixo). Agora a régua é o próprio desenho (`[data-business-flow]`),
  e a mensagem chega ao WhatsApp enquanto o fluxo ainda está na tela.
- Hero por visão: assinatura e frase grande mudam com quem está vendo
  (Tudo/Recrutador "ideias viram sistemas que funcionam"; Empresa "seu processo vira sistema";
  Dev "sistemas que não caem"), com a linha de serviços na visão Empresa e a de stack na visão Dev.
  "Onde estou hoje" e as credenciais só em Tudo e Recrutador.
- Estrutura de cada jornada revista com olhar de RH, empresa e dev sênior:
  - Recrutador (14 → 12): competências logo depois de "onde usei"; guias e IA na AWS saíram
    (são conteúdo, não sinal de contratação) e continuam nas visões Empresa e Dev.
  - Empresa: a prova (experiência) subiu para antes do conteúdo sobre IA.
  - Dev: projetos subiram para logo depois do laboratório; experiência continua no fim.

## Rodada de 2026-11-30 (páginas de projeto)
- `showcases.yaml` ganhou contexto honesto: `stage` (produção/protótipo/estudo), `context` (de onde veio),
  `problem`, `decisions` (escolha, por que, o que custa) e `limits` ("o que este projeto não é").
- Novo `features/portfolio/ProjectContext.astro`, renderizado em `/projetos/[slug]` logo depois do
  cabeçalho; o estado também aparece no topo da página.
- Preenchidos os seis destaques: plataforma de lojas (produção), CloudScale, agente RAG no n8n, VIDA+,
  EcoS e Renda Visível. Cada um diz o que não é (demonstração, projeto de curso, proposta de programa).
- ❓ Pendente do proprietário: qual foi o papel dele no time do VIDA+ (a página não afirma nenhum).
- Corrigido: o botão de negócio mandava sempre "Loja online com a minha plataforma" para o contato,
  em qualquer projeto; agora manda o nome do projeto aberto.
- `pnpm check` 0 erros, `pnpm test` 169 + 34, `pnpm build` 83 páginas.

## VIDA+ (informado pelo proprietário em 2026-11-30)
- Um time de enfermagem de Carazinho (RS) procurava voluntários para o TCC. O proprietário se
  voluntariou e **desenvolveu a plataforma inteira sozinho**; o time entrou com o conhecimento da
  área de saúde. Papel na página: "Desenvolvi a plataforma inteira (voluntário)".

## Rodada de 2026-11-30 (as cinco frentes do catálogo)
- As 27 soluções tinham nove rótulos soltos ("Operação" com nove, "Gestão", "Impacto" e
  "Integrações" com uma cada). Agora são as cinco frentes do plano: CRM e gestão comercial (9),
  Automação de processos (6), Integração de sistemas (3), Sistemas e lojas virtuais (7), IA aplicada (2).
- `features/portfolio/categories.ts` guarda a lista e o benefício de cada frente (em uma frase, sem
  jargão); `content.config.ts` importa de lá e o campo `category` virou enum — não dispersa de novo.
- `/solucoes`: bloco "Tudo isso cabe em cinco frentes" antes do "Comece pelo seu problema".
  A navegação principal continua sendo pelo problema do cliente; a frente responde "o que isso é".
- Home (visão Empresa): as cinco frentes no lugar da amostra de seis cartões.
- `categories.test.ts`: toda solução cai numa frente, nenhuma frente fica vazia, a soma bate com o
  catálogo e todo benefício está escrito. 172 testes no site + 34 no Worker.

## Rodada de 2026-11-30 (medição e correções de acessibilidade)
- Novo `apps/web/scripts/auditoria.mjs` (`pnpm --filter @beyond/web auditoria`): roda **nesta máquina**,
  com o Edge sem janela, sobre o `dist`. Mede LCP, CLS, TTFB, peso, requisições, axe-core (WCAG 2.2 AA),
  erros de console e âncoras sem destino em 11 páginas, e executa 5 fluxos críticos. Sem dependência nova:
  usa o Edge que já existe e o axe-core que já estava no projeto. Relatório em `docs/auditoria/<data>.md`.
- Medição com `prefers-reduced-motion: reduce`: sem isso o axe lê a cor de elementos no meio da animação
  e acusa 50+ falhas de contraste que não existem com a página parada.
- Baseline: LCP de 184 a 400 ms, CLS até 0,028, páginas de 458 KB a 1,4 MB. Metas do plano (LCP 2,5 s,
  CLS 0,1) folgadas. INP não é medido aqui: depende de interação de gente de verdade.
- Acessibilidade: de 54 violações em uma página para **0 em todas as 11**. Corrigidos:
  - `role="listbox"` com `<li>` e botões dentro (IA na AWS) → lista simples.
  - Nome acessível que não contém o texto visível: busca, Nexus, vitrine de projetos e telas ampliáveis.
  - Blocos de código que rolam para o lado sem acesso por teclado → `tabindex` e rótulo.
  - Contraste: endereço da moldura dos projetos, detalhe das credenciais no topo e `--subtle` do currículo
    (4,2:1 → 5,2:1); alvos de toque pequenos no cabeçalho do currículo.
- **Achado importante:** o simulador "Sistemas que não caem · Ep. 1" só existia na home da visão Dev, e o
  link "Engineering Lab" de "Daqui em diante" prometia simuladores em `/laboratorio`, onde ele não estava.
  Agora o simulador também mora em `/laboratorio`.
- Fluxos críticos passando: trocar de visão reordena a home, validador de JSON aponta linha e coluna,
  simulador de retries muda o placar, busca rápida acha, Nexus abre.

## Rodada de 2026-11-30 (varredura: tudo responde mesmo?)
Pedido do proprietário: "o sistema ao vivo tem que funcionar mesmo... precisa impressionar".
A auditoria ganhou uma **varredura**: em 12 páginas ela clica em todo botão, aba e caixa e digita em
todo campo, e aponta o que não reage. Resultado final: 0 controles mudos nas 12 páginas (as duas
exceções de /ferramentas estão explicadas no relatório, em "Conhecidos e esperados").

Bugs reais encontrados e corrigidos:
- **Setas das recomendações não andavam** (/sobre e home): a faixa tem `scroll-behavior: smooth` e a
  rolagem suave da página (Lenis) cancelava o movimento — clicar não fazia nada. Agora a conta é feita
  na mão, com volta de segurança em 450 ms desligando o "smooth", e as setas apagam nas pontas.
- **"↻ sortear" do simulador de retries parecia quebrado**: em estratégias sem jitter (sem espera e
  backoff puro) a semente não muda nada. O botão agora fica apagado nessas, com o motivo no título.
- **O simulador do Ep. 1 não rodava no `render()` inicial**: o estado do botão só acertava depois do
  primeiro clique em outra coisa.
- A varredura também mostrou o que **não** era bug: exemplo já carregado no cliente HTTP, controle que
  já estava ligado, e `/api/*` do Worker respondendo 404 na medição estática. Está tudo dito no relatório.

Afinação do detector (para não acusar o site à toa): fecha a capa de boas-vindas antes de varrer,
ignora controle já ligado e "voltar ao topo", enxerga rolagem de elementos e posição da página, e
espera 520 ms (a volta de segurança do trilho leva 450 ms).

## Rodada de 2026-11-30 (painel do Nexus enxuto)
Pedido do proprietário: "dá uma melhorada na cara do chat, tem muita informação ali de atalhos;
talvez otimizar num único botão, três pontinhos" e "não queria essa barra de rolagem de tanto atalho:
rolagem só se tiver bastante mensagem".
- O cabeçalho tinha três ícones (tour, nova conversa, fechar) e havia mais uma fileira fixa de três
  atalhos em cima do campo de escrever. Agora há **um menu de três pontinhos** com tudo:
  orçamento, falar com o João, baixar o currículo, tour guiado, nova conversa e privacidade.
  Abre no clique, fecha no Esc, no clique fora e ao escolher um item.
- Saiu o selo "assistente" ao lado do nome e o rodapé virou uma linha só
  ("Respostas a partir do portfólio"); o aviso de Enter/Shift+Enter saiu.
- Sugestões de 4 para 3 e espaçamentos menores: a tela de boas-vindas **cabe sem barra de rolagem**
  (sobra 0 px a 1440×900 e a 1440×760). A rolagem volta a significar "a conversa está longa".
- **Bug corrigido:** trocar a visão dentro do Nexus reorganizava a página, mas o seletor do topo
  continuava marcando a visão anterior. `bindLensControls` não ouvia `onLensChange` — agora ouve,
  e isso vale para qualquer lugar que troque a visão.

## Rodada de 2026-11-30 (simulações por ramo: parecer real)
Continuação do pedido "tudo precisa parecer real, não só as telas básicas".
- **Clínica · cena do topo**: era uma grade de blocos vazios, cara de rascunho. Virou uma agenda de
  verdade: colunas por quem atende (Dra. Ana, Dr. Luiz, Sala 3), horários, paciente e tipo de
  atendimento em cada bloco, e o horário que desmarca volta preenchido com quem estava na lista de
  espera. Nomes fictícios, como o resto da demonstração.
- **Painel da agenda**: `view: agenda` era desenhado com o mesmo componente do `kanban` — clínica,
  academia e pet shop mostravam colunas iguais às da oficina e da transportadora. Agora a agenda tem
  painel próprio: linha do dia, horário à esquerda, consulta, serviço e status que anda
  (agendada → em atendimento → concluída). O encaixe que chega entra como "agora".
- **Armadilha do Astro**: o item que chega é criado por JavaScript e não recebe o atributo de escopo
  do estilo, então nascia sem o visual da agenda. As regras da agenda passaram a ser `:global`.
- Os oito ramos continuam com cena de topo própria (a do pet shop é um cachorro na banheira, a da
  academia é a barra com o gráfico). O que se repetia era o painel; agora são quatro desenhos
  diferentes (lista, comandas, quadro e agenda) para oito ramos.

## Rodada de 2026-11-30 (varredura das simulações, parte 2)
Conferido um a um, no navegador, com as animações pausadas em pontos do laço:
- **8 cenas de ramo**: todas com rótulo de verdade (10 a 14 textos cada; a clínica, refeita, tem 42).
  A da transportadora tinha só três ✓ na rota: agora as paradas têm bairro e horário
  (Centro 09:40, Vila Nova 10:25, Jd. Paulista 11:10) e a rota se identifica
  ("Rota 07 · 3 paradas · veículo 03"). O rótulo da terceira parada desce, para não bater no
  comprovante que aparece no topo.
- **7 demos do laboratório** (limitador, breaker, cache, hash, RAG, encurtador, idempotência):
  todos respondem. O encurtador parecia mudo num teste automático porque a mensagem dele só aparece
  depois de ~1,5 s (o caminho do clique passa por cinco saltos antes de concluir) — com a espera
  certa, ele mostra "Achou no cache" ou "Link frio: foi até o banco".
- **/whatsapp**: as três abas funcionam (trocar de template muda a prévia e o corpo do POST; trocar o
  status muda o payload do webhook). O que não reagia nos testes era o botão "copiar", como esperado.
- **Home da visão Dev**: "Como eu construo", "IA na AWS" e a bancada respondem. O Base64 aceita acento
  e emoji ("João 🇧🇷 teste" → `Sm/Do28g8J+Hp/Cfh7cgdGVzdGU=`) e recusa texto que não é base64 com
  a explicação certa.
Conclusão da varredura: não há simulação parada ou vazia no site. Os dois ajustes desta parte foram a
rota da transportadora e (na parte 1) a agenda e a cena da clínica.

## Rodada de 2026-11-30 (revisão dos textos do blog)
Os nove textos lidos um a um (seis do diário, três artigos de IA).
- **Duplicação com o guia**: "Um agente de IA no Telegram com n8n" repetia o guia 04 (as peças do
  agente) e "RAG na prática" repetia o guia 05. Os dois passaram a mandar o passo a passo para o guia
  e ficar com o que é só deles: a experiência. O do n8n ganhou o aprendizado real do projeto (o agente
  tinha base vetorial e MySQL como ferramentas, e às vezes escolhia a errada).
- **Datas**: dois textos tinham `date: "2026"`, que saía solto ao lado do título enquanto os outros
  sete não tinham data nenhuma. Tirei as duas, seguindo a regra do próprio esquema
  ("vazio se a data não foi confirmada"). **Decidido em 2026-11-30: o blog fica sem data.**
  O proprietário não lembra, e `docs/referencia/linkedin-posts.md` também não tem (só "no dia 21" e
  "no dia 20", sem mês nem ano). Não inventar data: se um dia ele consultar o LinkedIn, o campo
  `date` aceita texto livre ("abr 2026") e os nove podem ser preenchidos.
- **Estado**: os nove passaram de `draft` para `review` — revisados por mim; publicar é decisão do
  proprietário (`published`). Lembrando que o site no ar mostra rascunho e revisão por decisão dele.
- Conferido: nenhum nome de terceiro (o mentor e as colegas aparecem sem nome), nenhum dado pessoal,
  e os cinco links internos dos textos levam a páginas que existem.

### ❓ Duas coisas para o proprietário conferir
1. ✅ **EcoS** (respondido em 2026-11-30): tinha chatbot e feed mesmo. Quem estava incompleta era a
   página do projeto — as telas capturadas não mostravam essas partes. Chatbot, feed, jogos
   educativos e denúncia por foto entraram na descrição e nos destaques do projeto.
2. ✅ **AMA** (respondido em 2026-11-30): Associação Meninos do Aracy, a ONG que apoiava os alunos no
   Transforme-se. A sigla passou a vir explicada no texto dos prêmios.

## Rodada de 2026-11-30 (Docker, o assistente da Entende.ai e Preço e suporte)
Três respostas do proprietário viraram site:
- **Docker** (pendência aberta desde a revisão crítica): ele usa para subir o ambiente local — imagens
  e contêineres para rodar o projeto na máquina e testar antes de produção — nos projetos da
  Entende.ai, no VIDA+ e na plataforma de lojas. Docker entrou nas três stacks, então agora aparece em
  "onde usei cada tecnologia" com lastro, em vez de ser uma palavra solta na lista de competências.
  A pergunta do FAQ deixou de dizer só "usa, sim" e passou a dizer para quê.
- **O assistente da Entende.ai**: o proprietário informou que criou o assistente, hoje um dos
  principais produtos da empresa. O case deixou de dizer "participei do agente de IA" e passou a
  "criei o assistente de IA do Hub, hoje um dos principais produtos da empresa".
  **Só por cima**: o `PEDIDOS.md` registra a decisão dele, vinda de outra sessão, de não entrar em
  como o assistente funciona. A primeira versão que escrevi citava RAG e grafo de passos; tirei as
  duas linhas (o card e a lista "a minha parte"). O arquivo deste projeto é editado por mais de uma
  sessão ao mesmo tempo — ler `PEDIDOS.md` antes de mexer em conteúdo de empresa não é opcional.
- **Preço e suporte** (`features/portfolio/PriceSupport.astro`): nova seção em /solucoes e na visão
  Empresa, logo depois de "Como trabalhamos". Responde como o valor é fechado (diagnóstico → escopo e
  valor por escrito → começa depois do aceite), o que entra no valor, o que o cliente paga direto ao
  fornecedor (API da Meta, hospedagem, IA por uso — sem acréscimo), o que acontece depois da entrega
  e o que faz o preço variar. Está no menu da visão Empresa, no "Daqui em diante" e na busca.
  **Nenhum valor foi inventado**: a regra do projeto proíbe prometer preço ou SLA sem definição.

### ❓ Para o proprietário definir (a seção já tem o lugar pronto)
1. **Período de acompanhamento depois da entrega** — hoje está "combinado no contrato". Sugestão:
   30 dias para corrigir defeito do que foi entregue.
2. **Plano de suporte mensal** — existe? O que cobre (correções, pequenos ajustes, tempo de resposta)?
3. **Faixa de preço** — mostrar ou não. Hoje a seção explica o método e não mostra valor; mostrar uma
   faixa ("a partir de R$ X") filtra quem não tem orçamento, mas prende você a um número.

## Rodada de 2026-11-30 (links e critérios de aceite)
- Novo `apps/web/scripts/links.mjs` (`pnpm --filter @beyond/web links`): confere todo href interno do
  build — página, arquivo ou âncora — e sai com erro se achar link quebrado.
  **9.544 links em 83 páginas, nenhum quebrado.** (A primeira versão do script acusou 30 links falsos
  porque tratava `?para=empresa` como parte do caminho; corrigido antes de acusar o site.)
- Novo `docs/ACEITE.md`: os dez critérios de aceite do plano respondidos um a um, com a evidência de
  cada resposta. Oito ✅, um ✅ com ressalva (o "poucos segundos" é julgamento humano) e um 🔶 parcial
  (teclado inteiro, leitor de tela e estados de erro de cada ferramenta não foram medidos).

## Rodada de 2026-11-30 (critério 9 fechado: teclado e estados de erro)
- A auditoria ganhou dois testes: **teclado** (aperta Tab de verdade pelo protocolo do navegador, até
  70 paradas por página, e confere indicador de foco, `tabindex` positivo e se o foco chega ao
  conteúdo) e **estados de erro** (entrada inválida em cinco ferramentas tem de virar mensagem).
- Resultado: 4 páginas sem nenhuma parada sem indicador, sem `tabindex` positivo, primeira parada é
  "Pular para o conteúdo"; as cinco ferramentas respondem com mensagem de erro.
- **Dois defeitos eram dos meus testes, não do site:** (1) procurar só `outline`/`box-shadow` acusava
  os campos das ferramentas, que marcam o foco mudando a borda — agora o teste compara o elemento com
  um gêmeo sem foco, que é como o olho compara; (2) o Base64 começa em "Codificar", onde todo texto é
  válido — o teste passou a pedir "Decodificar" antes.
- **Melhoria real:** os campos das ferramentas ganharam `focus-visible:ring-2`, para o foco não
  depender de 1px de borda.
- ⚠️ **Corrida entre sessões:** uma medição acusou 14 imagens 404 em /projetos. Os arquivos existiam;
  a outra sessão estava reconstruindo o `dist` durante a leitura. Repetindo a auditoria, limpo.
  Se aparecer 404 de `/_astro/*`, conferir se há build rodando antes de sair consertando.
- `docs/ACEITE.md`: critério 9 fechado. Dos dez, nove ✅ e um ✅ com ressalva (o "poucos segundos").
