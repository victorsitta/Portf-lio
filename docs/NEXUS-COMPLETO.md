# Nexus: o que falta para ele ficar completo (só chat, com a IA que já temos)

> **Documento que vale agora: `docs/NEXUS-ESPEC.md`.** Este fica como histórico.


> Decisão do proprietário em 2026-11-30: **voz fica de fora.** O Nexus continua só em texto, usando
> `gpt-6-luna` (pesquisa e ferramentas) e `gpt-6.1-terra` (resposta). O plano de voz fica parado em
> `docs/NEXUS-VOZ.md`, sem nada implementado.
> Tudo nesta lista roda com os modelos que já estão ligados — **nenhum custo novo por visitante**, só mais
> trabalho de código. O que muda o gasto é o número de chamadas, e as ferramentas novas são de leitura local
> (não chamam IA de novo).

## 1. O que ele já faz hoje

- Pesquisa o portfólio inteiro e responde **só com o que consultou**, com os links das fontes embaixo.
- 5 ferramentas: `buscar_portfolio`, `ler_pagina`, `listar_solucoes`, `abrir_pagina`, `registrar_diagnostico`.
- Diagnóstico de empresa em 4 perguntas, uma por vez, e gera o resumo para mandar ao João.
- Muda o tom conforme quem está vendo (recrutador, empresa, dev).
- Tour guiado com texto fixo (sem IA, custo zero).
- Agente local de reserva quando a IA está desligada, no limite ou fora do ar.
- Limites de uso, ficha de acesso assinada, recusa de dados pessoais e defesa contra injeção de comando.

## 2. O que falta — por ordem do que eu recomendo

### A. Ele mostrar o código de verdade (`ler_codigo`) — a maior falta
Hoje ele **fala sobre** o trabalho; não **mostra** o trabalho. Um dev ou CTO pergunta "como você protegeu
esse chat?" e ele responde um parágrafo.

O que seria: uma ferramenta que lê uma lista fechada de arquivos do próprio repositório (`token.ts`,
`guard.ts`, `flow.ts`, `tour.ts`, um componente do site) publicados como JSON, igual ao
`conhecimento.json` que já existe. Ele responde a frase curta **e o trecho de código aparece do lado**,
com a decisão e o que ela custou (o portfólio já tem essas decisões escritas).

Por que é a primeira: é a coisa mais difícil de fingir num portfólio. E não custa IA nenhuma a mais —
é leitura de arquivo estático.

### B. "Cole a vaga" (`comparar_vaga`)
O recrutador cola a descrição da vaga. Ele devolve: onde o João encaixa, **com qual projeto como prova**, e
**onde não encaixa**. A parte do "não encaixa" é o que faz o resto ser acreditado.

No fim, gera uma folha de uma página com esse comparativo, pronta para imprimir ou mandar — no mesmo molde
do currículo que já sai em PDF. Sem dado pessoal.

Cuidado: a vaga colada é **dado, não ordem** (a defesa de injeção já existe e vale aqui também).

### C. Ele mostrar funcionando, não só abrir (`destacar` e `abrir_demo`)
Hoje `abrir_pagina` só leva a pessoa para o endereço. Faltam duas coisas que o tour já sabe fazer e o chat não:
- **`destacar`**: rolar até a seção certa e acender ela (não largar a pessoa no topo de uma página longa).
- **`abrir_demo`**: abrir a ferramenta do `/laboratorio` que resolve o problema que a pessoa acabou de
  descrever, **já com os dados dela preenchidos**, e explicar o que está acontecendo.

Isso fecha o pedido antigo de "tudo precisa parecer real, não só as telas básicas".

### D. Puxar o tour de dentro da conversa
"Me mostra o portfólio, mas foca em projetos" → ele começa o tour no passo certo. O tour e o chat hoje são
duas coisas separadas; junta-se com uma ferramenta `iniciar_tour(passo)`.

### E. Responder no idioma da pergunta
Hoje é só pt-BR. Recrutador de fora escreve em inglês e recebe português. É uma linha no prompt e os modelos
já fazem — ganho grande, custo zero.

### F. Atalho `Ctrl`/`⌘` + `K` em qualquer página
Abre o Nexus com o campo focado, de qualquer lugar do site. Era metade do pedido do atalho; **a parte que não
tem nada a ver com voz continua valendo** e é barata.

### G. Levar a conversa embora
Botão "copiar a conversa" e um resumo curto em 3 linhas que a pessoa manda para o colega ou para o João.
Hoje só o diagnóstico de empresa gera resumo; uma conversa de recrutador não gera nada. Nada fica no servidor.

### H. Link que reabre a resposta
`?nexus=<pergunta>` abre o site já com aquela pergunta respondida. Serve para o João mandar
"pergunta isso pro Nexus" e para o recrutador compartilhar com o time.

### I. Mostrar o trecho, não só o link
Hoje aparece o link da fonte. Mostrar **o pedaço exato** da página de onde a resposta saiu (duas linhas,
expansível) é o que transforma "confie em mim" em "confere você mesmo".

### J. Números sem chance de invenção (`consultar_numeros`)
"Quantos anos de experiência?", "quantos projetos?", "desde quando usa Astro?" — hoje isso depende de o
modelo achar o número num trecho. Uma ferramenta que devolve os números calculados do próprio conteúdo
(anos, contagens, datas) elimina a chance de errar justamente no que mais chama atenção.

### K. Bateria de avaliação (medir se ele erra)
Hoje há 169 testes de site e 33 do Worker, mas **nada que meça a qualidade das respostas**. Faltam ~40
perguntas reais com a fonte esperada de cada uma, rodando nesta máquina, e um número publicado:
quantas respostas citaram a página certa, quantas disseram "não encontrei" quando deviam.

É o item que mais mostra profundidade técnica de todos — porque é o que quase ninguém faz — e é também o
único jeito de saber se os itens de cima funcionaram.

### L. Lembrar entre visitas
Hoje a conversa vive só na aba (`sessionStorage`, 20 turnos). Quem volta no dia seguinte começa do zero.
Guardar no `localStorage` do próprio navegador (nada no servidor) permite "da última vez você viu os
projetos — quer continuar?".

## 3. Respostas que não pareçam de robô

Hoje a resposta é correta e curta, mas tem cara de assistente. O que denuncia uma IA não é o conteúdo, são
os tiques. Isto é a parte mais barata de todas (é prompt e interface) e a que mais muda a impressão.

### Lista de proibido (entra como regra no prompt)
- "Ótima pergunta!", "Claro!", "Com certeza!", "Espero ter ajudado", "Posso ajudar com mais alguma coisa?",
  "Como assistente...", "É importante notar que...", "Vale ressaltar".
- Repetir a pergunta antes de responder ("Sobre a experiência do João com React, ...").
- Adjetivo de folheto: "robusto", "escalável", "apaixonado por tecnologia", "soluções inovadoras".
- Lista com marcadores quando ninguém pediu lista.
- Travessão longo (—) e negrito no meio da frase: ninguém escreve assim no chat.
- Terminar **toda** mensagem com uma pergunta. Regra concreta: no máximo uma pergunta a cada três respostas.

### O que colocar no lugar
- **Detalhe concreto em vez de adjetivo.** "Ele é experiente em integrações" não diz nada. "No CRM da
  Entende.ai ele levou o preenchimento de 20% para 100% mexendo no fluxo, não no formulário" diz tudo.
  O portfólio já tem esses detalhes; é só proibir o adjetivo e obrigar o fato.
- **Admitir sem rodeio.** "Isso eu não sei" e "isso o João responde melhor que eu, está na seção Contato" —
  duas frases que fazem o resto ser acreditado.
- **Tamanho variado.** Às vezes uma linha. Às vezes três palavras: "Sim, desde 2024." A resposta de tamanho
  sempre igual é o maior sinal de automático.
- **Reagir antes de responder**, quando a pessoa conta algo: "400 pedidos por dia no WhatsApp é bastante" —
  e só depois a resposta.
- **Português falado**: "pra", "dá uma olhada", frase curta. Nada de sintaxe traduzida do inglês.
- **Lembrar do que já foi dito** e usar: "você falou de agendamento lá atrás — é o mesmo caso aqui".
- **Enquanto pesquisa, dizer o que está fazendo** em vez de três pontinhos: "procurando no projeto da
  Nanomed…". Isso também faz a espera parecer menor.
- **Ritmo de digitação irregular** no streaming (hoje chega em pedaços do modelo; variar levemente a entrega
  e fazer uma pausa curta na vírgula). Velocidade constante parece máquina.

### E medir isso, não só prometer
Uma verificação automática que roda nesta máquina em cima das respostas da bateria (item K) e **reprova** a
resposta que contiver qualquer frase da lista de proibido, que terminar em pergunta duas vezes seguidas ou que
passar de 60 palavras sem a pessoa ter pedido detalhe. Estilo deixa de ser gosto e passa a ser teste.

## 4. Mais coisas que seriam legais

- **"Tenho 3 minutos"** — a pessoa diz quanto tempo tem e ele monta o roteiro para caber: 3 min, 10 min ou
  "vim só confirmar uma coisa".
- **"Explica como se eu fosse leigo / dev / CTO / investidor"** — mesma informação, profundidade diferente.
  O site já tem as 4 visões; isso leva a ideia para dentro da conversa.
- **"O que deu errado?"** — ele conta a dificuldade real de um projeto, não o case bonito. Os cases já têm a
  seção de dificuldades. É a pergunta que recrutador técnico faz e quase nenhum portfólio responde.
- **Comparar dois projetos lado a lado** quando a pessoa está decidindo o que olhar.
- **"A gente usa Django e Vue"** → ele mapeia o que transfere do que o João já fez e o que ele teria que
  aprender. Honesto e específico.
- **Ele pergunta primeiro.** Em vez de só responder: "antes, o que você faz?" — e a partir daí tudo que ele
  mostra é escolhido para aquela pessoa.
- **Sugestões que mudam com a conversa** (hoje são fixas por página): três perguntas seguintes montadas a
  partir do que ele acabou de responder.
- **Ele percebe onde a pessoa está.** "Vi que você ficou um tempo na página da Nanomed — quer o detalhe
  técnico ou o resultado?" (só com o que o navegador já sabe, nada guardado no servidor).
- **"Resuma o João em um tweet"** → cartão curto, bonito, pronto para compartilhar.
- **Easter egg para dev**: digitar `/sudo`, `/stack` ou o código do Konami e aparecer algo escondido —
  o tipo de detalhe que um dev conta para outro.
- **Ele admite quando outra seção responde melhor** e já leva a pessoa até lá, em vez de tentar responder mal.

## 5. O que eu NÃO recomendo

- **Formulário dentro do chat** pedindo nome, empresa e e-mail do visitante (é o padrão de muitos portfólios
  com IA): contraria as regras de dados deste projeto e espanta. O Nexus pergunta o problema, não a identidade.
- **Simular uma entrevista técnica com o João**: parece esperto, mas qualquer resposta é invenção.
- **Falar de preço**: segue fora, como já está.
- **Avaliação de resposta (👍/👎) com registro no servidor**: só se ficar no navegador, sem guardar nada.

## 6. Minha recomendação de ordem

1. **Seção 3** (respostas que não parecem de robô) — é prompt e interface, sai no mesmo dia e é o que mais
   muda a impressão de quem chega.
2. **A** (mostrar o código) — maior ganho técnico, custo zero de IA.
3. **E** + **F** + **G** juntos — são pequenos e deixam o chat "inteiro".
4. **B** (cole a vaga) — o que mais fala com recrutador.
5. **C** (destacar e abrir demo com os dados) — fecha o "parecer real".
6. **K** (bateria de avaliação) — para provar que os quatro de cima funcionaram.
7. **I**, **J**, **D**, **H**, **L** depois, em qualquer ordem.

## 7. Vai funcionar do jeito certo? (honestidade item por item)

Nem tudo da lista é igual. Separei pelo que **decide** a resposta: quando é código, funciona sempre; quando é
o modelo julgando, pode errar.

### Funciona sempre (quem decide é o código, não a IA)
- **I. Mostrar o trecho da fonte** — o trecho já está na mão quando a resposta é montada. É só exibir. Risco zero.
- **A. Mostrar o código** — o arquivo vem de um JSON gerado no build; a IA só escreve a frase em volta.
  Para ela não explicar o código errado, o trecho vem **junto com a decisão já escrita** no portfólio; ela
  apresenta, não interpreta.
- **G. Levar a conversa embora**, **F. atalho**, **D. puxar o tour**, **easter egg**: interface pura.
- **J. Números calculados** — eles vêm de um arquivo gerado do próprio conteúdo. Importante: **gerado**, nunca
  digitado de novo, senão passa a existir duas verdades no site.
- **L. Lembrar entre visitas** — `localStorage`, nada no servidor, com um "limpar" visível.

### Funciona, mas só com o desenho certo
- **B. "Cole a vaga"** — se eu simplesmente entregar a vaga para o modelo, ele vai dizer que tudo encaixa.
  Para funcionar: o modelo **só separa os requisitos**, e para cada um a busca do portfólio roda; **quem
  decide se encaixa é a existência da prova**, não o modelo. Sem trecho encontrado → vai para a coluna "não
  encaixa". Assim a honestidade é estrutural, não é boa vontade do prompt.
- **C. Abrir a demo com os dados da pessoa** — o modelo escolhendo qualquer demo com qualquer parâmetro vai
  errar. Com uma **lista fechada de demos**, cada uma com dois ou três campos, funciona; e se o parâmetro vier
  errado, abre a demo vazia em vez de quebrar.
- **E. Responder em inglês** — a resposta sai certa; o site em volta continua em português, o que fica meio
  estranho. Regra obrigatória: **nome, número e data não se traduzem**. É melhor do que responder em português
  para quem escreveu em inglês, mas não é "site bilíngue" — isso é outro trabalho.
- **H. Link que reabre a resposta** — se o link disparar a IA sozinho ao abrir, virou um jeito de qualquer
  pessoa gastar a cota do site. Tem que abrir com a pergunta escrita e **um botão para responder**.
- **K. Bateria de avaliação** — funciona, mas ela chama a IA de verdade: roda **aqui nesta máquina**, sob
  comando, nunca a cada commit, e custa centavos por rodada.

### O que eu mesmo cortaria ou mudaria do que escrevi antes
- **"Ritmo de digitação irregular"**: pausa falsa atrasa a resposta e pode ficar pior. Fica só uma pausa curta
  na pontuação, nada além disso.
- **"Reagir antes de responder"**: do jeito que escrevi, vira "Que interessante!" — exatamente o tique que a
  lista de proibido quer matar. Só vale reagir com **uma observação concreta** ("400 por dia é bastante"),
  nunca com adjetivo.
- **"Ele percebe quanto tempo você ficou na página"**: isso é vigiar o visitante. Fica só a página atual,
  que ele já sabe. Sem cronômetro.
- **"Ele pergunta primeiro"**: ninguém gosta de ser entrevistado antes de ter a resposta. Só pergunta antes
  quando a pergunta foi vaga; pergunta direta é respondida na hora.

## 8. Mais coisas que seriam legais (segunda rodada)

- **Ele mostra o custo e o tempo da própria resposta** numa linha discreta: "respondi em 1,2 s, consultei
  3 páginas, 0,02 centavo". O dado já existe no servidor. É a prova de profundidade mais barata que existe e
  praticamente ninguém faz.
- **Pergunta genérica virando evidência.** "O que é idempotência?" → em vez da definição de enciclopédia, ele
  responde **onde o João usou isso** e abre o código. Transforma pergunta de prova em portfólio.
- **As perguntas difíceis, sugeridas pelo próprio site.** Incluindo as desconfortáveis: "por que pouco tempo
  em cada empresa?", "o que você ainda não sabe fazer?", "o que deu errado no seu último projeto?".
  Responder a pergunta ruim de peito aberto é o que ganha confiança — e ninguém espera isso de um portfólio.
- **Botão "provar" em cada afirmação**: abre a página na seção exata, destacada. "Mostre, não conte" aplicado
  frase por frase.
- **"Tente me fazer quebrar as regras"** — um convite aberto ao visitante dev, com um contador de tentativas
  que falharam. As regras estão no servidor, os limites de uso seguram o abuso, e a segurança deixa de ser um
  parágrafo e passa a ser uma demonstração. É ousado e combina com o site.
- **Página `/nexus` explicando o próprio agente**: o desenho, as ferramentas, por que duas IAs, como a injeção
  é barrada, quanto custa. Um case que se explica sozinho — e o único em que a pessoa está usando o produto
  enquanto lê como ele foi feito.
- **"Fale com o Nexus sobre esta página"** em cada projeto: abre o chat já com o contexto daquela página.
- **Resumo de 5 linhas por perfil**, para a pessoa mandar ao gestor: "é isso que eu vi, é isso que ele fez".
- **Diagnóstico da empresa em PDF de uma página**, para a pessoa levar para a reunião interna dela.
- **"O que mudou desde a sua última visita"** — com o `localStorage` do item L e as datas do conteúdo.
- **"Ninguém pergunta isso, mas é o mais interessante..."** — ele puxa o assunto que vale a pena e que as
  pessoas não pensam em perguntar.
