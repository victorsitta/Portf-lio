# Changelog

## 2026-12-29 — README do perfil, 5ª versão

- Currículo (`/resumo` e PDF) tão completo quanto o README: título com automação, agentes de IA e 2x AWS Certified; AgroMonitor e agentes nos projetos; competências em 6 áreas; prêmios do Transforme-se; Google Cloud Skill Badges e Imersão Alura/ONE nas credenciais. Uma página.
- README do GitHub minimalista e responsivo: stack principal em destaque, tecnologias por área, projetos em coluna com tela real, badges do Credly e do Google Skills (25 baixadas, 6 à vista). Publicado em victorsitta/victorsitta (6e32180).

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Publicado por commit + push na `main`.

### Alterado — 2026-12-29 (uma página por visão)
- Recrutador, Empresa e Dev são páginas próprias, com título, descrição e só as suas seções no HTML; links `?para=` redirecionam.
- A escolha de visão é um modal sobre a home completa, com demonstração animada, fora do HTML da home e bloqueado no robots.
- Cursor: anel vazado sobre links e menus, no lugar do círculo que cobria o texto.
- Rolagem suave também em links como `/dev#kit-dev` quando a pessoa já está em `/dev`.

### Melhorado — 2026-12-29 (projetos à frente, menos texto, certificados)
- Projetos sobem para depois do resumo (Recrutador, Tudo), entram na visão Empresa e ganham "Abrir o site" e "Ver telas".
- Visão Recrutador sem os quatro blocos de texto; experiência em cartões compactos; "Por que me contratar" em 4 cartões;
  linha do tempo com o atual em cima; espaçamento das seções menor.
- Formação: 4 selos AWS na home; `/certificacoes` com destaques, mural e lista recolhida por tipo.
- 16 badges do Google e 3 da Anthropic cadastrados; datas da AWS AI Practitioner e do Amazon Connect; 6 selos do Google.
- Nexus: sugestões por visão e 3 respostas novas.

### Adicionado — 2026-12-29 (projetos completos)
- Página própria para 8 projetos de estudo (problema, funcionalidades, passo a passo, decisões e limites), a partir do README.
- Página de projeto funciona sem telas; mais 3 páginas a partir do código (reconhecimento facial, sistema bancário, relógio).
- Link "Prova" em cada grupo de competências.

### Alterado — 2026-12-29 (AgroMonitor)
- Página de projeto: imagens primeiro, texto no fim, telas em grade; título não corta mais g, p e y.
- Nexus responde dúvidas do AgroMonitor (`duvidas.yaml`), sem misturar com as perguntas gerais.
- AgroMonitor entre os principais, com telas e vídeo; página de projeto aceita vídeo.
- Loja do Menino do Vaso e plataforma de e-commerce em um projeto só, com redirecionamento do endereço antigo.
- EcoS sai dos principais e continua na lista completa.

### Adicionado — 2026-12-29 (LoveDev Hub e VIDA+)
- Página do LoveDev Hub com 8 telas; VIDA+ com 15 telas, textos e stack atuais; duas respostas novas no Nexus.
- Telas nas páginas de CloudScale, TCC na AWS, LangGraph, PneumoLogic, Nuvem de Markov e Bayesian.
- Cartões da home em 2 colunas quando são quatro. README do perfil do GitHub em `docs/github-perfil/`.
- README do repositório refeito, com telas. Vídeo novo do AgroMonitor.

### Corrigido — 2026-12-29
- CI falhava porque testava antes do build.
- LangGraph: o supervisor é uma regra, não o modelo. TCC: não está publicado na AWS.
- Moldura das telas passava da margem no celular.
- VIDA+ não usa Edge Functions nem mostra tempo estimado na fila.
- Nexus: duas perguntas respondiam errado. Link de código quebrado do painel n8n removido.
- Links de verificação da AWS AI Practitioner e do Amazon Connect estavam trocados.
- Exemplo de código de idempotência em "Como eu construo"; contagens de testes e ferramentas na visão Dev.

### Adicionado — 2026-12-16 (visão Recrutador e currículo)
- Visão Recrutador: "IA aplicada, sem misturar" (assistente do Hub em produção × protótipos CloudScale e agente RAG),
  "O que cada credencial comprova" (AWS Cloud Practitioner, AI Practitioner, re/Start e Amazon Connect Fundamentals) e
  "A stack, com contexto" (tecnologias principais ligadas aos cases, calculadas das stacks).
- Currículo: projetos principais com links, portfólio, LinkedIn, GitHub e Credly no cabeçalho, quatro credenciais com
  link de verificação. PDF regenerado em 1 página A4 (Idiomas passou para Competências; Credly não repete).
- Formatação dos arquivos que o Codex deixou fora do padrão (`resumo.astro`, `ProjectContext.astro`).

### Melhorado — 2026-12-16 (leitura como recrutador)
- Novo bloco "Qualidade, medida" na visão Recrutador (testes, acessibilidade, links, LCP) e item "Qualidade medida" no menu.
- Visão Recrutador mais curta: "Como eu construo" só na visão Dev; Competências recolhe os itens estudados e ainda sem uso em produção.
- "A stack, com contexto": no máximo 4 lugares por tecnologia, trabalho primeiro.
- Celular: faixa que desliza nas credenciais e nas medidas, "Ver mais" na stack.
- Cartão "Resultado" dos cases sem número deixa de apontar para o case e diz que o volume é da empresa.
- Início da Entende.ai passou de "21 de agosto de 2026" para "agosto de 2026", como as outras datas.
- Auditoria local de 2026-12-16 (`docs/auditoria/2026-12-16.md`).
- Currículo: nome de cada empresa com site aprovado vira link (Entende.ai, Draiven, Menino do Vaso).
- Currículo redesenhado (1 página): experiência após o resumo, tópicos por empresa, datas à direita, links dos projetos
  na linha do título, Transforme-se na formação; e-mail e telefone no cabeçalho (montados no navegador, decisão do
  proprietário). Fim do ADS corrigido para dez 2024.
- Inglês passou de "profissional limitado" para "básico" (site, FAQ, competências e currículo).
- Currículo: Menino do Vaso com "de R$ 200 para R$ 5.000" (confirmado pelo proprietário); R$ sem quebra de linha; PDF
  regenerado e conferido desenhado, 1 página.
- Nanomed: "Ajudei a gerar R$ 2.100 em vendas online em abril de 2026" (do currículo do proprietário), dito como
  faturamento da empresa e não ganho dele, no case e no currículo; PDF regenerado, 1 página.
- Draiven e Nanomed ganharam "Resultado": contagem do que o case descreve (4 frentes de automação; 5 canais de venda
  ligados ao ERP), rotulada como contagem, não como medida.

### Corrigido — 2026-12-16
- A ilustração do assistente da Entende.ai mostrava "Busca (RAG)", "Gemini" e "aprende com cada erro", e o limite do
  case citava "documentos indexados"; agora é "Dúvida, Assistente, Resposta, Quem usa", só por cima.
- O cartão "Full stack de verdade" e a FAQ citavam RAG, Gemini e LangChain no assistente da Entende.ai; agora dizem só
  o que foi decidido (criou o assistente, um dos principais produtos). Nada publicado.

### Corrigido — 2026-11-30
- A capa de escolha de perfil permite rolar até a última opção em telas pequenas.

### Melhorado — 2026-11-30 (Nexus conversa sobre as empresas e convida aos 5 s)
- Respostas sobre Entende.ai, Draiven, Nanomed e Menino do Vaso: panorama conversado (papel, o que fez,
  resultado), em vez de um número solto. O pesquisador lê a página da experiência antes de responder.
- Convite do Nexus aparece 5 s depois de entrar ("Pergunte qualquer coisa sobre o João"), espera a escolha de
  visão fechar e fica 15 s.

### Adicionado — 2026-11-30 (a voz do João no Nexus e o modo consultor)
- As respostas do João (`content/voz.yaml`) entram no Nexus: só as `publico: sim`; as pessoais só quando a
  pergunta é sobre elas (noiva, pais, sonho). A frase dele aparece num cartão de citação, nas palavras dele.
  Ela não vira link e não aparece ao ler a página /sobre.
- Modo consultor: quando é uma empresa com uma necessidade (e só então), o Nexus entende o problema, propõe
  uma ideia de sistema do tamanho certo, mostra o trabalho mais parecido do João e diz com honestidade o que
  ele ainda não fez igual. Sem preço e sem "faz de tudo".
- Pedido de cotação pelo WhatsApp: o resumo (com a ideia desenhada) vai pronto na mensagem do botão de
  WhatsApp da seção Contato; a pessoa envia do WhatsApp dela. Nada guardado no servidor e o número continua
  montado só no navegador.
- Testes: 45 do Worker e 184 do site.

### Melhorado — 2026-11-30 (Nexus mais humano e mais fundo)
- Respostas em dois níveis: curtas por padrão (até 60 palavras) e até 250 palavras quando a pessoa pede
  detalhe ("detalha", "como funciona", "por que", "arquitetura", "código"…). Só o detalhe usa mais tokens.
- Regras de estilo no prompt: sem "Ótima pergunta", "Espero ter ajudado", adjetivo de folheto ou pergunta no
  fim de toda mensagem; fato em vez de elogio, limite dito sem rodeio, recomendação de terceiros no lugar de
  autoelogio. Teste que reprova frase de robô (`temTique`), sem custo de IA.
- Pesquisador com 4 rodadas de ferramenta (eram 3) e 6 turnos de conversa (eram 4), para cruzar projetos.
- Limites: 600 perguntas/dia no site (eram 400), 120/dia e 14/min por pessoa (eram 80 e 10), 900 tokens por
  resposta (eram 700). Não enviado ao ar.


### Adicionado — 2026-11-30 (vigésima oitava rodada)
- Auditoria que roda nesta máquina (`pnpm --filter @beyond/web auditoria`): LCP, CLS, peso, acessibilidade
  (axe-core, WCAG 2.2 AA), erros de console e cinco fluxos críticos, com relatório em `docs/auditoria/`.
  Sem dependência nova: usa o Edge da máquina e o axe-core que já estava aqui.

### Corrigido — 2026-11-30 (vigésima oitava rodada)
- Acessibilidade: de 54 violações numa página para zero nas onze medidas. Lista com papel errado na seção
  de IA, botões cujo nome não batia com o texto que se lê, blocos de código sem acesso por teclado,
  contraste do endereço nos cartões de projeto e do currículo, e alvos de toque pequenos no currículo.
- O simulador "Sistemas que não caem · Ep. 1" só existia na home da visão Dev, mas o site mandava para
  `/laboratorio` quem quisesse ver simuladores. Agora ele está lá também.

### Melhorado — 2026-11-30 (vigésima sétima rodada)
- Catálogo para empresas agrupado em cinco frentes (CRM e gestão comercial, automação de processos,
  integração de sistemas, sistemas e lojas virtuais, IA aplicada), cada uma com o benefício em uma
  frase. Antes eram nove rótulos soltos, três deles com uma solução só.
- A home (visão Empresa) mostra as cinco frentes em vez de uma amostra de seis cartões.
- O campo `category` virou lista fechada, com teste que segura as cinco frentes.

### Adicionado — 2026-11-30 (vigésima sexta rodada)
- Páginas de projeto com "Contexto, decisões e limites": de onde o projeto veio, que problema resolve,
  cada decisão com o que ela custa, e o que o projeto não é. O estado real (produção, protótipo ou
  estudo) aparece no topo, para ninguém confundir demonstração com produto no ar.

### Corrigido — 2026-11-30 (vigésima sexta rodada)
- O botão "Quero isso" das páginas de projeto levava sempre o nome da loja para o contato, fosse qual
  fosse o projeto aberto; agora leva o nome do projeto.

### Corrigido — 2026-11-30 (vigésima quinta rodada)
- Fluxo "Do formulário ao WhatsApp" só chegava até "Validação" e a pessoa já tinha passado da tela:
  a animação media a seção inteira (que continua com o catálogo embaixo). Agora mede o próprio desenho.

### Melhorado — 2026-11-30 (vigésima quinta rodada)
- Projetos: 6 destaques em vez de 13, só os que têm página própria e tela real. A home virou
  "Trabalhos selecionados" (três em linha larga, três em cartão); os outros 13 continuam no arquivo
  de /projetos, com filtro. O trilho "Mais projetos" saiu da home.
- Hero por visão: assinatura e frase grande mudam conforme quem está vendo, com linha de serviços
  para empresas e linha de stack para devs.
- Estrutura das jornadas revista: no Recrutador, competências logo após "onde usei", e guias e IA na
  AWS saíram (continuam nas visões Empresa e Dev); na Empresa, a prova vem antes do conteúdo sobre IA;
  no Dev, os projetos sobem para logo depois do laboratório.

### Melhorado — 2026-11-30 (vigésima quarta rodada)
- Home "Tudo" enxuta: de 18 para 9 seções. O que saiu (kit do dev, trajetória, como eu construo,
  IA na AWS, guias, onde usei cada tecnologia, bancada, laboratório e o catálogo de soluções) continua
  inteiro na visão que pede por ele e nas páginas dedicadas; nada foi apagado.
- Seção "Daqui em diante": doze caminhos em três colunas (desenvolvedores, empresas, sobre mim) para
  tudo o que saiu da home.
- Hero com cara de portfólio: assinatura "Do vaso ao algoritmo", retrato, nome e cargo de relance,
  onde estou hoje com link para cada case, duas ações e as credenciais numa linha.

### Corrigido — 2026-11-30 (vigésima quarta rodada)
- Links que apontavam para seções da home agora escondidas em "Tudo" (menu do topo, busca Ctrl+K e
  Nexus) passaram a levar à página dedicada ou à visão correspondente.

### Adicionado — 2026-11-30 (vigésima terceira rodada)
- Case no padrão de 10 pontos nas páginas de experiência: contexto, problema e quem sentia, a minha parte
  separada da parte do time, o caminho da informação, as decisões com o que cada uma custa, o que foi difícil,
  o resultado com a fonte declarada, os limites e as evidências. Entende.ai, Draiven, Nanomed e Menino do Vaso.
  Nada de tela, código ou dado interno das empresas; o que depende de confirmação ficou fora do site.
- Diagnóstico do plano de refatoração em `docs/DIAGNOSTICO-REFATORACAO.md` (inventário conferido e conflitos
  com pedidos anteriores).

### Melhorado — 2026-11-30 (vigésima terceira rodada)
- Hero: havia dois seletores de visão na mesma tela (um no menu do topo e outro logo abaixo do texto).
  Ficou só o do topo, junto com o botão "Copiar link" desta visão.
- Hero sem os quatro contadores (eles continuam em "O essencial, de relance"): no lugar, a graduação em ADS
  e a AWS Certified Cloud Practitioner, lidas de `education.yaml`. O topo ficou com duas ações e uma dica de rolagem.

### Corrigido — 2026-11-30 (vigésima segunda rodada)
- IA "não respondia" no ar: o navegador não manda Origin no GET da ficha de acesso; agora vale Sec-Fetch-Site/Referer.
  O chat só cai no modo sem IA se a IA estiver desligada (503).
- PDF do currículo cortado nas laterais: página sem margem do navegador (saía escura) e respiro no próprio currículo.
  Também corrigido um `<main>` duplicado em /resumo.

### Melhorado — 2026-11-30 (vigésima segunda rodada)
- Tudo pela IA: perguntas fora do tema e o diagnóstico de clientes também são conversados pela IA
  (ferramenta `registrar_diagnostico` gera o resumo e as soluções). Os botões do diagnóstico ficam só como plano B.
- Proteção contra instruções injetadas: a conversa (que vem do navegador e pode ser forjada) e os trechos do
  portfólio são tratados só como informação, nunca como novas regras, nos dois modelos.

### Melhorado — 2026-11-30 (vigésima primeira rodada)
- Nexus vira agente com ferramentas: o modelo pequeno pesquisa (busca, lê página, lista soluções, abre página,
  inicia diagnóstico) e o maior responde só com o consultado. Menos respostas prontas e menos tokens.

### Adicionado — 2026-11-30 (vigésima rodada)
- IA do Nexus ligada (gpt-6-luna e gpt-6.1-terra) e testada no ar.
- Diagnóstico de clientes no Nexus, atalhos (orçamento, currículo, contato) e sugestões por página.

### Corrigido — 2026-11-30
- Busca do Nexus: "Entende" não é mais sinônimo de "CRM"; o nome do João não puxa a resposta errada.

### Melhorado — 2026-11-29 (décima nona rodada)
- Recomendações e "Onde usei" bem mais compactos; currículo novo com PDF de 1 página e botões de baixar.

### Corrigido — 2026-11-29 (décima nona rodada)
- Esfera não virava vaso na visão Recrutador.

### Adicionado — 2026-11-29 (décima oitava rodada)
- /whatsapp: demonstração da API do WhatsApp (Meta) com template, disparo e webhooks, para empresas, recrutadores e devs.

### Adicionado — 2026-11-29 (décima sétima rodada, dev e guia)
- Kit do dev no começo da visão Dev; "onde trabalho" foi para o fim.
- Simulador completo de retries (5 estratégias, cenários, placar e código).
- Guia em /guia com 11 textos e fontes; o Nexus responde dúvidas técnicas com essa base.
- Proteção do Nexus: ficha de acesso assinada, bloqueio de scripts e teto geral por minuto.
- Nexus com visual de assistente profissional e respostas curtas.

### Adicionado — 2026-11-29 (décima sexta rodada, Nexus)
- Nexus, o agente do portfólio, em todas as páginas: conversa ao vivo, links para as fontes, leva até as páginas e
  adapta a resposta para recrutador, empresa ou dev. Tour guiado dentro dele na home.
- Motor no Worker: grafo roteador → busca no portfólio (RAG) → resposta, com qualquer API no formato OpenAI.
  Limites de uso, origem permitida, chave como segredo e agente local como plano B.
- Base de conhecimento gerada no build com o site inteiro (`/nexus/conhecimento.json`).

### Corrigido — 2026-11-29 (décima sexta rodada)
- Cartões invisíveis no celular quando a animação de entrada não disparava (certificados, projetos).

### Melhorado — 2026-11-29 (décima quinta rodada, celular)
- Seções longas deslizam para o lado no celular; listas grandes com "Ver mais"; prints ampliam ao tocar.
- Menu do celular com "Fechar" fixo no topo; capa de entrada cabe numa tela; rótulos e áreas de toque maiores.
- Esfera não prende o dedo nem pula com a barra do navegador.

### Corrigido — 2026-11-29 (décima quinta rodada)
- Capa de entrada aparece em toda chegada de fora e ao recarregar (antes, uma vez por aba).
- Conteúdo cortado na direita no celular em "Como eu construo", /laboratorio e /projetos.
- Faixa do LinkedIn nas recomendações espremida palavra por palavra no celular.

### Adicionado — 2026-11-29 (décima quarta rodada)
- Projeto "Plataforma de lojas sem código" com 17 telas, como funciona e leituras para recrutador e empresa.
- Primeira visita pergunta a visão (Recrutador, Empresa, Dev ou Tudo) e lembra a escolha.

### Corrigido — 2026-11-29 (décima quarta rodada)
- Site no ar com 15 páginas: os rascunhos agora aparecem por padrão (PUBLIC_INCLUDE_DRAFTS=false esconde).

### Adicionado — 2026-11-29 (décima terceira rodada)
- /negocios: cena animada própria para cada um dos 8 ramos e "Do problema à solução" com automações e ganhos.

### Adicionado — 2026-11-29 (décima segunda rodada)
- Webhook com resposta configurável (status e atraso) e "reenviar pelo cliente".
- Verificador de assinatura HMAC (GitHub, Meta, Stripe, Shopify).
- Laboratório: idempotência. Catálogo para empresas agrupado por problema.
- Site indexado no Google por padrão (PUBLIC_ALLOW_INDEX=false esconde).

### Adicionado — 2026-11-29 (décima primeira rodada)
- 16 recomendações do LinkedIn (professores, mentor e colegas) redesenhadas, sem nomes de terceiros.
- Selo do AWS re/Start Graduate.

### Corrigido — 2026-11-29 (décima primeira rodada)
- Esfera presa por cima da Origem depois de recálculos de rolagem; balões soltos quando a esfera some.
- "Do vaso ao algoritmo" em todo lugar (saiu "Do avião ao algoritmo").

### Adicionado — 2026-11-29 (décima rodada: revisão crítica)
- `/laboratorio`: limitador de requisições, circuit breaker, cache LRU, hashing consistente, RAG com TF-IDF e system design de encurtador.
- Hero com cargo e botões por visão; "Quero isso" leva o produto para a mensagem do WhatsApp.
- `/resumo` com projetos no ar e caminho de contato; GitHub Actions (CI).
- Selo "construindo agora" no catálogo; nomes de status próprios de cada ramo em `/negocios`.

### Corrigido — 2026-11-29 (décima rodada)
- Exemplo de arquitetura (idempotência, assinatura do webhook, Pix assíncrono, centavos, outbox).
- Contagens de credenciais, tecnologias e ferramentas que não batiam; grafias e datas.
- Cron (7 = domingo; dia do mês OU da semana), NF-e (CNPJ com 000), PIX dinâmico.
- Worker: teto real de 1 MB, corte UTF-8 seguro, limite de criação de endereços.
- Celular: alvos de toque, esfera atrás do texto, filtros de certificados.

### Adicionado — 2026-11-29 (nona rodada)
- Cliente HTTP estilo Postman e testador de webhook ao vivo (`/ferramentas#api`), com Worker próprio (`apps/edge`).
- Boleto (linha digitável ↔ código de barras, bancário e arrecadação) e chave de NF-e (44 posições, CNPJ alfanumérico).
- Busca rápida (Ctrl+K ou "/") em todas as páginas.
- Página `/privacidade`; cabeçalhos de segurança e política de conteúdo (CSP).
- "Como eu construo": conceito e "por que importa" em cada passo; glossário de conceitos com filtro.

### Corrigido — 2026-11-29 (nona rodada)
- "Como eu construo": o pedido voltava para o Domínio no passo de testes; agora só desce, e os adaptadores viram "falsos".
- Contraste (WCAG AA) nos filtros de `/certificacoes` e nos passos da arquitetura com movimento reduzido.
- Prévia no WhatsApp/LinkedIn e sitemap usavam endereço vazio sem `SITE_URL`.

### Adicionado — 2026-11-29 (oitava rodada)
- Retrato, logos das empresas e capa do livro da Alura.
- Contato: WhatsApp com mensagem pronta por visão, e-mail e LinkedIn (sem o número e o e-mail inteiros no HTML).
- Menino do Vaso em 6 etapas, com 2 ilustrações novas (forma de fibra de vidro e crescimento).
- Claude e Codex na stack da Entende.ai.

### Adicionado — 2026-11-29 (sétima rodada)
- `/projetos`: números, destaques "por dentro", mural de telas com ampliação e navegação, busca por nome ou tecnologia.
- `/certificacoes`: vitrine AWS, mural de badges, busca e filtro por instituição.
- `/sobre`: fases com o que fiz, o que aprendi e soft skills; reconhecimentos com foto.

### Adicionado — 2026-11-29 (sexta rodada)
- Imagem de prévia (WhatsApp/LinkedIn), favicon, metadados Open Graph e Twitter, link canônico, `sitemap.xml`, `robots.txt` e dados estruturados.
- Indexação controlada por `PUBLIC_ALLOW_INDEX`; endereço por `SITE_URL`.

### Adicionado — 2026-11-29 (quinta rodada)
- "Onde usei cada tecnologia" (busca, filtro e links de prova) e dúvidas comuns de recrutador; passo novo no Nexus.

### Adicionado — 2026-11-29 (quarta rodada)
- Sistemas por ramo completos: cor e tela principal próprias, jornada, automações e funcionalidades.
- 10 ferramentas novas na Área dev: regex, diff, CSV ↔ JSON, JSON → TypeScript, URL, cores e contraste, timestamp, cron, senha e CPF de teste.
- `docs/AUDITORIA.md`.

### Corrigido
- Home vazava 386 px para o lado no celular; links de volta das páginas de produto; travessão solto no laboratório.

### Adicionado — 2026-11-29 (terceira rodada)
- `/negocios`: 8 sistemas para quem vai abrir um negócio, com demonstração de app ao vivo.
- Menu do topo enxuto com submenus (5 itens por visão).
- Nexus refeito: todas as seções, apresentação por visão, dicas, "Experimente", destaque e pontos de progresso.
- Origem com contexto do Menino do Vaso.

### Corrigido
- "Como eu construo" quebrava no celular (desenho escondido).
- Trajetória soltava antes das 7 peças: a home em coluna flex desligava o espaço do pin (agora `pinSpacing: true`).

### Adicionado — 2026-11-29 (segunda rodada)
- Trajetória clicável com soft skills; seção IA na AWS; "Como eu construo" (arquitetura e clean code contados por um pedido); soft skills com prova.
- Menino do Vaso como experiência; Instagram no case.
- 13 ilustrações exclusivas no catálogo; fotos no blog e nos reconhecimentos.

### Alterado
- Frase da capa: "Do vaso ao algoritmo". Selos do catálogo: "já fiz algo assim" / "feito sob medida".
- Seção de trabalho renomeada: "Onde eu trabalho e o que entrego".

### Corrigido
- Trajetória soltava antes de mostrar todas as peças; faixa de credenciais rápida demais.

### Adicionado — 2026-11-29
- Estratégia por visão (ordem das seções muda para Dev, Empresa e Recrutador) e selos de visão.
- Seções exclusivas: por que me contratar, reconhecimentos, como trabalhamos + dúvidas, como este site foi feito.
- "Um dia de..." nas 27 páginas de produto: dia sem/com, celular simulado e ganhos ilustrativos.
- 7 produtos novos (sistema administrativo, landing page, API, fluxo de caixa, ordens de serviço, escala, rastreio).
- Blog (`/blog`) com diário e artigos de IA (rascunhos).
- Esfera em malha fechada, balões de tecnologia com logo, girar com o mouse e arrastando.
- Formação refeita; frase e link de cada empresa; registro de pedidos (`docs/PEDIDOS.md`).

### Alterado
- Frase da capa: "Do avião ao algoritmo". Cards sem inclinação 3D. "Produtos próprios" saiu da home.

### Adicionado — 2026-11-28 (quarta rodada)
- Bancada com abas e 7 ferramentas reais (JSON, JWT, UUID v7, Base64, SHA-256, CNPJ alfanumérico, PIX).
- Menu do topo por visão (Tudo, Recrutador, Empresa, Dev), em todas as páginas.
- Setas no trilho "Mais projetos".

### Adicionado — 2026-11-28 (terceira rodada)
- Capa mais limpa com frase nova, subtítulo e "Copiar link desta visão" por público.
- Letreiro em duas faixas com frases novas; seção Resumo com linha do tempo; `/resumo` imprimível; botão voltar ao topo.
- Catálogo por setor com 20 produtos ("já construí" x "sob encomenda") e filtro com link.
- 8 ilustrações animadas novas; Draiven com Instagram, chatbots e workflows; Entende.ai com nuvem e deploy.
- Índice lateral e números grandes nas páginas de case.
- Ícones de tecnologias (Simple Icons) e parede de logos.
- Vitrine de projetos em linhas largas com profundidade e trilho lateral.

### Alterado
- "Sistemas que não caem" saiu da home (agora "Laboratório de resiliência").

### Adicionado — 2026-11-28 (segunda rodada)
- Palco 3D (Three.js, sob demanda): globo de conexões com mensagens fluindo, que vira o vaso de concreto girando na Origem.
- Seletor de público na capa ("O que você procura?") que filtra a home, com link compartilhável (`?para=`) e numeração automática das seções.
- Nexus em modo guia: tour que rola e explica cada seção, com pausar, voltar e parar; pausa sozinho se a pessoa rolar.
- Páginas: cases (`/experience`), produtos com galeria de prints reais, catálogo de soluções (`/solucoes`), projetos do GitHub (`/projetos`), certificações (`/certificacoes`), `/sobre`, área dev (`/ferramentas`).
- Ilustrações animadas (CRM, cartão de visita, voo, e-mail, agente, WhatsApp, loja, painel, API), trajetória com ícones desenhados, letreiro que acelera com a rolagem, brilho nos cards, menu de tela cheia no celular, transições entre páginas.
- Conteúdo real: trajetória (aviônica, mecatrônica, ADS), Entende.ai, Draiven, Menino do Vaso, ONG Fênix, 7 certificações do Credly, 19 repositórios.

### Corrigido
- Vaso cortado no celular (a área fixa era mais alta que a tela) e pontos fora do contorno (curva agora passa pelos pontos).

### Adicionado — 2026-11-28
- Monorepo pnpm com `apps/web` (Astro 7, Tailwind 4, TypeScript strict), Biome e Vitest.
- Tokens do design system "Oficina" (cores, tipografia Geist, motion) e layout base com link "pular para o conteúdo".
- Home com 8 seções: capa com sistema vivo, Origem (grafo vira vaso), trajetória, engenharia, bancada, "Sistemas que não caem", para empresas, credenciais e contato.
- Camada imersiva: texto revelado por linha, transformação grafo → vaso guiada pelo scroll, trajetória horizontal fixa, diagramas que se desenham, fluxo para empresas que anda com o scroll, Lenis.
- Botão "Reduzir animações", que respeita `prefers-reduced-motion` e salva a escolha.
- Validador de JSON com linha e coluna do erro (analisador próprio, porque o V8 não informa mais a posição) e selo que conta requisições de rede.
- Simulação de retries com e sem jitter (determinística, com semente).
- Conteúdo em YAML com status `draft | review | published`; rascunhos nunca aparecem no build de produção.
- 32 testes unitários.
# 2026-12-16

- Case Entende.ai corrigido com dados confirmados pelo proprietário: PJ, CRM sob sua responsabilidade, evolução em um mês e detalhes do módulo aéreo. Currículo passou a destacar projetos complementares e foi regenerado.
- Adicionados AWS Certified AI Practitioner e Amazon Connect Fundamentals com imagens sem fundo e links Credly individuais.
- Cases de experiência agora mostram contribuição, resultado e evidência logo no topo; VIDA+ e CloudScale ganharam leitura dirigida a recrutadores.
- Visão Recrutador: projetos substituem a contagem de certificados entre os motivos de contratação.

