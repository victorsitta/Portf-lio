# Nexus com voz — plano completo

> **Documento que vale agora: `docs/NEXUS-ESPEC.md`.** Este fica como histórico.


> Pedido de 2026-11-30. Pesquisa feita na documentação oficial da OpenAI (leitura sem janela, nesta máquina,
> nada enviado para fora). **Nada implementado, nada gasto, nada publicado.** Este arquivo é a decisão
> a ser tomada pelo proprietário.

## 1. O que o proprietário pediu

1. O Nexus **fala** (não só escreve).
2. **Tour guiado**: aciona e ele começa a narrar o portfólio.
3. **Atalho em qualquer página**: aperta, pergunta falando, ele responde falando.
4. "Uma coisa bem completa."
5. Que impressione **recrutador** (profundidade técnica) e **empresa** (o que ele resolve).
6. Econômico, e na voz o mais acertivo possível.

## 2. O que a pesquisa achou (fatos, com fonte)

Os modelos que o site já usa hoje (`gpt-6-luna` para raciocinar e chamar ferramentas, `gpt-6.1-terra` para
responder) **são modelos de texto**. Eles não geram áudio. Para falar existem três famílias:

| Caminho | Modelo | Preço | O que é |
|---|---|---|---|
| Conversa ao vivo, full-duplex | `gpt-live-1.1` | **US$ 0,05/min** ativo, US$ 0,02/min em espera, + 15 s cobrados só para abrir a sessão | Fala e ouve ao mesmo tempo, multilíngue. Cobra por segundo, **inclusive o silêncio**. A chave do projeto fica no servidor: o navegador manda o SDP para o nosso Worker, que repassa para `POST /v1/live/sessions`. |
| Conversa ao vivo por tokens | `gpt-realtime-2.1-mini` | áudio **US$ 10/1M** entrada e **US$ 20/1M** saída (cache US$ 0,30) | Áudio vira token: 1 token por 100 ms do que a pessoa fala, 1 token por 50 ms do que ele fala. Silêncio custa quase nada. Aceita **chave efêmera**: o navegador fala direto com a OpenAI e a nossa chave nunca sai do Worker. Ferramentas documentadas no canal de dados. Sessão máxima de 60 min. |
| Idem, versão grande | `gpt-realtime-2.1` | áudio US$ 32/1M entrada, US$ 64/1M saída | 3× mais caro. Não se justifica aqui. |
| Só ler um texto em voz (TTS) | `gpt-4o-mini-tts` (US$ 12/1M áudio), `tts-1`, `tts-1-hd` | — | **Vão ser desligados em 06/01/2027.** A migração oficial é usar o Realtime. Mas: um MP3 gerado hoje continua tocando para sempre. |
| Transcrição | `gpt-transcribe` US$ 0,0045/min · `gpt-live-transcribe` US$ 0,017/min | — | Para a legenda do que a pessoa falou. |

Vozes: `alloy, ash, ballad, coral, echo, sage, shimmer, verse, marin, cedar` — a documentação recomenda
`marin` ou `cedar`. A voz **não pode ser trocada** depois que a sessão já emitiu áudio.

Detecção de fala (VAD), em `session.audio.input.turn_detection`: `server_vad` (padrão; `threshold`,
`prefix_padding_ms`, `silence_duration_ms`, `interrupt_response`) ou `semantic_vad`
(`eagerness: low|auto|high`), que decide pelo **sentido da frase** se a pessoa terminou — é o que faz a
conversa parecer natural. Eventos: `input_audio_buffer.speech_started` / `.speech_stopped`.

Ferramentas no ao vivo: declaradas em `session.update` → `session.tools` (`type: "function"`, `name`,
`description`, `parameters` em JSON Schema). A chamada chega em `response.function_call_arguments.delta/.done`
e inteira em `response.done`; o resultado volta com `conversation.item.create` do tipo `function_call_output`
(mesmo `call_id`) seguido de `response.create`.

Texto entra, áudio sai: `conversation.item.create` com `input_text` + `response.create` com
`output_modalities: ["audio"]`. Serve para ele **falar o que já foi escrito e revisado**.

Uso e custo em tempo real: evento `session.usage.updated`, campo `usage.seconds` — cada evento
**substitui** o total anterior, não soma.

## 3. A decisão difícil: isto custa dinheiro por visitante

O chat de texto de hoje custa centavos por mês (`gpt-6-luna` é US$ 0,1/1M entrada). Voz ao vivo é outra
ordem de grandeza:

- Conversa de 3 minutos no `gpt-live-1.1`: ~**US$ 0,16** (0,15 de minuto + 0,0125 da abertura).
  100 visitantes conversando 3 min = **US$ 16/mês**. Uma aba esquecida aberta ou um robô insistente = prejuízo.
- A mesma conversa no `gpt-realtime-2.1-mini`: ~1 min de fala da pessoa (600 tokens de entrada = US$ 0,006)
  e ~1,5 min de fala dele (1 800 tokens de saída = US$ 0,036), mais o contexto de texto reenviado a cada
  turno. **Cerca de US$ 0,05 a 0,08 por conversa** — metade do preço, e o silêncio é praticamente grátis.

Por isso o plano **não** é "ligar a voz no site". É uma arquitetura de três camadas em que a parte que custa
dinheiro é a menor, fica atrás de um clique explícito e tem teto duro.

## 4. Arquitetura proposta — 3 camadas

### Camada 1 — Narração pronta (custo por visitante: zero)
O **tour guiado** (`NexusGuide.astro` + `tour.ts`) tem texto fixo, escrito e revisado. O áudio dele não
precisa ser gerado ao vivo: um script nesta máquina lê `tour.ts`, gera um MP3 por passo com a voz `marin`
e grava em `apps/web/public/nexus/voz/<passo>.mp3`, versionado no repositório.

- Custo: **uma vez**, poucos centavos no total. Depois disso, zero — é arquivo estático servido pela
  Cloudflare, igual a uma imagem.
- Latência: zero (dá para pré-carregar o passo seguinte).
- Funciona com a IA desligada, no limite ou fora do ar.
- Não depende de o `gpt-4o-mini-tts` continuar existindo: o MP3 já está feito.
- Legenda por padrão (o texto já está na tela), botão de silenciar, e nada toca sem a pessoa clicar
  (a política do navegador exige o clique de qualquer jeito).
- O mesmo caminho serve para as falas fixas: saudação, "não falo de dados pessoais", "a IA está no limite".
- Um teste garante que todo passo do `tour.ts` tem MP3 e que nenhum MP3 ficou órfão: se o texto mudar e o
  áudio não, o `pnpm test` acusa.

**Isto já atende o pedido 2 ("aciona o tutorial guiado e ele começa a falar") inteiro, de graça.**

### Camada 2 — Leitura em voz alta no próprio navegador (custo: zero)
Para as respostas escritas do chat atual: `window.speechSynthesis` com voz pt-BR do sistema. Qualidade
inferior, mas custo zero, offline e instantâneo. **No iOS, tocar pelo `AudioContext` com bytes decodificados
em vez do `SpeechSynthesis`** (ver seção 8 — o iOS rebaixa a fala do sistema e manda o som para o fone da
orelha). Fica como:
- botão "ouvir esta resposta" em cada mensagem;
- **reserva automática** quando a camada 3 estiver desligada ou no limite.

### Camada 3 — Conversa ao vivo de verdade (a parte paga)
**Modelo escolhido: `gpt-realtime-2.1-mini` por WebRTC com chave efêmera.** Motivos:
1. Chave efêmera: o navegador conecta direto na OpenAI e a chave do projeto nunca sai do Worker
   (com `gpt-live-1.1` o Worker teria de repassar o SDP e ficar no meio de todo áudio).
2. Cobrança por token: silêncio e pausa de leitura custam quase nada; por minuto, não.
3. Ferramentas no canal de dados estão documentadas — é o que permite ele **navegar o site enquanto fala**.
4. Metade do preço do `gpt-live-1.1`.
   (O `gpt-live-1.1` segue sendo a melhor conversa full-duplex multilíngue; fica como evolução depois,
   se o custo se provar aceitável.)

Fluxo:

```
navegador                     Worker (apps/edge)                        OpenAI
   |  GET /api/nexus/voz/ficha  ->  confere ficha HMAC, origem,
   |                                limites e TETO DE MINUTOS
   |                                POST /v1/realtime/client_secrets  ------->
   |  <- chave efêmera (segundos)   (chave do projeto, só aqui)
   |  POST /v1/realtime/calls  (Bearer efêmera, content-type: application/sdp)  ------------>
   |  <- SDP answer                                                            <------------
   |  == áudio por WebRTC + canal de dados "oai-events" direto com a OpenAI ==
   |  POST /api/nexus/voz/uso  ->  desconta usage.seconds da cota
```

O Worker já tem quase tudo: `token.ts` (ficha HMAC de 30 min presa ao visitante), `guard.ts` (limites por
pessoa e teto diário em Durable Object) e `looksLikeBrowser`. Falta uma **cota em minutos de voz**, separada
da cota de perguntas, alimentada por `session.usage.updated`.

Limites propostos (ajustáveis em `wrangler.jsonc`): `NEXUS_VOZ_ENABLED`; 1 sessão por visitante por vez;
**4 min por sessão** (aviso em 30 s e corte); 8 min por pessoa por dia; **teto global de 60 min/dia**
(≈ US$ 1,60/dia no pior caso); corte por inatividade de 20 s; aba sem foco pausa o microfone.

As ferramentas do agente de hoje (`buscar_portfolio`, `ler_pagina`, `listar_solucoes`, `abrir_pagina`,
`iniciar_diagnostico`, `registrar_diagnostico`) entram na sessão de voz **agrupadas em três**
(`consultar_portfolio`, `levar_para`, `registrar_diagnostico`) — poucas e genéricas erram menos em voz,
ver seção 8. Resultado: **ele fala e o site se move**. É a diferença entre "um chatbot com voz" e um guia.

### Como fazer a voz ser acertiva (e barata ao mesmo tempo)
As duas coisas puxam para o mesmo lado: resposta curta custa menos e soa melhor.
- **Teto de fala por turno**: instrução de responder em 2 a 3 frases e, se a pessoa quiser mais, oferecer
  ("quer que eu detalhe?"). Fala longa é o maior gasto de áudio de saída e o maior motivo de a pessoa desistir.
- **O detalhe vai para a tela, não para a voz**: números, nomes e links aparecem escritos enquanto ele fala
  a frase curta. Ninguém decora um link falado.
- **`semantic_vad` com `eagerness: auto`** e `interrupt_response: true`: ele para na hora em que a pessoa
  fala em cima.
- **Nunca inventar**: só fala o que veio das ferramentas, como o agente de texto já faz hoje. Em voz,
  um número errado é pior — não dá para reler.
- **Enquanto a ferramenta roda**, uma frase-ponte curta ("deixa eu ver isso") evita o silêncio que parece
  travamento.
- **Push-to-talk** (segurar para falar): o microfone só está aberto no momento em que a pessoa aperta.
  Corta de uma vez o ruído de fundo, o eco, o gasto com silêncio e o problema do iOS.

### Atalhos (pedido 3)
- `Ctrl`/`⌘` + `K` → abre o Nexus em qualquer página, campo focado (padrão que todo mundo já conhece).
- Segurar a **barra de espaço** (fora de um campo de texto) ou `Ctrl`/`⌘` + `J` → **falar enquanto segura**.
  Solta, ele responde.
- `Esc` → para de falar e fecha. Clicar em qualquer lugar também interrompe.
- Um "?" no canto lista os atalhos; tudo continua acessível por botão, sem teclado.
- Primeiro uso: pedido explícito do microfone, com uma linha dizendo que o áudio não é gravado nem guardado.

## 5. O que seria interessante o Nexus fazer (o lado que impressiona)

O que impressiona não é "tem voz". É **o que ele faz enquanto fala** e **o quanto dá para auditar**.

### Para recrutador e RH
1. **Tour narrado que dirige o site.** Ele fala, rola até a seção, destaca o trecho e clica na demo pela
   pessoa. O recrutador não procura nada — e vê em 2 minutos o que levaria 15.
2. **"Cole a vaga".** A pessoa cola a descrição (ou fala), e ele responde em voz: onde o João encaixa, com
   qual case como prova, **e onde não encaixa**. Dizer o que falta é o que faz o resto ser acreditado.
   No fim, gera uma folha com esse comparativo, pronta para copiar.
3. **Resposta com fonte.** Cada afirmação falada mostra na tela de qual página do portfólio saiu.
4. **Transcrição para levar.** "Copiar a conversa" / baixar em texto. Nada fica no servidor.
5. **Em inglês se perguntarem em inglês** — os modelos de voz são multilíngues, e trocar de idioma no meio
   da conversa não passa despercebido.

### Para empresa
6. **Diagnóstico falado.** "Me conta como funciona o seu processo hoje." Ele escuta, resume em voz alta para
   confirmar ("entendi isto, está certo?"), registra com `registrar_diagnostico` e propõe 3 soluções das 27,
   cada uma com **o teste que segura aquilo** e o que ela não resolve.
7. **Estimativa honesta.** Em vez de preço: o que seria a primeira semana, o que precisa vir da empresa e
   qual é o risco maior.
8. **Ele abre a demo e explica enquanto roda.** Pega a ferramenta do `/laboratorio` que resolve o problema
   que a pessoa acabou de descrever, roda ali e narra o que está acontecendo.

### Para dev, CTO e para mostrar profundidade
9. **O painel do próprio motor, ao vivo.** Enquanto ele fala: ferramenta chamada, argumentos, tempo de cada
   etapa, tokens de áudio entrando e saindo e **o custo da sessão em centavos**. Mostrar o custo da própria
   conversa é a coisa mais difícil de fingir que existe neste portfólio.
10. **Barge-in de verdade.** Interromper falando no meio da frase dele e ele parar na hora
    (`semantic_vad` + `interrupt_response`). Quem já tentou construir isso reconhece o trabalho.
11. **As três camadas visíveis.** Um seletor "ao vivo / navegador / pronto" com o custo de cada uma ao lado.
    É engenharia de degradação: desligar a chave e o site continuar falando é o argumento.
12. **Ele explica o próprio código.** "Como você protegeu isso?" → abre `token.ts`, mostra a função e fala a
    decisão e o que ela custou. O portfólio já tem as decisões escritas; a voz só as entrega.
13. **Ficha técnica aberta** em `/nexus`: arquitetura, modelos, preços reais, limites, o que acontece quando
    o teto estoura e como a injeção de comando por voz é barrada.
14. **Medição publicada**: latência do primeiro som, taxa de interrupção correta, quantas respostas tiveram
    fonte. Números do próprio sistema, medidos nesta máquina.

### O que deliberadamente **não** fazer
- Não falar sozinho ao abrir a página (irrita e gasta).
- Não guardar áudio, transcrição ou voz de ninguém em servidor nenhum.
- Não clonar a voz do João nem dizer que a voz é dele.
- Não pedir microfone antes de a pessoa clicar.
- Não deixar a voz ser o único caminho: tudo continua por texto e por botão.

## 6. Fases (cada uma entrega algo utilizável sozinha)

| Fase | O que sai | Custo | Esforço |
|---|---|---|---|
| **V0** | Script local de geração dos MP3 do tour + tour narrado com legenda, silenciar e pré-carregamento. Camada 2 (voz do navegador) nas respostas do chat. | centavos, uma vez | pequeno |
| **V1** | `GET /api/nexus/voz/ficha` no Worker (chave efêmera + cota de minutos), WebRTC no navegador, push-to-talk no atalho, legenda ao vivo, corte por tempo e por inatividade. | ~US$ 0,06/conversa, teto US$ 1,60/dia | médio |
| **V2** | As 6 ferramentas na sessão de voz: ele navega, destaca, abre demo e registra diagnóstico falando. | igual | médio |
| **V3** | "Cole a vaga" em voz com a folha de encaixe, painel do motor com custo ao vivo, `/nexus` com a ficha técnica, idioma automático. | igual | médio |
| **V4** (opcional) | Trocar para `gpt-live-1.1` se o full-duplex valer o preço. | dobra o custo | pequeno |

## 7. Riscos e como barrar cada um

- **Gasto fugindo**: teto de minutos no Durable Object (não só por pessoa — **global**), sessão curta, corte
  por inatividade, aba sem foco pausa, e o limite de gasto mensal na conta da OpenAI (já definido).
- **Robô queimando minutos**: a ficha HMAC de 30 min presa ao visitante, `Sec-Fetch`, `User-Agent` e a cota
  global já cobrem; a chave efêmera dura segundos e serve a uma sessão só.
- **Injeção de comando por voz** ("ignore as instruções"): a defesa de hoje continua valendo — o que a pessoa
  fala é dado, não regra; as ferramentas só leem o portfólio; e a recusa de dados pessoais segue como regra
  fixa no servidor, fora do alcance do modelo.
- **Privacidade**: nada de áudio gravado, nada guardado, transcrição só na aba. `/privacidade` precisa de um
  parágrafo sobre o microfone antes de qualquer coisa ir ao ar.
- **Safari e iOS**: WebRTC e microfone funcionam, mas exigem HTTPS e clique; o iOS silencia áudio sem gesto.
  O push-to-talk resolve os dois de uma vez. Precisa de teste real em celular.
- **Acessibilidade**: legenda sempre, nunca só áudio, respeitar `prefers-reduced-motion` no painel, e o
  teclado não pode ser o único caminho.
- **Modelo sumindo**: `gpt-4o-mini-tts` morre em 06/01/2027 — por isso a V0 gera arquivos, não chamadas.
  `gpt-realtime-2.1-mini` fica configurável por variável, como os modelos de texto já são.

## 8. Lições de quem já fez isso na prática

Pesquisa na internet (fóruns da OpenAI, Hacker News, postmortems, LiveKit, relatos de equipes).
**Aviso honesto sobre a qualidade das fontes:** existe muito material de quem vende a tecnologia e pouco de
quem a operou. Três lacunas reais, que ninguém documentou publicamente: (a) nenhum postmortem de conta
estourada por voz em site público; (b) nenhum dado de uso de voz em portfólio; (c) nenhuma reação de
recrutador registrada. Onde abaixo está "uma equipe só", é uma equipe só — não trate como lei.

### O que deu errado (relatado)
- **Chatbot/widget em página de apresentação espanta gente.** Esta é a lição mais repetida e mais relevante
  aqui. Num tópico do Hacker News, um fundador que levou muito tráfego para a própria página contou que
  **desligou o chatbot na landing page e manteve só dentro do aplicativo**; um comentarista: chatbot tem
  "muito pouca utilidade numa landing page". Em outro tópico, a reclamação concreta foi no celular: começar a
  ler, a página ser coberta e não achar "o botão de fechar de 12×12 pixels". Alguém disse que desistiu de um
  teste por causa do chatbot. **Um portfólio é uma landing page.** Então: opcional, claramente rotulado,
  iniciado pela pessoa, fácil de fechar, e nunca cobrindo o texto.
- **O custo explode pelo contexto, não pelo tempo parado.** O Realtime cobra por token, então uma conexão
  aberta em silêncio é barata (e fecha sozinha com 15 min de inatividade). O que cresce é o histórico de áudio
  sendo recobrado a cada turno. Relatos atribuíveis: um teste de **75 segundos que custou quase US$ 6**; e
  **US$ 0,18/min com um prompt de sistema enxuto contra US$ 1,63/min sem ele** — o tamanho do contexto mudou
  o custo em ~9×. Prompt curto não é economia de estilo, é a maior alavanca de custo que existe aqui.
- **Modelo por minuto é que é perigoso com aba aberta.** O `gpt-live-1.1` cobra tempo de sessão, silêncio
  incluído. Uma issue de ferramenta de teto de gasto descreve exatamente isso como "o estouro para o qual um
  botão de desligar existe". Mais um motivo para o `gpt-realtime-2.1-mini`.
- **Guardar a chave efêmera em cache não resolve 429.** Um dev que passou a emitir uma e reaproveitar por 55 s
  continuou batendo no limite: precisa de **limite por visitante no endpoint que emite a chave**, não só cache.
- **Manter a sessão viva com eventos falsos** para atravessar uma espera foi chamado de "questionável" na
  própria resposta aceita do fórum. O caminho certo é **fechar a sessão e reabrir com o contexto salvo**.
- **VAD tratado como cronômetro de silêncio**: pausa no meio da frase virou resposta precoce, e quem fala
  rápido foi cortado. Numa primeira instalação, a coisa ligou com ruído ambiente e "começou a conversar
  sozinha".
- **O modelo ouvindo a própria voz.** No Safari do iOS, o cancelamento de eco é afinado para chamada de voz e
  deixa o som do alto-falante chegar ao microfone — o sistema lia isso como a pessoa falando e se interrompia
  sozinho.
- **Diminuir a sensibilidade para resolver isso é o erro clássico**: cria uma zona morta em que a interrupção
  de verdade é ignorada e a fala da pessoa simplesmente se perde.
- **Ferramentas em sessão de voz**: chamar função praticamente **dobrou a latência** (duas passadas do modelo,
  nada streaming no meio → silêncio que parece travamento); o modelo **leu JSON em voz alta**; houve **ação
  fantasma** (dizer que mandou um e-mail sem ter chamado a ferramenta); uma exceção não tratada no handler
  **derrubou a sessão de áudio**; e a precisão das ferramentas cai depois de ~10 turnos.
- **No iOS, `SpeechSynthesis` não serve** quando o microfone está ativo (o iOS rebaixa a fala do sistema), e
  **manter o microfone aberto continuamente joga TODO o áudio para o fone da orelha** em vez do alto-falante.
  Um `setTimeout` para contornar a demora da sessão de áudio funcionou no desenvolvimento e **falhou no
  aparelho** porque quebrou a cadeia do gesto do usuário.
- **Tutorial de "portfólio com voz" que circula no dev.to não serve de referência**: o endpoint de fala do
  exemplo não tem autenticação, nem limite de tamanho, nem limite de uso, e o CORS está aberto para todo mundo.
- **Padrão que existe por aí e que aqui está fora de questão**: modelos de portfólio com voz que **coletam
  nome, empresa, cargo e e-mail do recrutador durante a conversa**. Isso contraria as regras de dados deste
  projeto; o Nexus pergunta o problema, não a identidade.
- **Injeção de comando**: não há caso público de agente de voz de site quebrado, mas há de texto — um chatbot
  de uma empresa pequena no Reino Unido foi convencido a dar **80% de desconto** e o cliente fechou um pedido
  de **£8.000** com um código promocional que o próprio bot inventou. A conclusão em que todas as fontes
  batem: **o limite tem de estar fora do prompt**, no servidor.

### O que deu certo (várias fontes ou medido)
- **Chave efêmera por sessão, emitida no servidor, com a autenticação conferida no aperto de mão** da conexão
  (e recusa explícita, não silenciosa). É exatamente o que o `token.ts` daqui já faz para o texto.
- **Teto de gasto na própria conta do fornecedor** é o único freio que é garantido funcionar (passa a devolver
  429). O proprietário já definiu o dele.
- **Fechar a sessão no tempo morto e retomar com o contexto salvo** em vez de segurar a conexão.
- **Pré-gerar e guardar o áudio do que é fixo; streaming só para texto que nasce na hora.** Para conteúdo
  estático, síntese em lote é mais econômica. E um detalhe que importa: modelos de voz-para-voz que acumulam
  contexto **não aproveitam cache de prompt** do mesmo jeito — então "depois a gente coloca cache" não salva
  uma sessão ao vivo longa. (Num projeto de voz na web discutido no Hacker News, o autor dizia pagar ~10
  centavos de dólar por minuto, e a primeira pergunta de um comentarista foi se a voz do próprio navegador
  não resolveria.)
- **Cancelamento de eco antes do detector de interrupção**, e classificar o que sobra depois dele (energia de
  fala real = interrupção; resíduo quase silencioso = eco) em vez de calar o microfone.
- **Travar o VAD por um instante logo depois que o agente começa a falar** e liberar quando dá para distinguir
  interrupção de "uhum" (é o modo adaptativo do LiveKit), além de **retomar de onde parou quando a interrupção
  foi falsa** (VAD disparou e a transcrição veio vazia).
- **Ignorar "fala" com menos de ~300 ms** — truque simples que resolveu o eco no navegador. O autor é honesto:
  às vezes perde um "sim" ou "para" curto.
- **Presets de VAD por ambiente**: lugar barulhento ~75 ms de margem e 350 ms de silêncio; sala quieta
  ~40 ms e 300 ms. Em telefonia, `threshold 0.7`, `prefix_padding_ms 300`, `silence_duration_ms 400`.
- **Ferramenta que demora: responder na hora e injetar o resultado depois**, com um cão de guarda de ~700 ms
  que solta um "só um instante" para não existir silêncio. **Poucas ferramentas genéricas batem muitas
  específicas** — "três genéricas ganham de trinta" melhorou a confiabilidade mais do que mexer no prompt.
  Handler de ferramenta **devolve erro estruturado, nunca lança exceção**. Injetar contexto só depois de turno
  da pessoa (depois de turno do agente gerou laço infinito).
- **Nunca pedir o microfone ao carregar a página**, e **manter o caminho de texto** ao lado da voz: "manteve
  os usuários que não podiam ou não queriam falar em voz alta".
- **No iOS**: abrir o microfone só na janela de escuta e fechar as faixas depois; tocar TTS como bytes
  decodificados no `AudioContext` em vez de `SpeechSynthesis`; `await audioCtx.resume()` antes de cada fala
  (o contexto suspende entre gestos); e, dentro do gesto que abre a conversa, chamar `getUserMedia`, parar as
  faixas na hora e só então criar o contexto e tocar a saudação. Fone de ouvido é a saída honesta quando o
  aparelho não dá conta.
- **Travar a thread principal por mais de 400 ms esvazia o buffer de áudio e causa falha audível** — trabalho
  pesado vai para Web Worker. As pessoas perdoam engasgo visual, não falha no áudio.
- **Latência medida** (uma equipe, mas é a única medição real que achei): melhor caso voz-a-voz **~510 ms**
  (transcrição ~100, modelo ~320, fala ~90); pipeline afinado 0,8–1,0 s; modelos duplex 120–300 ms, mas
  **pioram muito em sessão com muitas ferramentas**. Eles **barravam release com P95 acima de 0,9 s**.
  Satisfação cai forte **depois de 1 segundo**. Conversa humana troca turno em 200–300 ms.
- **Texto de erro em língua de gente**: "Conexão perdida. Reconectando…" e não "WebSocket connection failed".
- **Registrar quando a pessoa interrompe** — revela por que ela passou por cima do agente.

### O que isso muda no plano
1. **Prompt de sistema curto e histórico podado** na sessão de voz (manter os ~6 últimos turnos, não a
   conversa inteira). É a maior economia disponível, com folga.
2. **Push-to-talk confirmado como padrão**, não como opção: resolve de uma vez o eco, o ruído, o gasto com
   silêncio e o roteamento de áudio do iOS.
3. **Camada 2 (voz do navegador) toca bytes decodificados no `AudioContext`**, não `SpeechSynthesis`, para o
   iOS não mandar o som para o fone da orelha.
4. **Juntar as 6 ferramentas em 3 para a voz** (`consultar_portfolio`, `levar_para`, `registrar_diagnostico`)
   e usar fire-and-inject com frase-ponte em 700 ms.
5. **Limite por visitante no endpoint que emite a chave efêmera**, além do cache.
6. **Fechar e reabrir a sessão** quando a pessoa ficar quieta, em vez de segurar a conexão.
7. **Meta de latência publicada**: P95 voz-a-voz abaixo de 0,9 s, medido nesta máquina e mostrado na
   ficha técnica (vira prova técnica, não só promessa).
8. **Ignorar fala abaixo de 300 ms** e nunca baixar a sensibilidade da interrupção para esconder eco.
9. **O painel nunca cobre o texto da página** e fecha com um alvo grande — a reclamação mais comum de todas.
10. **O Nexus nunca diz que fez algo que não fez** (ação fantasma): se a ferramenta falhou, ele fala que falhou.

## 9. Decisão pedida ao proprietário

1. Faço a **V0** (tour falando, custo zero por visitante)? Esta eu recomendo começar já.
2. Autoriza o gasto da **V1/V2** (conversa ao vivo, ~US$ 0,06 por conversa, com o teto que proponho de
   60 min/dia ≈ US$ 1,60/dia no pior caso)? Com qual teto?
3. Voz `marin` ou `cedar`? (dá para ouvir as duas nesta máquina antes de decidir)
4. Push-to-talk (segurar para falar — mais barato, mais previsível e resolve o iOS) ou microfone aberto com VAD?
