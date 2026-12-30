# Pedidos do proprietário (registro contínuo)

Tudo o que o proprietário pede fica anotado aqui, com o status. Atualizar a cada pedido novo.
Regra fixa: **tudo fica nesta máquina e nesta pasta** (nada de memória do Claude, artefato,
e-mail ou notificação). Navegador só para `http://localhost:4321`, no painel interno, nesta máquina.

Legenda: ✅ feito · 🔄 em andamento · ⏳ pendente · ⛔ bloqueado (depende do proprietário)

- ✅ 2026-12-16 · Fortalecer e completar a visão para recrutadores. Proprietário confirmou vínculo PJ, responsabilidade individual pelo CRM e prazo de um mês; módulo aéreo descrito com cotações, localizadores, fechamento por evento, bilhetes, faturamento e ordens de pagamento. Vídeo e exemplo do painel excluídos a pedido do proprietário. Currículo atualizado localmente.
- ✅ 2026-12-16 · Acrescentar os dois badges Credly com imagens enviadas pelo proprietário, remover o fundo e fortalecer os cases para recrutadores e líderes técnicos. Feito localmente; publicação pendente.
- ✅ 2026-12-16 · Priorizar melhorias para recrutadores; página de empresas já está adequada. Projetos ganharam destaque na visão Recrutador. O Codex parou no meio (limite de uso, 01:13); terminado aqui no mesmo dia: bloco "IA aplicada, sem misturar" (produção × protótipos), "O que cada credencial comprova", "A stack, com contexto" (links calculados para os cases) e currículo atualizado (PDF de 1 página, 4 certificações, links do portfólio, LinkedIn, GitHub e Credly). Local, não publicado.
- ✅ 2026-12-16 · "Ler o site pensando em recrutador e ver o que mais falta" e depois "assuma o papel de recrutador, líder técnico e RH, faça o que for preciso, complete, organize ou resuma o que achar necessário". Feito, só nesta máquina e sem inventar fato: (1) ilustração e limite do assistente da Entende.ai sem RAG/Gemini, como decidido; (2) visão Recrutador de 37.500 para ~29.000 px (o bloco "Como eu construo", de código, ficou só na visão Dev; os 43 itens estudados de AWS/IA ficaram recolhidos em "Estudado e certificado, ainda sem uso em produção"); (3) bloco "Qualidade, medida" com números reais (236 testes, 0 violações axe em 11 páginas, 9.733 links sem quebra, LCP 0,19 a 0,94 s); (4) cartão "Resultado" dos cases sem número agora diz que o volume é da empresa; (5) data de início da Entende.ai no mesmo formato das outras; (6) blocos novos no celular com faixa que desliza e "ver mais". Pendências que só o proprietário resolve estão em `docs/BACKLOG.md`.
- ✅ 2026-12-16 · "Em cada empresa, se ficar legal, colocar o link para ver mais." No currículo, o nome da empresa vira link para o site aprovado (Entende.ai, Draiven, Menino do Vaso), além do "Ver contexto" do portfólio. Nanomed segue sem link: não há site cadastrado e não inventei. PDF: 1 página, conferido desenhado.
- ✅ 2026-12-16 · Currículo "profissional de verdade", "faça o que achar necessário" (papel de RH e líder técnico). Fim da faculdade **dez 2024** (site e linha do tempo corrigidos). **E-mail e telefone entram no currículo** (decisão dele, abre exceção na regra 3 do `CLAUDE.md`): montados no navegador na página `/resumo`, não inteiros no HTML; ficam no PDF. Endereço, CPF e RG continuam fora. Novo desenho: experiência logo após o resumo, tópicos por empresa, datas à direita, links dos projetos na linha do título, Transforme-se na formação. Outros badges ficam no Credly/LinkedIn (link no PDF). **Feito local; commit e push desta rodada aguardam o OK dele** (PDF público passa a ter telefone e e-mail).
- ✅ 2026-12-16 · "Já pode dar push e subir pro GitHub." Autorizado por ele: commit + push na `main` (a Cloudflare sobe sozinha; sem wrangler). Antes: "o de R$ 200 a R$ 5.000 do Menino do Vaso fui eu que fiz" (confirmado, **vale**) e "deixe o PDF do currículo bonito, atualize tudo". Currículo voltou a ter "levei o faturamento mensal de R$ 200 para R$ 5.000" como feito dele; PDF conferido desenhado (1 página, sem quebra no R$, sem dado pessoal).
- ✅ 2026-12-16 · Nanomed: "eu gerei pra ele, não ganhava; deixe essas informações enquanto consegui ajudar a ganhar". O R$ 2.100 de abril fica, escrito como **venda que ele ajudou a gerar para a empresa** ("Ajudei a gerar R$ 2.100 em vendas online"), não como ganho dele nem resultado só dele. Case e currículo atualizados; PDF de 1 página.
- ✅ 2026-12-16 · Respostas dele sobre as diferenças: inglês **Básico** (trocado no site, FAQ, competências e currículo); Menino do Vaso começou em **2018** (site já estava certo); Entende.ai começou em **21 de agosto** (site já estava certo, exibido como "agosto de 2026"). Sobre o valor do Menino do Vaso: "não sei se precisa colocar valor no currículo". Tirado **só do currículo** (PDF de 1 página, sem R$ 200 nem R$ 5.000). Continua no site e na página do negócio ("R$ 200 → R$ 5.000"): ele ainda não confirmou se esse número está certo (o currículo antigo dele dizia "até R$ 2.500"). A Nanomed ficou com R$ 2.100 no currículo, vindo do currículo dele; se "desse" também valia para ela, é só dizer.
- ✅ 2026-12-16 · "Já tinha valores no currículo, use aqueles" e "da Entende.ai não tem como provar, acho que não precisa". Usado o valor do currículo dele (`DOC-20260929-WA0038.pdf`): Nanomed R$ 2.100 de faturamento online em abril de 2026, no case e no currículo do site. Entende.ai sem número. Draiven não tem número no currículo. Ficaram quatro diferenças entre o currículo e o site, anotadas no BACKLOG para ele decidir (R$ 2.500 × R$ 5.000 do Menino do Vaso é a mais importante).
- ✅ 2026-12-16 · "Só coloca estimativas" (sobre resultado da Draiven e da Nanomed). Entendido como: não trazer números, completar mesmo assim. Feito com contagens do que o case já diz (4 frentes; 5 canais), rotuladas como contagem. **Não** escrevi horas poupadas, volume nem percentual inventados: apareceriam como fato para o recrutador. Estimativa de desempenho só se ele disser o valor.
- ✅ 2026-12-16 · "Terminar o que o Codex deixou pela metade", só nesta máquina. Feito: formatação, visão Recrutador, PDF, docs. Também corrigido na FAQ e no cartão "Full stack de verdade": saiu "RAG, Gemini e LangChain" do assistente da Entende.ai, para respeitar a decisão de só falar por cima.
- ✅ 2026-11-30 · Corrigir a rolagem da tela de escolha de perfil no celular. Correção local, aguardando publicação.

## Sessão de 2026-11-28 (noite e madrugada)

### Capa e home
- ✅ Hero menor, mais limpo e bonito; frases melhores.
- ✅ Frase da capa: **"Do vaso ao algoritmo"** (corrigido em 2026-11-29: eu tinha entendido ao contrário). Em 2026-11-29 o proprietário pediu: **"Do vaso ao algoritmo" em todo lugar**, inclusive na formação e em /certificacoes (não usar mais "Do avião ao algoritmo").
- ✅ Letreiro que passa para o lado com frases melhores (saiu "Sistemas que não caem").
- ✅ Botão voltar ao topo.
- ✅ Esfera da capa sem buracos nas linhas.
- ✅ Tecnologias em balões coloridos com logo, aparecendo e sumindo em pontos aleatórios, mais rápido.
- ✅ Girar a esfera 360°: passando o mouse por cima e clicando e arrastando. Velocidade reduzida (estava rápido demais).
- ✅ Cards da Draiven e Entende.ai sem inclinação torta: agora sobem e brilham.
- ✅ Seção "Produtos próprios" removida da home (Menino do Vaso e ONG Fênix foram para Projetos).
- ✅ Formação e credenciais refeita (caminho "do vaso ao algoritmo", selo AWS em destaque, números por instituição, faixa de badges).
- ✅ Trajetória (7 peças): cada peça clicável abre painel (o que fiz, o que aprendi, soft skills, prova); soft skills no card. Pedido original: caprichar mais, mostrar soft skills em cada fase, **cada peça clicável
  para ver mais** (o que fiz, o que aprendi, soft skills), ser mais completa.
  (Obs.: "sumiu" — na visão Dev ela fica escondida de propósito; em Tudo/Recrutador/Empresa aparece.)
- ✅ **Seção de IA na AWS** (abas por visão: credenciais / qual serviço usar / para empresas, com fluxo animado e dúvidas de dev): para recrutador (credenciais e serviços), para dev (tirar dúvidas)
  e para empresa (serviços de IA da AWS para empresas).

### Estratégia de cada visão (pedido 2026-11-28)
- ✅ **Dev**: pula história e resumo; ordem: ferramentas → projetos → por dentro → laboratório → stack → trabalho.
- ✅ **Empresa**: produtos → como trabalhamos → cases → trajetória → contato.
- ✅ **Recrutador**: origem → resumo → por que contratar → trajetória → experiência → projetos → formação → stack.
- ✅ Seções exclusivas com selo "visão Dev/Empresa/Recrutador"; nunca aparecem em Tudo. Numeração segue a ordem da visão.

### Visões (Recrutador, Empresa, Dev)
- ✅ Menu do topo troca entre Tudo / Recrutador / Empresa / Dev, em todas as páginas; cada visão tem seu menu, com "Início".
- ✅ Link pronto por visão (`/?para=recrutador|empresa|dev`) e botão "Copiar link desta visão".
- ✅ Seções exclusivas: Recrutador (Por que me contratar + Reconhecimentos), Empresa (Como trabalhamos + dúvidas), Dev (Como este site foi feito).
- ✅ Recrutador mais completo: reconhecimentos, "onde usei cada tecnologia" e dúvidas comuns.
- ✅ Empresa mais completa: "um dia de..." em cada produto, ilustração única por produto e kits de negócio com demo ao vivo.

### Empresas e produtos
- ✅ Catálogo por setor (20 produtos), selos "já construí" / "sob encomenda", filtro com link.
- ✅ Página de cada produto com "Um dia de...": dia sem e com a solução, celular simulado com a conversa, ganhos ilustrativos.
- ✅ **Cada produto com visualização própria e diferente** (13 ilustrações novas + "Um dia de..." sem/com em cada produto; kits com demo ao vivo), inovadora, que convença o cliente: desenhar como funciona cada parte, como ajuda, e mostrar a realidade **sem** a solução e **com** a solução.
- ✅ (27 produtos) Mais produtos no catálogo, usados no dia a dia de uma empresa e que resolvem problemas importantes:
  **sistemas administrativos, landing pages, APIs para empresas** (explicadas de forma legal), e outros.

### Projetos
- ✅ Vitrine de projetos melhor (linhas largas com telas) + trilho "Mais projetos" com setas.
- ✅ Bloco "Negócio e impacto" em /projetos (Menino do Vaso e ONG Fênix).
- ✅ Galeria de projetos (destaques, mural de 30 telas com ampliação, busca) e de certificados (vitrine AWS, mural de badges, busca e filtro por instituição); /sobre refeita.
- ✅ Registrar que **liderei** o CPF Invisível (Renda Visível) e fui **desenvolvedor** no EcoS (selo de papel nas páginas dos projetos e no blog).

### Empresas onde trabalho
- ✅ Draiven: Instagram (resposta automática), chatbots, workflows; mais animações.
- ✅ Entende.ai: "Nuvem e deploy"; mais animações.
- ✅ Uma frase sobre cada empresa (do site oficial) e link do site.
- ✅ Logos da Draiven e Entende.ai (das capturas de tela do proprietário).

### Dev
- ✅ Ferramentas na home em abas (uma por vez): JSON, JWT, UUID v7, Base64, SHA-256, CNPJ, PIX.
- ✅ Ícones/logos das tecnologias (Simple Icons).

### Blog e reconhecimentos
- ✅ Blog em `/blog`: diário (posts do LinkedIn adaptados, sem nomes de terceiros) e artigos de IA (rascunhos para revisão).
- ✅ Reconhecimentos: prêmios Nota 1000 e Colega para Toda Hora (Transforme-se), convite para falar à 5ª turma, mentoria Serasa Experian, reconhecimento da Alura.
- ✅ Revisar os textos do blog (2026-11-30): nove lidos, duplicação com o guia desfeita, datas pela
  metade removidas, estado `review`. As duas conferências foram respondidas (EcoS tinha chatbot e feed; AMA é a Associação Meninos do
  Aracy). Datas: o proprietário não lembra e a referência não tem — o blog fica sem data.

### Nexus
- ✅ Nexus explicando mais cada passo (18 passos, dicas, "Experimente", ordem da visão).

### Pendências do proprietário
- ✅ Retrato (foto de terno enviada em 2026-11-29), recortado do peito para cima; aparece em Sobre e em "Por que me contratar" (a capa mantém a esfera).
- ✅ Logos das empresas.
- ✅ Fotos dos prêmios/turma no blog e reconhecimentos (pedido do proprietário). Falta só a capa do livro da Alura.
- ✅ Canal de contato: WhatsApp (mensagem pronta por visão), e-mail e LinkedIn; número e e-mail montados no navegador.

### Qualidade de tudo (pedido 2026-11-28)
- ⏳ Todas as partes completas, com simulações, animações e desenhos **diferentes para cada uma**,
  exemplos e comprovação de onde usei.

### Engenharia e boas práticas (pedido 2026-11-29)
- ✅ Parte para recrutador (e dev) sobre **clean code, arquitetura limpa, camadas, escalar** e boas
  práticas, com exemplos de arquitetura e de código (antes/depois), desenhos e animações.
- ⏳ "E do que você mais achar que deve": seguir melhorando o que fizer sentido.

### Ajustes (2026-11-29)
- ✅ Trajetória passava para a próxima seção antes de mostrar todas as peças: percurso maior + barra de progresso.
- ✅ Nome "Sistemas que pessoas usam todo dia" trocado por "Onde eu trabalho e o que entrego" (rótulo "Experiência").
- ✅ Entende.ai: Resend, Claude e Codex na stack.
- ✅ Seção "Como eu construo" refeita como história única (um pedido do WhatsApp atravessa as camadas; desenho fixo + código de cada etapa + escala). Antes estava fragmentada.
- ✅ IA na AWS: em cada visão aparece só a parte dela (Recrutador: credenciais; Dev: qual serviço usar; Empresa: para empresas). Abas só em Tudo.
- ✅ **Catálogo de soft skills** (não existia), junto das competências, com prova de onde cada uma aparece.
- ✅ **Menu do topo mais enxuto**: 5 itens por visão, submenus com descrição curta (abrem com mouse, teclado ou clique); no celular, grupos com títulos. "Área dev" foi para dentro dos submenus.
- ✅ Menino do Vaso entra nas experiências (junto de Entende.ai, Draiven e Nanomed), com página de case.
- ✅ Faixa de credenciais (estava 7× mais rápida, herdando o acelerador do letreiro) e botão "ver todos" (solto) corrigidos.
- ✅ Menino do Vaso: antes eu fabricava; hoje meu pai fabrica e eu cuido, em paralelo, de comercial, marketing e entregas.
- ✅ Instagram do Menino do Vaso (@meninodovaso) no case.
- ✅ Fotos enviadas aparecem no blog (capa + galeria) e nos reconhecimentos (card com foto leva ao texto). Copiadas de Downloads (fotos do LinkedIn) para apps/web/src/assets/blog/. Falta a capa do livro da Alura (06-presente-alura.jpg).
- ✅ Selo do catálogo: "já fiz algo assim" (fiz um desse em algum lugar) e "feito sob medida"; nada é "pronto".
- ✅ 13 ilustrações novas: cada produto tem a sua (sem repetir animação).
- ✅ **Empresa: sistemas para abrir negócios** (8 kits em /negocios, cada um com demonstração ao vivo: painel, pedidos chegando, estoque, entregas e mensagens) (ex.: depósito de bebidas, logística) — criar vários, com demonstrações de telas, animações e mensagens.

### Ajustes (2026-11-29, madrugada)
- ✅ Nexus refeito: 17 passos (todas as seções), apresentação por visão, ordem da página, dica de cada seção, botão "Experimente" (abre peça da Trajetória, PIX, AWS, jitter...), destaque da seção, pontos clicáveis e setas.
- ✅ Origem do vaso com contexto: a empresa que criei em 2018, que comecei fabricando, vendia em feiras e hoje cuido do comercial (meu pai fabrica), com link para o case.
- ✅ Trajetória ainda soltava antes de mostrar as peças: causa real era a home em coluna flex (GSAP desliga o espaço do pin). Corrigido com pinSpacing.

### Sistemas por ramo — completos e diferentes (pedido 2026-11-29)
- ✅ Os 8 sistemas estavam com a mesma cara. Cada um deve ser **completo, do início ao fim**, pensado
  individualmente, com o seu tipo e as suas funcionalidades.
- ✅ Para cada um: **todas as ações e automações** (ex.: cliente entra pelo WhatsApp 24h, orçamento,
  financeiro, pós-venda...), cada uma explicada.
- ✅ Cada um **desenhado de um jeito diferente**, com informações de funcionalidades reais (não cru).
- Fila depois disso: "onde usei cada tecnologia" (recrutador), galerias de projetos/certificados.
- ✅ **Menino do Vaso explicado em detalhe** (R$ 200 → R$ 5.000/mês, formas de fibra de vidro, feiras, entregas para quem não podia buscar, pai na fabricação, eu no comercial e desenvolvimento): fabricação, atendimento, feiras, loja na garagem, entregas e loja virtual — a história de cada etapa (página do case/produto). Preciso de detalhes do proprietário para não inventar (anos, como era cada etapa).

### Auditoria e mais ferramentas (pedido 2026-11-29)
- ✅ **Auditoria parte por parte** (ver `docs/AUDITORIA.md`): o que falta, ligações entre as partes, partes bugadas, se está bem dividido entre Tudo / Recrutador / Empresa / Dev. Corrigir o que achar.
- ✅ **Mais ferramentas para dev** (10 novas em /ferramentas, total 17) (importantes, no navegador): regex, timestamp ↔ data, URL encode, cores + contraste (WCAG), JSON → TypeScript, diff de texto, cron em português, CSV ↔ JSON, gerador de senha, CPF de teste.
- ✅ Feito: cada sistema tem cor própria, tela principal própria (lista / quadro de OS e coletas / agenda por sala, aula ou serviço / comandas com cronômetro), jornada de 7–8 etapas com "o sistema faz sozinho", 6–7 automações e 16 funcionalidades por área (`content/kitflows.yaml`, `KitStory.astro`).

### GitHub e Cloudflare (pedido 2026-11-29)
- ✅ Tudo enviado para https://github.com/victorsitta/Portif-lio (público), branch `main`, sem `docs/referencia/` (dados pessoais).
- ✅ Site no ar na Cloudflare (Worker `portif-lio`), confirmado pelo proprietário em 2026-11-29.
- ✅ "Onde usei cada tecnologia": seção `#onde-usei` (Recrutador e Dev) com busca e filtro trabalho/projeto; 47 tecnologias, 21 no trabalho.
- ✅ Deploy na Cloudflare falhava (wrangler na raiz do monorepo): criado `wrangler.jsonc` servindo `apps/web/dist`; ensaio (`--dry-run`) ok. Página 404 criada.
- ✅ Variável de build e diretório raiz corrigidos no painel.

### Aparecer no Google e no WhatsApp (2026-11-29)
- ✅ Imagem de prévia, favicon, metadados de compartilhamento, sitemap, robots e dados estruturados.
- ✅ Endereço do site informado: https://portif-lio.joaositta28.workers.dev (2026-11-29). Fica como padrão no código.
- ✅ Indexação no Google ligada por padrão no código (2026-11-29). A variável que o proprietário criou ficou em "tempo de execução", onde o build não lê; pode ser apagada.

### Rodada "faça o que falta" (pedido 2026-11-29)
- ✅ Fazer o que falta do plano: cabeçalhos de segurança, privacidade, acessibilidade/contraste, boleto, NF-e, Ctrl+K, backlog atualizado, CI no GitHub Actions.
- ✅ **Cliente HTTP estilo Postman** para desenvolvedores (método, URL, headers, corpo, resposta, tempo, copiar como curl).
- ✅ **Testador de webhook:** cria um endereço que recebe e fica esperando alguém mandar, mostrando cada requisição na hora.
- ✅ **No fim de tudo:** revisão crítica (ver `docs/REVISAO-CRITICA.md`) no papel de recrutador, de empresa e de dev: o site está completo? confuso? tudo bate? o que falta? "Ser um crítico absoluto."
- ✅ Na mesma revisão: ver se **todo contexto se conecta** com o anterior e o próximo, se tudo está imersivo e se nenhuma parte sai do contexto.

### Mais coisas para impressionar recrutador (pedido 2026-11-29)
- 🔄 `/laboratorio` com 6 demos (limitador, circuit breaker, cache LRU, hashing consistente, RAG, encurtador). Próximas: resposta configurável do webhook, assinatura HMAC, idempotência. Pesquisar e adicionar mais demonstrações técnicas, organizadas em menus (ex.: "Laboratório"):
  system design (encurtador de URL, limitador de requisições), fila com outbox, cache, RAG simulado,
  painel de observabilidade, feature flags, pipeline de CI, índices de banco.
- ⛔ Decisão: **não** dizer que algo foi feito numa empresa ou projeto quando não foi. Cada demo é
  construída e funciona neste site, rotulada como "demonstração neste site" (é trabalho real do
  proprietário, que pode defender na entrevista). Combina com a regra do plano: nada fictício parece real.

### "Como eu construo" confuso (pedido 2026-11-29)
- ✅ O pedido voltava do Adaptador para o Domínio; agora só desce, e no passo dos testes os adaptadores viram "falsos".
- ✅ Conceito e "por que importa" em cada passo, antes do código; glossário de 16 conceitos com filtro.
- ✅ Código corrigido depois da revisão de dev (idempotência, assinatura, Pix assíncrono, centavos, outbox).

### Celular perfeito (pedido 2026-11-29)
- ✅ Varredura das 68 páginas a 375 px: nenhuma rolagem lateral; alvos de toque pequenos corrigidos (chips, rodapé,
  links soltos, resumos, controles deslizantes); esfera mais suave atrás do texto do topo; filtros de certificados
  numa linha que rola; menu e visões conferidos.
- ⏳ Contínuo: conferir cada página nova também a 375 px.

### Selo do re/Start e recomendações do LinkedIn (pedido 2026-11-29)
- ✅ Selo "AWS re/Start Graduate" recortado do print enviado (fundo transparente) e ligado ao certificado.
- ✅ 16 recomendações do LinkedIn (3 professores, 1 mentor, 12 colegas) redesenhadas no estilo do site:
  sem print, sem chavinha, sem lápis, sem foto, sem nome nem empresa de terceiros; só o texto, o cargo geral e o
  contexto. Professores e mentor em destaque; colegas num mural; "Ler tudo" nos textos longos; link
  "Conferir no LinkedIn". Aparecem em "Por que me contratar" (home, com "ver mais") e em /sobre.
- ❓ Mostrar os nomes? Só com autorização de cada pessoa (regra de dados de terceiros).

### Esfera presa na Origem (2026-11-29)
- ✅ "Às vezes buga": a esfera com os balões ficava por cima do "Tudo começou com uma forma". A transição
  gravava o ponto de partida a cada recálculo (fontes, resize, troca de visão) e podia travar. Agora lê a rolagem
  direto; as posições são recalculadas quando a altura da página muda; os balões somem junto com a esfera.

### Continuação: webhook, assinatura, idempotência e catálogo (2026-11-29)
- ✅ Webhook com resposta configurável (status e atraso de até 10 s) para testar o retry de quem envia; a lista
  mostra com que status cada requisição foi respondida.
- ✅ "Reenviar pelo cliente": a requisição recebida volta para o cliente HTTP (método, rota, cabeçalhos e corpo).
- ✅ Verificador de assinatura HMAC (GitHub, Meta/WhatsApp, Stripe com timestamp, Shopify, genérico): confere,
  gera e assina a requisição do cliente; testado com o exemplo oficial do GitHub.
- ✅ Laboratório 07: idempotência (avisos de pagamento repetidos, com e sem chave).
- ✅ Catálogo para empresas agrupado por problema do cliente (6 problemas), com filtro de setor.

### Sistemas por ramo com cara própria (pedido 2026-11-29)
- ✅ Cada um dos 8 sistemas de /negocios tem uma cena animada própria (oficina: carro no elevador e OS andando;
  depósito: geladeira esvaziando e motoboy; transportadora: caminhão na rota; academia: barra, batimento e aula
  lotando; pet shop: banho com espuma e van; lanchonete: hambúrguer montando e comanda; loja: arara e grade;
  clínica: agenda e lista de espera), com o celular mostrando as mensagens automáticas.
- ✅ "Do problema à solução": 3 histórias por ramo (problema → como resolve → o que faz sozinho → ganho),
  ganhos sem números inventados.
- ✅ Site no ar tinha caído para 15 páginas (a variável de build PUBLIC_INCLUDE_DRAFTS se perdeu no painel).
  Agora o código mostra tudo por padrão; PUBLIC_INCLUDE_DRAFTS=false esconde os rascunhos.

### Plataforma de lojas sem código (pedido 2026-11-29)
- ✅ O Menino do Vaso não é só um e-commerce: o proprietário criou uma plataforma que monta lojas sem código.
  Projeto novo em /projetos/plataforma-de-lojas com 17 telas, "como funciona em 5 passos", "o que isso mostra"
  (recrutador) e "o que isso faz por você" (empresa). Ligado ao Menino do Vaso, ao catálogo (loja online) e ao currículo.
- ✅ Sem o nome da plataforma em nenhum lugar (pedido do proprietário): telas cortadas só na área de conteúdo,
  endereço do painel desfocado.
- ✅ Prints com dados pessoais: telefone dos pedidos desfocado, chave Pix e e-mail cortados; configurações não entram.
- ⏳ O vídeo (.mp4) não pôde ser assistido; as telas vieram dos prints.

### Escolher a visão ao abrir (pedido 2026-11-29)
- ✅ Primeira visita: tela "Como você quer ver o site?" (Recrutador, Empresa, Dev, Ver tudo). Lembra a escolha;
  não aparece em links com ?para= nem depois de escolher. Esc ou clicar fora abre em "Tudo".
- ✅ Visão Recrutador mais enxuta: o laboratório de retries da home ficou só para Dev (o /laboratorio segue no menu).

### Capa de entrada, foto real e essencial de relance (pedido 2026-11-29)
- ✅ Capa de entrada em tela cheia (foto, "Do vaso ao algoritmo.", do que se trata o site, provas e a pergunta
  "Como você quer ver o site?"). Ao escolher, o cartão acende, a capa sobe como cortina e o topo anima.
  Aparece a cada nova visita; links com ?para= pulam; mostra a "última escolha".
- ✅ Foto real, sem o filtro roxo e sem preto e branco.
- ✅ "O essencial, de relance": as 3 frentes de hoje separadas (logo, cargo, desde quando, link para o case),
  stack com ícones, credenciais em número grande e formação em três colunas.
- ✅ Links internos (#secao) conferem o destino no fim da rolagem e corrigem se a página mudou de altura.
- ✅ Recomendações: destaque "As 16 estão públicas no meu LinkedIn". Prints com nome e foto de terceiros não
  entram sem autorização de cada pessoa.

### Tudo perfeito no celular (pedido 2026-11-29)
- ✅ Varredura automática em ~70 páginas a 375 e 768 px: texto pequeno, área de toque, corte lateral.
- ✅ Rótulos de 9–10 px sobem para 11 px no celular; botões e links pequenos ganharam área de toque (≥ 24 px).
- ✅ Capa de entrada cabe numa tela de celular (provas numa linha que desliza).
- ✅ Menu do celular: "Fechar" preso no topo; o menu fica por cima dos botões flutuantes.
- ✅ Esfera: no celular o dedo rola a página (girar só com mouse) e não pula quando a barra do navegador some.
- ✅ Seções longas viram faixas que deslizam para o lado (experiência, "por que me contratar", reconhecimentos)
  e listas grandes mostram os primeiros itens com "Ver mais" (conceitos, competências, recomendações).
  Visão Recrutador no celular caiu de ~54 mil para ~41 mil px de altura.
- ✅ Corrigido corte na direita em "Como eu construo", /laboratorio e /projetos.
- ✅ Prints dos projetos: tocar amplia em tela cheia; tocar de novo aproxima para ler detalhes.
- ✅ "Essencial de relance" e linha do tempo ajustados (logo menor, anos como '18, '19…).

### Cadê a capa (pedido 2026-11-29)
- ✅ A capa só aparecia uma vez por aba. Agora aparece sempre que alguém entra na home vindo de fora e ao
  recarregar; não aparece ao voltar para o início por dentro do site, no "voltar" do navegador, nem em link
  compartilhado com a visão (?para=).

### Páginas vazias no ar (pedido 2026-11-29)
- ✅ Certificados, projetos etc. apareciam vazios no ar: o conteúdo existe, mas fica invisível esperando a animação
  de entrada, que em alguns celulares não dispara. Adicionada uma garantia que mostra tudo o que já está na tela.
  ⏳ Falta enviar e o proprietário conferir no celular.

### Organização e Nexus com IA (pedido 2026-11-29)
- ⏳ "Está poluído? Como organizar melhor depois da capa?" Proposta: home curta por visão (5–6 seções) e o resto em
  páginas internas.
- ✅ Nexus: agente do portfólio em todas as páginas (botão "Pergunte ao Nexus"), com o tour guiado dentro dele na home.
  Decisões do proprietário (2026-11-29): sem SDK do Claude e sem integrar com o Claude desta sessão; IA com GPT,
  mas independente de modelo (qualquer API no formato OpenAI, modelos e chave em configuração); motor no Worker
  gratuito da Cloudflare (sem máquina virtual).
  - Grafo no Worker (estilo LangGraph, TypeScript puro): proteger → rotear (modelo pequeno) → buscar (RAG BM25 no
    portfólio inteiro + respostas aprovadas) → responder (modelo maior, ao vivo). Navega só para páginas do site.
  - Conhece tudo: história, experiência, projetos (com telas), ferramentas, formação, recomendações, soluções,
    sistemas por ramo e blog (`/nexus/conhecimento.json`, gerado no build). Adapta para recrutador, empresa e dev.
  - Segurança: chave só como segredo da Cloudflare; origem só do site; limites 6/min e 60/dia por pessoa e
    400/dia no total; IP vira código que muda todo dia; não grava conversa; dado pessoal recusado sem modelo.
  - Plano B: sem chave, no limite ou com erro, o agente local responde no navegador (mesmo conhecimento).
  - ⏳ Falta o proprietário: colocar a chave (`wrangler secret put NEXUS_LLM_API_KEY`), escolher os dois modelos,
    ligar `NEXUS_ENABLED` e definir limite de gasto na OpenAI. Até lá, o site usa o agente local.

### Nexus com cara de agente, profissional e respostas humanas (pedido 2026-11-29)
- ✅ Janela de chat redesenhada: marca abstrata (sem rostinho nem emojis), status online/digitando, cartão de
  boas-vindas, seletor "Responder pensando em" (recrutador, empresa, dev), sugestões, fontes numeradas como citações,
  nova conversa, convite discreto no botão uma vez por visita; no celular abre em tela cheia como um app.
- ✅ Respostas curtas e humanas (1 a 3 frases; detalhes só quando pedirem), no agente local, nas respostas aprovadas
  e nas instruções da IA. Ramos de negócio (academia, oficina, clínica...) reconhecidos como assunto próprio.
- ⏳ Teste com a IA de verdade: falta os nomes dos dois modelos e o envio (a chave já está na Cloudflare, conta do
  site; o wrangler desta máquina está noutra conta e não deve ser trocado).

### Área Dev com mais ferramentas e Nexus para dúvidas de dev (pedido 2026-11-29)
- ✅ Visão Dev: ferramentas primeiro (as 7 da bancada, cliente HTTP, testador de webhook, assinatura HMAC,
  mais ferramentas e simuladores), depois arquitetura e "como eu construo", e "onde trabalho" no final.
- ✅ Terminar o simulador de retries ("Sistemas que não caem" · Ep. 1, que estava como prévia).
- ✅ Nexus também tira dúvidas de devs: pesquisar e montar uma base de conhecimento técnica em
  arquivos `.md` no repositório (sem Supabase), indexada no build junto com o portfólio.
- ✅ Demonstração "API ligada à API da Meta (WhatsApp Cloud API)": enviar templates, disparar
  mensagens, webhooks de status. Com animação, desenho do fluxo e exemplos explicando tudo. Para recrutadores
  (o que ele já fez em automação de WhatsApp) e para empresas (como serviço). Simulação no site, sem enviar
  mensagem real e sem dizer que é um sistema em produção de cliente.
- ✅ Proteger a página inteira e o agente contra abuso ("engraçadinhos" que querem gastar o limite). Explicado ao
  proprietário: não dá para impedir que alguém abra o DevTools/aba Rede no próprio navegador; a proteção é não
  mandar nada secreto ao navegador (a chave fica no servidor) + limites e barreiras no servidor.
- ✅ Não falar só de IA com AWS: serviços para criar agentes (LangChain/LangGraph,
  n8n, OpenAI, Bedrock, Gemini ADK, MCP), como criar, tutoriais curtos no nível do proprietário (sem parecer
  artificial), baseados em artigos pesquisados. Nas visões Dev e Recrutador. Na visão Empresa: como a IA ajuda o
  negócio (mais exemplos).
- ✅ Proteções do agente: ficha de acesso assinada (30 min, presa ao visitante), só navegador no próprio site
  (scripts/curl bloqueados), limites 6/min e 60/dia por pessoa, 30/min e 400/dia no total, chave só no servidor.
  Site publicado conferido: sem mapas de código, sem chaves, sem variáveis internas.

### Resultado da rodada Dev + Guia + proteções (2026-11-29)
- Visão Dev: Kit do dev (22 ferramentas e 8 simuladores) → bancada → simulador → como eu construo → como o site
  foi feito → projetos → guias → IA na AWS → competências → onde usei → onde trabalho (fim).
- Simulador "Sistemas que não caem · Ep. 1" completo: 4 cenários, 5 estratégias, 5 ajustes, placar e código.
- Guia (/guia): 11 textos com fontes oficiais (agentes, LangGraph, n8n, RAG, MCP, onde criar agentes, segurança,
  retries, webhooks, IA para empresas e "como este site foi feito / por que o backend mora junto"). Entram no
  conhecimento do Nexus e aparecem na home conforme a visão.
- ✅ Demonstração da API do WhatsApp (Meta) em /whatsapp.

### API do WhatsApp (pedido 2026-11-29)
- ✅ Página /whatsapp: caminho animado da mensagem (sistema → API → Meta → cliente, webhooks na volta); simulação em
  3 etapas: template (4 modelos, variáveis, prévia no celular e corpo do POST), disparo (opt-in, limite por segundo,
  novas tentativas com jitter, status ao vivo) e webhooks (exemplos de status e o código do endpoint).
  Blocos para empresas, recrutadores e devs; regras (janela de 24 h, categorias, cobrança por mensagem) com fontes.
- Ligada ao Kit do dev, ao Guia (texto 12), à busca e ao Nexus. Nenhuma mensagem é enviada.

### Recomendações, "Onde usei", currículo e Origem (pedido 2026-11-29)
- ✅ Recomendações numa faixa compacta que desliza (filtro professores/colegas, setas, data): de ~3.900 px para ~550 px.
- ✅ "Onde usei cada tecnologia" em blocos pequenos com um painel de detalhe: de ~3.000 px para ~970 px.
- ✅ "Como eu trabalho" (repetia outras seções) virou o bloco do currículo (miniatura, Baixar PDF, Ver online, LinkedIn).
- ✅ Currículo redesenhado (folha A4, foto, duas colunas, sem telefone/e-mail/endereço) e PDF de 1 página gerado
  nesta máquina com o Edge (`pnpm --filter @beyond/web cv` depois do build) em public/curriculo-joao-victor-sitta.pdf.
- ✅ "Baixar currículo (PDF)" no topo (visão Recrutador), no Essencial de relance, no bloco do recrutador, no
  Contato, no menu e no Nexus.
- ✅ Esfera virando vaso na visão Recrutador (a Origem fica depois da Trajetória; cálculo corrigido).
- ⏳ Nome de quem recomendou: só com a decisão do proprietário (são terceiros; hoje mostra cargo, contexto e data).

### Modelos do Nexus (decisão do proprietário, 2026-11-30)
- ✅ Roteador: `gpt-6-luna` (GPT-6 Luna). Resposta: `gpt-6.1-terra` (GPT-6.1 Terra). IA ligada (`NEXUS_ENABLED=true`).
  Chave como segredo `NEXUS_LLM_API_KEY` na Cloudflare (colocada pelo proprietário). Testar no ar depois do envio.

### IA do Nexus no ar e assistente completo (pedido 2026-11-30)
- ✅ IA ligada no ar e testada (pergunta real: caminho proteger → rotear → buscar → responder). Corrigida a busca
  ("Entende" não é mais sinônimo de "CRM"; o nome do João não puxa a resposta "Quem é").
- ✅ Assistente completo: conquistar clientes (diagnóstico guiado: ramo, problema, o que usa hoje, prazo → resumo
  e indicação da solução → levar ao contato), responder e pesquisar no portfólio, atalhos (orçamento, currículo,
  falar com o João), saudação conforme a página. Sem número de WhatsApp dentro do chat (regra: só na seção Contato).
- ✅ Diagnóstico de clientes no Nexus (sem IA, sem custo): 4 perguntas com botões (3 numa página de ramo),
  indicação do sistema do ramo e das soluções, cartão de resumo com "Copiar e falar com o João" (vai ao Contato).
  Atalhos fixos: Quero um orçamento, Currículo (PDF), Falar com o João. Sugestões e saudação conforme a página.
  A IA convida para o diagnóstico quando a pessoa tem um negócio.
- ✅ Nada do Claude fora da pasta: a configuração do painel foi para `beyond-code/.claude/` (fora do GitHub);
  a memória do Claude está vazia.

### IA respondendo de verdade e agente com ferramentas (pedido 2026-11-30)
- Problema visto no ar: às vezes vinha resposta pronta (ex.: "o que é MCP?" caía em "Eu só falo do portfólio").
- ✅ Agente com ferramentas: `gpt-6-luna` raciocina e chama ferramentas (buscar_portfolio, ler_pagina,
  listar_solucoes, abrir_pagina, iniciar_diagnostico; até 3 rodadas, resultados curtos para poupar tokens);
  `gpt-6.1-terra` responde só com o que foi consultado. "Fora do tema" só depois de pesquisar.
- ✅ Diagnóstico de botões só com "Quero um orçamento" (o resto a IA responde e convida); a IA também pode abrir.
- ✅ Limites 10/min e 80/dia por pessoa; navegadores antigos aceitos (scripts continuam bloqueados);
  a IA usa os fatos aprovados com as próprias palavras.

### Tudo pela IA, PDF cortado e segurança (pedidos 2026-11-30)
- ✅ "A IA deve responder tudo que der": fora do tema e diagnóstico de clientes agora pela IA
  (`registrar_diagnostico`); botões só se a IA estiver fora. Só a recusa de dados pessoais segue como regra fixa.
- ✅ Causa de "a IA não responde" no ar: pedido da ficha sem Origin era recusado (403) e o chat ficava sem IA. Corrigido.
- ✅ PDF do currículo cortado nas laterais: corrigido (1 página, margens brancas iguais, sem telefone/e-mail).
- ✅ Revisão de segurança respondida (ver STATUS.md). Recomendado ao proprietário: limite de gasto mensal na OpenAI.
- ✅ Enviado e testado no ar pelo terminal desta máquina (MCP, Entende.ai, fora do tema, injeção, CPF, orçamento).
- ✅ Proteção contra prompt injection reforçada (pedido 2026-11-30): histórico forjado e trechos não viram regra.


### Plano mestre de refatoração (pedido 2026-11-30)
Documento do proprietário: `plano_refatoracao_portfolio_claude.md` (Downloads), copiado para
`docs/referencia/plano-refatoracao-2026-11-30.md`. Pede refatorar o portfólio existente (não recriar)
para ficar mais profissional, objetivo e editorial, com menos informação simultânea e mais evidência.
- ✅ P0: diagnóstico e conferência do inventário (ver `docs/DIAGNOSTICO-REFATORACAO.md`).
- Proprietário respondeu (2026-11-30): "assuma papel de sênior, RH e empresa e faça o que você
  recomenda... precisa estar bem feito". Decisão assumida por mim, registrada aqui:
  enxugar sem apagar nada, **manter** o 3D, a esfera e o "do vaso ao algoritmo", **manter** as
  4 visões (só mais enxutas) e começar pela credibilidade.
- ✅ Cases no padrão de 10 pontos (contexto, problema, minha parte × a do time, caminho da informação,
  decisões com o que cada uma custa, dificuldades, resultado com fonte, limites e evidência) em
  Entende.ai, Draiven, Nanomed e Menino do Vaso.
- ✅ Hero refeito (pedido do proprietário: "menu em cima, menu em baixo"): o seletor de visão sai do
  hero e fica só no menu do topo, junto com o "Copiar link"; os 4 contadores saem do topo e dão lugar
  à graduação e à certificação AWS. Sobraram duas ações e uma dica de rolagem.
- ✅ Home "Tudo" enxuta (pedido 2026-11-30): de 18 seções visíveis para 9. Nada apagado — o que saiu
  continua inteiro na visão que pede por ele (Recrutador, Empresa, Dev) e nas páginas dedicadas, com
  a seção "Daqui em diante" dando o caminho de cada um.
- ✅ Hero com cara de portfólio (pedido 2026-11-30): assinatura "Do vaso ao algoritmo", retrato,
  nome e cargo legíveis, a frase grande, onde estou hoje (com link para o case), duas ações e as
  credenciais numa linha.
- ✅ Até 6 destaques em projetos (os outros 13 no arquivo, com filtro).
- ✅ Fluxo "Do formulário ao WhatsApp" que parava na Validação (pedido 2026-11-30): corrigido.
- ✅ Hero próprio de cada visão e estrutura de cada jornada revista com olhar de RH, empresa e dev
  (pedido 2026-11-30).
- ✅ Páginas de projeto com problema, de onde veio, decisões com o preço de cada uma e limites
  ("o que este projeto não é"), nos seis destaques.
- ✅ VIDA+ (resposta do proprietário, 2026-11-30): TCC de um time de enfermagem de Carazinho (RS) que
  procurava voluntários; ele se voluntariou e desenvolveu a plataforma inteira sozinho.
- ✅ As 27 soluções agrupadas em 5 frentes, com o benefício de cada uma e teste que segura.
- ✅ Medição (pedido 2026-11-30, "tudo nesta máquina"): script de auditoria local, sem instalar nada
  e sem mandar nada para fora. Zero violações de acessibilidade nas 11 páginas e 5 fluxos críticos passando.
- ✅ Painel do Nexus (pedido 2026-11-30): atalhos num menu de três pontinhos, sem barra de rolagem
  na abertura, e o seletor do topo passou a acompanhar a troca de visão feita dentro do chat.
- ✅ "Plataforma de lojas sem código" (pedido 2026-11-30): o nome dava a entender que ele não
  programou. Virou "Plataforma de e-commerce multiempresa", com a stack real (TypeScript, React,
  Node, Tailwind, Supabase) e o papel "Construí a plataforma inteira, sozinho".
- ✅ **Pedido 2026-11-30:** "o sistema ao vivo tem que funcionar mesmo, animações completas em todas as
  funcionalidades e simulações; tudo precisa parecer real, não só as telas básicas — precisa impressionar."
  Varrido tudo: 12 páginas com cada controle clicado (0 mudos), 5 fluxos críticos no script de auditoria,
  as 8 cenas de ramo, os 7 demos do laboratório, as 3 abas do /whatsapp e a bancada de ferramentas.
  Corrigidos: simulador que não estava no /laboratorio, setas das recomendações que não andavam,
  "sortear" que parecia quebrado, agenda desenhada como kanban, cena da clínica vazia e rota da
  transportadora sem nome de parada. A auditoria repete essa varredura a cada rodada.

### Nexus falando: voz, atalho global e tour narrado (pedido 2026-11-30)
Pedido do proprietário: "queria usar a IA do GPT que estou usando (luna 6 ou terra 6.1) para fazer o Nexus
falar; acionar tutorial guiado e ele começa a falar; perguntar em qualquer lugar apertando um atalho e ele
fala. Uma coisa bem completa, pesquise bem como fazer isso." Complemento: "escreva também o que seria
interessante ele fazer, até para impressionar recrutadores e mostrar aprofundamento técnico, e para empresas;
como agente, o que é legal fazer e como funcionaria."
- ✅ Pesquisa feita na documentação oficial da OpenAI (leitura sem janela, nada enviado para fora):
  modelos de voz, preços, chave efêmera, WebRTC, VAD, ferramentas no canal de dados.
- ✅ Plano completo escrito em `docs/NEXUS-VOZ.md` (arquitetura em 3 camadas, custo por conversa,
  atalhos, segurança, o que o agente deveria fazer para recrutador/empresa/dev, fases e riscos).
- ✅ Pesquisa do que deu certo e do que deu errado na prática (fóruns, Hacker News, postmortems): seção 8 do plano,
  com 10 ajustes concretos que isso provocou no plano.
- ⏳ Aguardando decisão do proprietário: quais camadas construir e se autoriza o gasto da camada ao vivo.
  Nada implementado, nada gasto, nada publicado.

### Voz fora, chat completo (decisao do proprietario 2026-11-30)
- Proprietario: "nao vamos deixar como esta, so chat mesmo; porem veja o que mais o agente pode fazer para
  deixar ele completo, o que ele nao tem que falta ter, ja usando a IA que temos". Depois: "o que mais seria
  legal ele fazer" e "respostas mais humanizadas, sem parecer artificial".
- Voz **arquivada**: `docs/NEXUS-VOZ.md` fica como plano, nada implementado, nada gasto.
- Levantamento escrito em `docs/NEXUS-COMPLETO.md`: o que ele ja faz, 12 lacunas (A a L) com a ordem
  recomendada, uma secao inteira sobre resposta que nao parece de robo (lista de frases proibidas, o que
  colocar no lugar e verificacao automatica), 11 ideias novas e o que eu nao recomendo fazer.
- Pergunta do proprietario: "o que vai ter de novo, o que vai funcionar do jeito certo, o que mais seria legal".
  Respondido nas secoes 7 (julgamento honesto item por item: o que funciona sempre, o que depende do desenho,
  e os 4 itens que eu mesmo cortei ou mudei do que havia escrito) e 8 (11 ideias novas) de NEXUS-COMPLETO.md.
- Nada implementado ainda: esperando o proprietario escolher por onde comecar.

### Agente que fala em nome do Joao (pedido 2026-11-30)
- Proprietario: "quero deixar mais potente, mais humano; um agente que fala sobre mim, que responde por mim
  enquanto estou off, que fala tudo sobre mim que queiram saber; mais inteligente e humano; que faz propaganda
  de mim do jeito certo, sem parecer artificial; e que aprofunda mais nas coisas do site quando perguntam".
- Escrito em `docs/NEXUS-EM-NOME-DO-JOAO.md`: diagnostico de por que ele soa artificial (nenhuma frase do
  Nexus foi escrita pelo proprietario), tres arquivos de conteudo novos (voz, opinioes, historias),
  recomendacao de terceira pessoa com citacao dele, 8 regras de propaganda com evidencia em vez de elogio,
  o que mudar no motor para aprofundar (dois niveis de resposta, ler pagina antes do detalhe, 5 rodadas,
  revisor antes de enviar) e o ciclo do recado para ele responder depois.
- **50 perguntas para o proprietario responder** (secao 7). Sem isso o resto e maquiagem.
- ⏳ Esperando: ele responder as perguntas (aqui no chat ou direto no arquivo) e decidir se recado fica
  guardado no servidor (por padrao NAO fica, pela regra 1).

### Mais humano, mais fundo, com pé no chão no gasto (pedidos 2026-11-30)
- Proprietário: "pode até subir um pouquinho os limites de gasto, respostas etc., porém quero algo econômico
  no possível, mas bom, humano, útil, com funcionalidades". Depois: "pode fazer as perguntas", "o que você
  recomenda analisando tudo, qual seria o agente ideal" e "use agentes e skills no que precisar, porém não
  gere notificação no Claude; tudo fica na nossa pasta".
- ✅ Motor: dois níveis de resposta (curta / até 250 palavras quando pedem detalhe), regras de estilo contra
  tique de robô, propaganda com fato em vez de adjetivo, 4 rodadas e 6 turnos no pesquisador. Nenhuma
  chamada de IA nova.
- ✅ Limites subidos com pé no chão (ver CHANGELOG). **Não enviado ao ar**: precisa de autorização.
- ✅ Testes: 38 do Worker (eram 33) e 172 do site, `pnpm check` sem erro.
- ✅ Recomendação do agente ideal: seção 0 de `docs/NEXUS-EM-NOME-DO-JOAO.md`.
- ✅ Rodada 1 da entrevista respondida (10 perguntas). Original sem correção em
  `docs/referencia/entrevista-nexus-2026-11-30.md`; organizado em `apps/web/src/content/voz.yaml`
  (12 entradas, só ortografia e pontuação corrigidas, `status: draft`, ainda não ligado ao Nexus).
- ⏳ Decisões pedidas ao proprietário: (1) família e noiva podem aparecer no site? hoje o Nexus recusa
  perguntas sobre família; (2) a resposta do assistente do Hub detalha um produto da Entende.ai — pode
  ser pública, inteira ou curta? (regra 4); (3) o que quis dizer num trecho da resposta dos dois anos (original em `docs/referencia/`).
- ⏳ Rodada 2 da entrevista enviada.

### Agente impressionante, imersivo, seguro e humano (pedido 2026-11-30)
- Proprietário: "quero deixar o agente impressionante para quem conversa com ele, que seja imersivo, que
  seja seguro e que seja humano".
- Próximos passos propostos (sem depender das respostas dele): mostrar o que o Nexus está fazendo enquanto
  pesquisa e acender no site a seção que ele está citando (imersivo); trecho da fonte na resposta (prova);
  ligar o `voz.yaml` só com as entradas públicas, com cartão de citação e um teste que impede entrada
  `pendente` de chegar ao site (seguro + humano).
- Aviso dado: `apps/web/src/content/experiences.yaml` foi alterado fora desta sessão às 14:00 e está com
  YAML quebrado nas linhas 61–62 (`pnpm check` falha). Não mexi: esperando o proprietário.

### Decisões do proprietário sobre o que o Nexus pode falar (2026-11-30)
- ✅ Entende.ai: pode dizer que ele criou o assistente do Hub e que é um dos principais produtos, por cima;
  sem entrar em como funciona. Versão curta pública no `voz.yaml`, detalhe interno guardado com `publico: nao`.
  Regra no prompt: sobre empresas e produtos delas, só o que está nos trechos, mesmo no modo detalhe.
- ✅ Vida pessoal: pode falar da noiva, dos pais e do sonho **quando perguntarem**. Tirei "namorada",
  "esposa" e "família" da recusa automática (`flow.ts` e `agent.ts`); CPF, idade, endereço e nascimento
  continuam recusados. Regra no prompt: nunca puxar o assunto, nunca dar nome ou dado de outra pessoa.
- ✅ Testes novos: `voz.test.ts` (6) e 2 no Worker. Total: 40 Worker + 178 site.
- ❌ Pedido de inventar as histórias da rodada 2 (bug, quando travou, cliente): não feito, porque história
  inventada apresentada como real é o que o Nexus é proibido de fazer. Refiz as perguntas com pistas reais.
- ⚠️ Atenção: o `experiences.yaml` (editado fora desta sessão) diz que o assistente usa "busca nos
  documentos (RAG) e um grafo de passos" — isso vai além do "só por cima" decidido. Não mexi no arquivo.

### Respostas do proprietário (2026-11-30)
- ✅ **Docker**: ambiente local (imagens e contêineres) nos projetos da Entende.ai, no VIDA+ e na
  plataforma de lojas, para testar antes de produção. Entrou nas três stacks e no FAQ.
- ✅ **Entende.ai**: ele criou o assistente do Hub, hoje um dos principais produtos da empresa.
  Escrito **só por cima**, seguindo a decisão registrada acima: autoria e importância, sem como funciona.
  (Eu tinha escrito "busca nos documentos (RAG) e um grafo de passos" — o aviso de outra sessão neste
  arquivo estava certo, e eu mesmo tirei as duas linhas que eu havia editado.)
- ✅ **Preço e suporte**: seção criada por mim, a pedido dele ("crie você isso"), sem inventar valor.
  Faltam três definições dele: período de acompanhamento, plano de suporte mensal e se quer mostrar faixa.
- ⏳ Continuam abertas: tamanho do time e janela do "20% → 100%", modelo de trabalho (remoto/híbrido),
  depoimentos de clientes, nomes de quem recomendou.

### "Já documentou tudo pra fazer?" (pergunta do proprietário, 2026-11-30)
- ✅ Tudo junto num documento só: `docs/NEXUS-ESPEC.md` (regras fixas, o que já faz, os 8 próximos itens
  com o que a pessoa vê, como funciona e como saber que ficou certo, o que não vai ter e as pendências dele).
  Os três documentos anteriores ganharam um aviso apontando para ele; o `CLAUDE.md` também aponta.

### Sua voz no chat + modo consultor + cotação pelo WhatsApp (pedidos 2026-11-30)
- "Sim, começa" (item 1 da especificação): ✅ `voz.yaml` ligado ao Nexus. Só entradas `publico: sim`; as de
  vida pessoal só quando perguntam. Cartão de citação com a frase dele. Conferido no site local: 13 entradas no
  `conhecimento.json`, nenhuma privada, o detalhe interno da Entende.ai ausente e o cartão aparecendo.
- "Além do recrutador, empresas podem pesquisar, chegar numa ideia, um produto mesmo que eu não tenha ainda;
  convencer empresas, mas só quando a IA achar que é empresa querendo um sistema": ✅ modo consultor no prompt
  (entende, propõe, mostra o mais parecido, diz o que ainda não fez igual, sem preço). Recrutador e dev não
  recebem oferta de orçamento.
- "Um sistema de fazer cotação; me envia uma mensagem no WhatsApp do que a pessoa estava querendo e aí eu vejo
  preço e o primeiro contato": ✅ o pedido de cotação (ramo, problema, como fazem, prazo, ideia desenhada e o
  trabalho mais parecido) vai pronto no botão de WhatsApp da seção Contato. **A pessoa envia do WhatsApp dela**:
  é o único jeito sem pagar API do WhatsApp e sem guardar dado de visitante no servidor (regras 1 e 5).
  Conferido no site local.
- ⚠️ O caminho com a IA (cartão aparecendo numa resposta real e o modo consultor conversando) não foi testado
  ao vivo: exige a chave da OpenAI e gasta. Testado com modelo falso nos testes e com conversa salva no navegador.

### Teste com IA, respostas sobre as empresas e convite de 5 s (pedidos 2026-11-30)
- "Pode testar" (com a IA de verdade): ⏳ falta a chave no Worker local. Ela só existe como segredo na
  Cloudflare; não posso digitar nem manusear chave. O proprietário cria `.dev.vars` (já no .gitignore) e eu rodo
  o Worker local e as perguntas. Build feito: 13 respostas dele no conhecimento, detalhe interno fora.
- "O que faz na Entende.ai, na Draiven, no Menino do Vaso deveria falar mais; só falou 20 a 100% do CRM, cru;
  deveria usar a informação e realmente conversar": ✅ respostas aprovadas das quatro experiências reescritas com
  o conteúdo do próprio site (papel, o que fez, resultado). Modo panorama: pergunta sobre o trabalho num lugar
  responde em até 120 palavras, conversado, juntando a página da experiência, e o pesquisador lê essa página.
- "Quando entra, dá 5 segundos e aparece o chat com um balãozinho bonitinho: pergunte qualquer coisa sobre o
  João no Nexus": ✅ o convite já existia (6 s); agora aparece aos 5 s com o texto novo, fica 15 s e, se a
  escolha de visão estiver aberta, espera ela fechar. Conferido no site local.

### Publicar para testar no ar (pedido 2026-11-30) — ⚠️ foi para a conta errada
- Proprietário: "pode publicar, não tem problema" e "apenas neste PC".
- Antes: testes 47 + 184, `pnpm check` e build passando. Um teste pegou uma piora no modo sem IA (a resposta da
  Entende.ai não citava o nome da empresa e o agente local respondia com um trecho cru); corrigido antes de enviar.
- ⚠️ O `wrangler deploy` desta máquina está logado em **outra conta da Cloudflare** ,
  não na do site (`joaositta28`). O portfólio novo foi para um endereço dessa outra conta
  (versão 3ecbb91a). O site de verdade **não mudou**. Na outra conta a IA está desligada (sem chave), então nada
  gastou. Já existia um "portif-lio" lá (7 arquivos iguais já estavam enviados).
- ⏳ Decisões do proprietário: apagar o "portif-lio" dessa outra conta? E, para publicar no site de
  verdade, o wrangler precisa estar logado na conta dele (`joaositta28`): o login é ação dele.
- Proprietário (2026-11-30): "não, não faz nada" e logo depois "digo, não é para notificar ninguém".
  Entendido como: não avisar ninguém (nenhuma mensagem, e-mail, notificação ou outra sessão). Nada foi avisado.
  Nada apagado, nada publicado de novo, login não trocado. As duas decisões acima seguem abertas.
- Proprietário (2026-11-30): "Cloudflare só sobe no repositório que te dei" (github.com/victorsitta/Portif-lio,
  branch main) e depois "nada sai pra fora, não muda nada". Decisão: **parar aqui**. Sem commit, sem push,
  sem apagar a cópia dessa outra conta, sem trocar login. Publicar o site de verdade = commit + push
  no repositório, e só quando ele pedir (regra 6). Nunca usar `wrangler deploy` desta máquina.
- Proprietário (2026-11-30): "não quero na conta errada", "tira de lá, corre" e "não quero que use
  Cloudflare de lá". ✅ `portif-lio` apagado da outra conta (o endereço de lá agora dá 404; o que já
  existia lá antes também saiu). Site de verdade (`joaositta28`) conferido: no ar (200), sem mudança.
  Regra 7 do `CLAUDE.md`: nunca usar a outra conta da Cloudflare nem `wrangler deploy` desta máquina.
- Proprietário (2026-11-30): "tudo no repositório"; "só quero commit e push para a Cloudflare atualizar sozinha
  pelo GitHub"; "eu faço as perguntas". ✅ Antes do envio, tirado do que é público: o detalhe interno do
  assistente da Entende.ai (foi para `docs/referencia/voz-privado.yaml`, fora do GitHub), o nome da outra conta
  da Cloudflare e um trecho cru de resposta dele. Testes 47 + 184, check e build passando. Commit `c0110b1` em
  `main` (repositório renomeado para github.com/victorsitta/Portf-lio; endereço local atualizado). A Cloudflare
  publicou sozinha em ~2 min: o site no ar já tem as 13 respostas dele e a IA ligada. As perguntas de teste ficam
  com o proprietário.
- ✅ Apagados os 5 arquivos que o app do Claude salvou fora da pasta (4 fotos do site local e 1 trecho de texto). Memória do Claude vazia.

### Projetos à frente, menos texto, certificados (pedidos 2026-12-29)
- ✅ "No Recrutador e na Empresa só tem um monte de texto": projetos ("Trabalhos selecionados") sobem para logo depois do
  resumo no Recrutador e no Tudo, aparecem na Empresa (antes não apareciam) e ficam em 4º no Dev. Cartão com tela,
  uma frase, "Abrir o site" e "Ver telas".
- ✅ Tirados do Recrutador os blocos "IA aplicada, sem misturar", "O que cada credencial comprova", "A stack, com contexto"
  e "Qualidade, medida". Preço na home da Empresa: só os 3 passos e link para o detalhe.
- ✅ "Espaço enorme no meio": espaçamento vertical das seções reduzido.
- ✅ "Refatore o que quiser, globo fica": experiência virou um cartão compacto por empresa; "Por que me contratar" em 4
  cartões pequenos; linha do tempo com o atual em cima e o período escrito; globo mantido.
- ✅ "Melhore o chat": sugestões do Nexus por visão e 3 respostas novas (demonstração no ar, onde ver o código, como funciona).
- ✅ "Mostra os principais selos, o resto clica para ver": home com os 4 selos AWS; `/certificacoes` com os 4 em destaque,
  mural de badges e a lista completa recolhida por tipo (Formação e Certificações abertas; Badges, Cursos e Carreira fecham).
- ✅ Lista do LinkedIn colada pelo proprietário: cadastrados 16 badges do Google e 3 da Anthropic (dez 2026) e as datas da
  AWS AI Practitioner (dez 2026, válida até dez 2029) e do Amazon Connect Fundamentals (dez 2026). Total: 55 credenciais.
- ✅ "Tente achar na internet o badge de cada um": lido o perfil público do Credly pelo terminal desta máquina; baixados 6
  selos do Google (Terraform, Rede, Multiagente, Gemini app, ADK, Load Balancing). Links de verificação da AI Practitioner
  e do Amazon Connect estavam **trocados**: corrigidos. Cloud Practitioner e re/Start agora apontam para o selo exato.
- ⏳ Sem imagem (não estão no Credly): 17 badges do Google Skills e 3 da Anthropic. Precisa do link do perfil público do
  Google Skills ou dos arquivos.
- ⏳ Não cadastrados, por não ter certeza se já são os mesmos itens do site: "Escola da Nuvem Cloud Practitioner" e
  "Certificado de Conclusão" da Indicium.
- ⏳ PDF do currículo não foi regenerado (não mudou). Nada commitado nem publicado.

### Publicação e projetos completos (pedidos 2026-12-29, tarde)
- ✅ "Se tiver perfeito para você pode subir": commit `c9d6e63` e push na `main`; site no ar conferido pelo terminal (200, página de certificados nova).
- 🔄 "Cada projeto precisa estar completo em todos os sentidos, cada funcionalidade, cada demonstração":
  - ✅ As 5 demonstrações respondem no ar (CloudScale, Menino do Vaso, VIDA+, EcoS, Renda Visível).
  - ✅ Página própria para 8 projetos de estudo, escrita a partir do README público de cada repositório (lido pelo
    terminal): agentes LangChain/LangGraph, TCC na AWS, StudyQuest, PneumoLogic, Bayesian, A*, Markov e AWS Cloud
    Engineering. São 15 projetos com página; página sem telas não mostra a seção de telas.
  - ⏳ Sem página: `n8n-projeto`, `reconhecimento-facial` e `sistema-bancario` (sem README) e `relogio-digital` (exercício simples).
  - ⏳ Sem prints: os 8 novos (não têm tela ou não têm demonstração no ar) e o CloudScale, que tem só 1 tela.
- 🔄 "Cada coisa que falei que sei (API do WhatsApp e outros) precisa estar completo": Express, shadcn/ui, IAM, SNS e
  CloudWatch agora apontam para o projeto que comprova. ⏳ Seguem sem prova ligada: Hardware (Arduino, ESP32, CLPs),
  marketplaces (Mercado Livre, Shopee, TikTok Shop, Magalu), Docker, CI/CD, Linux, SQL, e os itens de estudo de IA e AWS.

### "Corrige tudo que achou e sobe" (pedido 2026-12-29)
- ✅ Página para mais 3 projetos, a partir do código público (lido pelo terminal): reconhecimento facial, sistema
  bancário e relógio digital. São 18 projetos com página.
- ✅ Link quebrado: o repositório `n8n-projeto` dá 404 no GitHub; o botão "Código" desse projeto saiu.
- ✅ Cada grupo de competências ganhou o link "Prova" (onde usei, projeto, case, demonstração do WhatsApp ou certificado).
  Hardware aponta para os técnicos em Mecatrônica e Aviônicos; marketplaces, para o case da Nanomed.
- ✅ Nexus: "Como ele organiza o código?" e "Ele faz sistema para a minha empresa?" agora respondem certo.
- ✅ Check 0 erros, 52 + 184 testes, build 94 páginas, 11.061 links sem quebra. Publicado por commit + push.
- ⏳ Continua faltando: prints dos projetos de estudo, mais telas do CloudScale, página do painel n8n (sem código
  público), imagem de 20 badges, e as decisões do proprietário listadas em `docs/STATUS.md`.

### AgroMonitor entre os principais (pedido 2026-12-29)
- ✅ AgroMonitor volta ao portfólio (estava fora a pedido desde 2026-11-28), em 2º lugar, logo depois do Menino do Vaso.
  Página com 15 telas, vídeo narrado (3min16, 16 MB, em `public/videos/`), passo a passo, decisões e limites, a partir do
  README, da wiki e das imagens que ele enviou. Dados das telas conferidos: fictícios.
- ✅ "Só um": a loja do Menino do Vaso e a plataforma de e-commerce viraram um projeto só, com 22 telas (17 do painel e 5
  da loja). O endereço antigo `/projetos/menino-do-vaso-loja` redireciona. Saíram 2 telas da loja (Coleções e Sobre).
- ✅ Saiu dos principais: EcoS (projeto em grupo). Continua em `/projetos`, com página própria.
- ✅ Nexus: resposta "O que é o AgroMonitor?" e AgroMonitor na lista de demonstrações.
- ⏳ A wiki e o vídeo não estão no GitHub do AgroMonitor (dão 404), então a página não aponta para eles lá.
- ✅ Publicação autorizada em 2026-12-29 ("e ai publica tudo"), junto com o Nexus abaixo.

### Nexus tira dúvidas do AgroMonitor (pedido 2026-12-29)
- ✅ 16 dúvidas com resposta própria em `src/content/duvidas.yaml` (como funciona, avisos, limites, grãos, aeração, sensor
  parado, internet, instalação, preço, cargas, relatórios, acesso, tecnologia, dados simulados), tiradas do README e da wiki.
- ✅ Vale para a IA do servidor e para o agente local. Só entra quando a pergunta, a conversa ou a página é do AgroMonitor.
- ✅ Na página do AgroMonitor, o chat já sugere perguntas sobre ele.
- ✅ Preço: não diz valor, porque a tabela do site do AgroMonitor está marcada como estimada.
- ✅ Título e descrição do AgroMonitor para o LinkedIn: entregues no chat.

### Página de projeto: imagens primeiro (pedido 2026-12-29)
- ✅ "Tem muito texto em cima até chegar nas fotos": a 1ª tela abre a página, depois vídeo e telas. Explicações no fim.
- ✅ Abertura enxuta: nome, uma frase, botões e atalhos (Vídeo, Telas, Como funciona, Decisões). Vale para todos os projetos.
- ✅ Telas em grade, com legenda curta; no AgroMonitor a página caiu de 13.300 para 7.000 px. Nenhuma tela ou texto saiu.
- ✅ Publicação autorizada em 2026-12-29 ("Pode subir").

### VIDA+ e LoveDev Hub no portfólio e no README (pedido 2026-12-29, via outras duas sessões)
- ✅ VIDA+: 15 telas novas (antes só páginas públicas), textos e stack conferidos na wiki do repositório. Saíram duas
  informações erradas: Supabase Edge Functions e tempo estimado na fila.
- ✅ LoveDev Hub: página nova com 8 telas do modo demonstração. O repositório é privado, então não há link para código.
- ✅ Menino do Vaso explica que roda no módulo de Vendas do LoveDev Hub.
- ✅ Nexus responde o que são o VIDA+ e o LoveDev Hub. PDF do currículo refeito.
- ✅ README do perfil com os dois. O link do LoveDev Hub só abre depois de publicar o portfólio: **portfólio primeiro**.
- ✅ Crédito do VIDA+ definido por ele: construiu sozinho; a turma de enfermagem deu as ideias e disse o que precisava.
  Corrigido no portfólio, no README do perfil e no rodapé e README do VIDA+ (publicação autorizada: "Pode publicar").
- ✅ Publicação autorizada em 2026-12-29 ("pode subir").

### Seis repositórios com README, wiki e imagens (pedido 2026-12-29, via outra sessão)
- ✅ Telas em 6 páginas: CloudScale (4), TCC na AWS (1), LangGraph (1), PneumoLogic (1), Nuvem de Markov (3), Bayesian (2).
- ✅ Corrigido, conferido no código: no LangGraph o supervisor é uma regra em Python, não decisão do modelo; não há exemplo de
  resposta no repositório. No TCC, fica escrito que não está publicado na AWS e o que falta.
- ✅ README do perfil: capa nova do CloudScale, link da wiki e textos corrigidos.
- ✅ Celular (375 px): moldura da tela passava da margem quando o nome era longo; corrigido.
- ✅ Publicação autorizada em 2026-12-29 ("pode subir").

### Site: cursor, páginas por visão e modal de entrada (pedido 2026-12-29)
Texto enviado por ele. Ordem dada: "faça primeiro o github readme e depois isso no repositório".
- ✅ Publicado em 2026-12-29. Bolinha do mouse: em cima dos menus vira um anel vazado, sem ampliar, para dar para ler.
- ✅ Publicado em 2026-12-29. Recrutador, Empresa e Dev viram páginas independentes, com redirecionamento de verdade.
- ✅ Publicado em 2026-12-29. A home é a que tem tudo. A escolha de visão abre como modal por cima; "ver tudo" só fecha; outra opção vai para a página.
- ✅ Publicado em 2026-12-29. No modal, animação simulando o clique nas visões, para quem não lê entender.
- ✅ Publicado em 2026-12-29. Tentar que o indexador do Google não pegue o modal ao carregar a página.

### Currículo completo como o README (pedido 2026-12-29)
"veja se o currículo tá profissional, mostra tudo que sou; recrutador não fica em dúvida do que eu faço e do que sou capaz".
- Título com "Automação e agentes de IA" e "2x AWS Certified"; resumo com o resultado do CRM e o assistente de IA do Hub.
- Projetos: AgroMonitor, plataforma de e-commerce, VIDA+ e um item com os agentes de IA (Nexus, CloudScale, multiagente, RAG no n8n).
- Competências em 6 áreas, iguais ao README; prêmios do Transforme-se na formação; Google Cloud Skill Badges e Imersão Alura/ONE nas credenciais; link do Google Skills no cabeçalho (saiu o "Contato pelo portfólio", que repetia e-mail e telefone).
- Sem "Ver contexto" na impressão. PDF regenerado nesta máquina (`pnpm cv`), uma página.
- ✅ Publicado em 2026-12-29 ("Pode publicar").

### README do perfil, quinta versão, minimalista (pedido 2026-12-29)
"projetos com cara de animação, criança; quer coisa profissional"; "deixa à vista a stack principal"; "minimalista, bonito"; "bem completo".
- Stack principal em destaque: Node.js, Python, TypeScript, Webservices e 2x AWS Certified. Tecnologias por área, com Google Cloud, Vercel, Netlify, Airtable, GPT, Gemini, MiniMax, LangGraph e machine learning.
- Projetos com a tela real, sem cartão colorido. Sem emoji, sem animação, sem botão colorido.
- Badges baixadas do Credly e do Google Skills (25 do Google: 6 à vista, 19 recolhidas).
- "deixe bonito no celular também; às vezes vem pelo LinkedIn e pelo celular": projetos um embaixo do outro, tela inteira (2:1) e texto embaixo; conferido em 375 px sem rolagem lateral. Certificações logo depois da experiência; e-commerce junto de automação; tela do painel no VIDA+.
- ✅ Publicado em 2026-12-29 ("Pode publicar"), commit 6e32180 em victorsitta/victorsitta.

### README do perfil, quarta versão (pedido 2026-12-29)
"ainda não gostei"; "pense no readme ideal, veja os famosos, o que dá certo pro ramo e faça".
- Estudo de 13 perfis: pouco texto (até uns 200 palavras), saudação, tópicos curtos, ícones das tecnologias, botões de contato, projetos em cartões pequenos. Imagens de serviços externos quebram: guardar tudo no repositório.
- "deixe mais completo", "profissional e completo com tudo que precisa ter": entraram experiência, habilidades por área, agentes de IA, mais projetos, formação, prêmios e recomendação.
- Botões do topo com WhatsApp direto (número enviado por ele para o GitHub, exceção à regra 3), Credly e Google Skills.
- ✅ Publicado em 2026-12-29 ("Pode publicar tudo").

### README do perfil, terceira versão (pedido 2026-12-29)
Pedido: "ficou feio", "falar sobre mim realmente", "que um especialista vai gostar", "bonitinho mostrando o que sei".
- ✅ Peças desenhadas (capa com foto, trajetória, o que sei fazer, quatro projetos), com versão de celular. Cada projeto mostra decisão, preço e limite.
- ✅ Publicado em 2026-12-29 ("Pode publicar"). Prévia em `docs/github-perfil/previa.html`.

### Commits só na conta pessoal (pedido 2026-12-29)
"isso só dá commit e minha pessoal, não aqui do Claude da empresa".
- ✅ Commits saem só com o nome e o e-mail pessoal dele. A partir de agora, sem a linha "Co-Authored-By: Claude". Nunca usar o e-mail da empresa.

### README do perfil refeito (pedido 2026-12-29)
Pedido: "ta feio", "ta cheio de informação jogada", "fale mais sobre mim", "profissional mesmo".
- ✅ Versão nova em `docs/github-perfil/` (abrir `previa.html`): sobre ele no começo, quatro projetos, sem botões coloridos, cartões nem tabela de provas.
- ✅ Publicado no perfil em 2026-12-29 ("Pode publicar").

### README do portfólio e vídeo novo do AgroMonitor (pedido 2026-12-29)
- ✅ README do repositório refeito, com telas do site (`docs/readme/`), Nexus, decisões e como rodar. O antigo dizia "nada publicado".
- ✅ Vídeo do AgroMonitor trocado pela versão nova que ele mandou; prévia em movimento no README do perfil.

### README do perfil do GitHub (pedido 2026-12-29)
- ✅ Novo README em `docs/github-perfil/` (`README.md`, imagens em `img/` e `previa.html` para ver). Só fatos já aprovados no site.
- ✅ Corrigido em relação ao atual: link quebrado do AgroMonitorBackend, "StudyCast" (é StudyQuest) e AgroMonitor descrito com
  ESP32/MQTT, que não está no código.
- ✅ Versão completa ("mostre tudo que eu sei, credenciais, provas, não só texto"): 4 cartões de prova clicáveis, tabela
  "o que sei fazer → prova", 6 projetos com imagem, 10 selos oficiais, stack com logos, formação e uma recomendação.
- ✅ Navegador: quando precisar, usar o Chrome desta máquina ("João Entende.ai").
- ⏳ Proprietário vai mandar mais coisas para entrar.
- ✅ Publicação em github.com/victorsitta/victorsitta autorizada em 2026-12-29 ("pode subir"). Não vai a `previa.html`.
