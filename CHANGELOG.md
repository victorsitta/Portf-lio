# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Nada foi publicado ainda.

## [Não publicado]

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
