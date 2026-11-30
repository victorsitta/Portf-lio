# O Nexus falando em nome do João — mais forte, mais humano, sem parecer artificial

> **Documento que vale agora: `docs/NEXUS-ESPEC.md`.** Este fica como histórico.


> Pedido de 2026-11-30: "um agente que fala sobre mim, que responde por mim enquanto estou off, que fala
> tudo sobre mim que queiram saber; mais inteligente e humano; que faz propaganda de mim do jeito certo, sem
> parecer artificial; e que aprofunda mais nas coisas do site quando perguntam pra ele."

## 0. O agente ideal (minha recomendação final, depois de analisar tudo)

Pergunta do proprietário: "analisando tudo, qual seria o agente ideal?" Em uma frase:
**um agente de texto que fala de você com as suas palavras, curto por padrão e fundo quando pedem, que prova
tudo o que diz e sabe dizer "não sei".** Peça por peça:

| Peça | Decisão | Por quê |
|---|---|---|
| Canal | **Só texto.** Voz arquivada (`NEXUS-VOZ.md`). | Voz custa por visitante e a evidência é que widget em landing page espanta. Texto é barato e escaneável. |
| Modelos | **Os de hoje**: `gpt-6-luna` pesquisa, `gpt-6.1-terra` responde. | Já estão ligados, testados e com limite de gasto. Trocar não resolve o problema de soar artificial. |
| Voz da resposta | **Terceira pessoa + citações suas** em cartão, vindas do `voz.yaml`. | Mais humano que imitar você e sem risco de pôr palavra na sua boca. |
| Tamanho | **Curto por padrão, até 250 palavras quando pedem detalhe.** ✅ feito | Saída é o token caro: só quem quer profundidade gasta mais. |
| Estilo | **Lista de proibido no prompt + teste que reprova tique.** ✅ feito | Custa zero de IA. O teste roda aqui, não a cada visita. |
| Propaganda | **Fato em vez de adjetivo, limite dito antes, elogio vindo da recomendação de outra pessoa.** ✅ regra no prompt | É a única propaganda que não parece propaganda. |
| Prova | **Trecho da fonte na tela + o código de verdade** (`ler_codigo`). | O código vem de arquivo, não de IA: funciona sempre e custa nada. |
| Recrutador | **"Cole a vaga"**, com o encaixe decidido pela prova encontrada, não pelo modelo. | Honestidade estrutural: sem trecho, vai para "não encaixa". |
| Quando você está off | **Ele admite o que não sabe e gera o recado** que a pessoa te manda; você responde no `voz.yaml`. | Cada pergunta nova vira resposta sua. Nada guardado no servidor. |
| Qualidade | **Bateria de ~40 perguntas** rodando nesta máquina. | O único jeito de saber se melhorou de verdade. |
| Não ter | Voz, falar em primeira pessoa como se fosse você, pedir dados do visitante, preço. | Custo, risco ou contra as regras do projeto. |

**Gasto:** o que foi feito agora não cria nenhuma chamada de IA nova. Os limites subiram com pé no chão
(perguntas por dia no site: 400 → 600; por pessoa: 80 → 120 por dia e 10 → 14 por minuto; tokens de resposta:
700 → 900, e até ~1 600 só quando a pessoa pede detalhe). No pior dia possível o gasto sobe no máximo 50% em
relação ao teto anterior, e o limite mensal da sua conta na OpenAI continua sendo o freio final.
**Nada disso está no ar**: precisa de você autorizar o envio.

## 1. Por que ele soa artificial hoje (o diagnóstico de verdade)

Não é o modelo. São quatro coisas do jeito que está montado:

1. **Ele só tem fatos de terceira pessoa, tirados de páginas.** Fato não tem voz. O que faz um texto soar
   humano é opinião, história com cena e a pessoa dizendo "não". Nada disso existe no conteúdo hoje.
2. **Ele é obrigado a ser raso.** A regra atual é 1 a 3 frases, até 60 palavras, sempre. Quando alguém pede
   profundidade, ele não tem permissão de ir fundo.
3. **Ele não conecta duas coisas.** O pesquisador vê só os últimos 4 turnos e tem até 3 rodadas de ferramenta.
   Dá para responder uma pergunta; não dá para notar que o mesmo problema aparece em dois projetos.
4. **Nenhuma palavra sua está nele.** Este é o ponto central e o mais importante do documento:
   **nenhuma frase do Nexus hoje foi escrita por você.** Ele parafraseia páginas. Por isso soa como site,
   não como gente.

## 2. O que só você pode dar (e é o que resolve 80% do problema)

Nenhum código faz o Nexus soar humano. **O seu jeito de falar faz.** Então o item mais importante da lista
toda é um arquivo novo com as **suas respostas, escritas por você, do seu jeito**:

- `apps/web/src/content/voz.yaml` — suas respostas em primeira pessoa, com as suas palavras, erro de
  pontuação e tudo. É daqui que sai a humanidade.
- `apps/web/src/content/opinioes.yaml` — o que você acha, o que escolheria, **o que não faria** e por quê.
  Opinião não se deduz de um portfólio: ou você escreve, ou o agente inventa (e inventar é proibido).
- `apps/web/src/content/historias.yaml` — 8 a 10 histórias curtas com cena: o cliente, o domingo, o bug, o
  que você sentiu. História concreta é o que fica na cabeça de quem lê; adjetivo não fica.

O agente usa as suas palavras **adaptadas à pergunta** (não copiadas). Onde não existe a sua palavra, ele
responde em terceira pessoa com o fato do site, ou diz que não sabe. Nunca inventa uma frase sua.

> Isso não é trabalho de código, é meia hora sua respondendo perguntas. A seção 7 tem a lista.
> Se preferir, você me responde aqui no chat, do jeito que vier, e eu organizo nos arquivos sem reescrever
> o seu jeito de falar.

## 3. Primeira ou terceira pessoa? (minha recomendação)

Três caminhos:

- **(a) Terceira pessoa, como hoje.** Seguro, mas distante.
- **(b) Primeira pessoa, o agente "sendo" você.** Soa íntimo, mas na primeira frase que ele inventar ele
  **colocou palavra na sua boca** — e você não está lá para corrigir. Para uma pessoa procurando emprego,
  esse risco é alto.
- **(c) O que eu recomendo: terceira pessoa com a sua voz aparecendo.** O Nexus fala dele na terceira pessoa
  (claro e honesto: é a IA do João, não o João), **mas quando a resposta existe no `voz.yaml`, a sua frase
  aparece como citação sua**, num cartão, com o seu nome.

O (c) soa **mais** humano que o (b), não menos: em vez de uma imitação, aparece a pessoa de verdade. E tem
um efeito colateral bom — fica visível o que você mesmo respondeu e o que é o site falando.

## 4. Propaganda do jeito certo (o que vende sem soar artificial)

A propaganda que não parece propaganda tem regras duras:

1. **Evidência em vez de elogio.** Proibido adjetivo sobre si mesmo. Não "entrega rápido e é dedicado", e sim
   "pegou o CRM com 20% pronto e levou a 100%, em time e com usuários reais". O elogio quem faz é quem lê.
2. **Mostrar o fato e parar.** A frase a mais ("o que mostra o quanto ele é comprometido") destrói o fato.
   Deixe a conclusão para o outro — é exatamente o que um bom vendedor faz e um robô nunca faz.
3. **Dizer o limite antes de perguntarem.** "Isso ele nunca fez", "nesse projeto ele era um de quatro".
   É o que faz o resto ser acreditado. Quem só elogia não é levado a sério.
4. **Deixar outra pessoa elogiar.** Você já tem `recommendations.yaml` no site. Uma citação de quem trabalhou
   com você vale dez frases do agente. Regra: quando a pergunta é sobre como você trabalha, **a resposta
   principal é a recomendação de outra pessoa**, não a descrição do agente.
5. **Número com fonte e com o que ficou de fora.** "20% → 100%" é forte; "20% → 100%, informado pelo próprio
   João, sem auditoria de terceiro" é inatacável.
6. **Uma coisa por resposta.** Despejar seis qualificações numa mensagem é o sinal mais claro de automático.
7. **Nunca:** superlativo ("o melhor", "excepcional"), "apaixonado por tecnologia", "busco uma oportunidade",
   "estou disponível no mercado" (esta já é regra do projeto), e emoji de entusiasmo.
8. **Saber a quem está falando sem anunciar.** Para recrutador, evidência e limite. Para empresa, o problema
   dela antes do seu currículo. O site já tem as visões; a regra vale dentro da conversa também.

## 5. Mais forte e mais profundo quando perguntam

O que muda no motor (e cada um destes é pequeno):

- **Dois níveis de resposta.** Curta por padrão; quando a pessoa pede ("detalha", "como funciona", "por quê"),
  o teto sobe de 60 para ~250 palavras e ele pode estruturar a resposta. Hoje ele **não tem permissão** de
  aprofundar — é o que mais frustra quem pergunta coisa séria.
- **Ler a página inteira antes do detalhe.** Hoje ele responde com trechos. Para resposta profunda,
  `ler_pagina` passa a ser obrigatório.
- **Mais rodadas quando a pergunta é composta**: de 3 para 5, e de 4 para 8 turnos de histórico no
  pesquisador. É o que permite "isso aparece em dois projetos: no CRM e na Nanomed, e pelo mesmo motivo".
- **Um revisor antes de enviar.** Uma passada curta e barata do `gpt-6-luna` conferindo: toda afirmação tem
  trecho que a sustente? Tem número que não veio de fonte? Tem frase da lista de proibido? Se tiver, refaz.
  É o que mata invenção e tique de uma vez, e custa quase nada porque o prompt é curto.
- **Perguntas seguintes montadas do que ele acabou de ler** (hoje são fixas por página).
- **Ele diz quando a resposta é mais rica do que cabe ali** e oferece o caminho: "tem a decisão técnica
  inteira no case, quer que eu abra na parte de arquitetura?".

## 6. "Responde por mim enquanto estou off"

Enquadramento honesto na abertura: *"O João não está aqui agora. Eu respondo pelo que ele já escreveu — e o
que eu não souber, ele lê depois."* Isso resolve a expectativa em uma linha e é verdade.

E o ciclo que faz ele ficar melhor sozinho:

1. Alguém pergunta algo que não está no conteúdo.
2. Ele admite e gera **um recado pronto** ("mandar esta pergunta para o João"), que a pessoa envia pelo
   WhatsApp — o mesmo caminho do cartão de diagnóstico que já existe.
3. Você responde aquela pergunta no `voz.yaml`.
4. Na próxima vez, ele sabe — **com a sua resposta, nas suas palavras**.

Depois de uns dois meses, as perguntas que as pessoas realmente fazem estão todas respondidas por você.
É assim que ele fica forte: não por modelo melhor, por conteúdo seu.

**Decisão que falta você tomar:** guardar os recados no servidor (um contador/caixa no Cloudflare) deixaria
você ver as perguntas sem depender de a pessoa mandar. Mas a sua regra 1 diz que nada sai desta pasta — então
**por padrão eu não guardo nada**, e a pergunta chega até você pela própria pessoa. Se você quiser mudar isso,
é uma decisão sua, não minha.

## 7. As perguntas para você responder (é isto que eu preciso de você)

Responda do jeito que vier, uma linha ou dez, sem se preocupar com escrita. O valor está em ser **sua**.

**Quem você é**
1. Em duas frases, quem é você — como você diria num bar, não numa entrevista.
2. O que você faz que ninguém pediu para você fazer?
3. O que te irrita num projeto de software?
4. Do que você tem orgulho que não está no currículo?
5. Como você explicaria o seu trabalho para a sua avó?

**A trajetória**
6. Por que vasos de cimento viraram código? O que aconteceu no meio?
7. Qual foi a primeira coisa que você programou que funcionou de verdade?
8. O que o Menino do Vaso te ensinou que a faculdade não ensinou?
9. Por que a Entende.ai? Como você entrou?
10. Qual foi o dia mais difícil de trabalho que você teve?

**Como você trabalha**
11. Como você começa um projeto novo? Primeira coisa que faz.
12. Como você decide se um problema vale código ou vale conversa?
13. O que você faz quando não sabe resolver?
14. Como você é num time? E sozinho?
15. Como você reage a um code review duro?
16. O que você faz quando o prazo não cabe?
17. Como você testa o que faz? Você testa de verdade?

**Técnico e opinião** (aqui é opinião mesmo, não o que é "certo")
18. Qual stack você escolheria hoje para um sistema novo, e por quê?
19. O que é moda e você não usaria?
20. Microserviço: quando sim e quando é besteira?
21. IA em produto: o que você já viu dar errado?
22. O que você acha de "vibe coding"?
23. Qual decisão técnica sua você mudaria hoje?
24. O que você aprendeu que mudou como você programa?
25. Qual parte da sua stack você não domina e sabe que não domina?

**Falhas** (as melhores respostas do portfólio moram aqui)
26. Conte um bug seu que foi para produção.
27. Um projeto que não terminou. Por quê?
28. Uma vez em que você estava errado e alguém provou.
29. O que você entregou que você sabe que ficou ruim?
30. Qual foi o maior retrabalho que você causou?

**As perguntas desconfortáveis** (responder estas é o que ganha confiança)
31. Por que pouco tempo em cada lugar?
32. Você é Jr. — por que uma empresa deveria te dar algo maior?
33. O que você ainda não sabe fazer e vai ter que aprender?
34. Você usa IA para programar? Quanto?
35. O que no seu portfólio é trabalho de time e não seu?
36. Se eu checar as suas referências, o que elas vão dizer de ruim?

**Para empresa**
37. Que tipo de problema você resolve melhor que a média?
38. Que tipo de projeto você recusa?
39. Como você cobra? (sem valor — como funciona)
40. Em quanto tempo você entrega algo que já roda?
41. O que você precisa da empresa para o projeto dar certo?
42. O que dá errado quando uma empresa te contrata e não se envolve?

**Histórias com cena** (uma cena cada, do tipo que você contaria para um amigo)
43. A do cliente que ligou fora de hora.
44. A do dia em que o sistema caiu.
45. A da primeira venda do Menino do Vaso.
46. A do VIDA+ e do time de enfermagem.
47. A de quando alguém usou o que você fez e você viu acontecendo.

**O que você quer**
48. Onde você quer estar em dois anos — de verdade, não a resposta de entrevista.
49. Que tipo de empresa você não quer.
50. Que pergunta você gostaria que te fizessem nas entrevistas e nunca fazem?

Opcional e nada pessoal: qual música você ouve programando, se você é de café ou de mate, o que você faz
quando não está no computador. Duas ou três dessas deixam o agente humano sem expor nada.

## 8. Ordem que eu faria

1. **Você responder as perguntas da seção 7** (meia hora sua) — sem isso, o resto é maquiagem.
2. `voz.yaml`, `opinioes.yaml` e `historias.yaml`, com as suas palavras, e o cartão de citação no chat.
3. As regras da seção 4 (propaganda com evidência) e a lista de proibido da seção 3 do
   `docs/NEXUS-COMPLETO.md`.
4. Os dois níveis de resposta + ler a página antes do detalhe + mais rodadas (seção 5).
5. O revisor antes de enviar.
6. O ciclo do recado (seção 6).
7. A bateria de avaliação, para medir se melhorou mesmo.
