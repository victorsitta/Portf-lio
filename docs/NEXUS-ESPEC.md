# Nexus — especificação única (o que ele faz e o que falta)

> **Este é o documento que vale.** Junta as decisões de 2026-11-30. Os outros ficam como histórico:
> `NEXUS-VOZ.md` (voz, arquivada), `NEXUS-COMPLETO.md` (levantamento de lacunas) e
> `NEXUS-EM-NOME-DO-JOAO.md` (o porquê de cada decisão). Se algo divergir, vale este.
>
> Legenda: ✅ pronto e **no ar desde 2026-11-30** (commit c0110b1) · ⬜ a fazer · 🟡 depende do João

## Em uma frase

Um agente de texto que fala do João com as palavras dele: curto por padrão e fundo quando pedem. Ele prova o
que diz, sabe dizer "não sei", mexe no site enquanto conversa e nunca inventa.

## Regras que não mudam

1. **Nunca inventa.** Só fala o que vem do site ou do `voz.yaml`. Isso vale para número, data, história e opinião.
2. **Nada pessoal sem pergunta.** Noiva, pais e sonho: só quando perguntarem, sem nome nem dado de outra
   pessoa. CPF, idade, endereço, nascimento, telefone e e-mail: sempre recusados.
3. **Empresas só por cima.** Entende.ai, Draiven e Nanomed: só o que está escrito, nem no modo detalhe.
   O assistente do Hub: "ele criou, é um dos principais produtos" e nada de como funciona por dentro.
4. **Sem preço, sem formulário pedindo dado do visitante e sem fingir ser o João** (fala dele em terceira
   pessoa; as frases dele aparecem como citação).
5. **Nada guardado no servidor.** A conversa fica só no navegador de quem conversa.
6. **Seguro antes de bonito.** O que é pendente ou privado tem teste que impede de chegar ao site.

## O que ele já faz

| | Função | Como |
|---|---|---|
| ✅ | Pesquisa o site inteiro e responde só com o que achou, com os links | luna pesquisa com ferramentas, terra responde |
| ✅ | Leva a pessoa a uma página quando ela pede | `abrir_pagina` |
| ✅ | Diagnóstico de empresa em 4 perguntas e resumo para mandar ao João | `registrar_diagnostico` |
| ✅ | Muda o jeito conforme quem vê (recrutador, empresa, dev) | visões do site |
| ✅ | Tour guiado pelo portfólio | texto fixo, sem IA |
| ✅ | Funciona mesmo com a IA fora do ar | agente local de reserva |
| ✅ | Limites de uso, ficha de acesso, defesa contra injeção de comando | Worker |
| ✅ **novo** | **Curto por padrão, fundo quando pedem** (até 250 palavras com "detalha", "como funciona", "por quê"…) | `wantsDetail` em `flow.ts` |
| ✅ **novo** | **Sem cara de robô**: sem "Ótima pergunta", "Espero ter ajudado", adjetivo de folheto ou pergunta no fim de toda mensagem; fato em vez de elogio | regras no prompt + teste `temTique` |
| ✅ **novo** | **Cruza projetos**: 4 rodadas de pesquisa e 6 mensagens de memória | `MAX_ROUNDS` |
| ✅ **novo** | **Vida pessoal e empresas** conforme as decisões do João | prompt + recusa ajustada + testes |
| ✅ **novo** | **Limites um pouco maiores**: 600/dia no site, 120/dia e 14/min por pessoa, 900 tokens | `wrangler.jsonc` |
| ✅ **novo** | **Respostas do João guardadas** (13 entradas, nas palavras dele) | `content/voz.yaml` + `voz.test.ts` |

## O que falta, na ordem em que vou fazer

Cada item diz o que a pessoa vê, como funciona e como sei que ficou certo. **Nenhum cria custo novo de IA**,
exceto onde está escrito.

### 1. ✅ A voz do João aparecendo (humano) — feito em 2026-11-30
- **A pessoa vê:** quando a resposta vem de algo que o João respondeu, a frase dele aparece num cartão com
  o nome dele, entre aspas.
- **Como:** o `voz.yaml` entra na base do Nexus **só com as entradas `publico: sim`**. As marcadas com
  `so_se_perguntarem` só entram quando a pergunta é sobre aquilo.
- **Certo quando:** um teste confere que nenhuma entrada `nao` ou `pendente` existe no JSON publicado.

### 2. ⬜ Ele mostra o que está fazendo e mexe no site (imersivo)
- **A pessoa vê:** em vez de três pontinhos, aparece "lendo o case da Nanomed…". Quando ele cita uma
  seção, a página rola até ela e destaca o trecho.
- **Como:** os eventos de ferramenta já existem no servidor; o destaque reaproveita o código do tour.
- **Certo quando:** teste do evento e conferência visual no site local.

### 3. ⬜ Prova embaixo de cada resposta
- **A pessoa vê:** o trecho exato da página de onde a resposta saiu (duas linhas, abre se clicar).
- **Como:** o trecho já está na mão quando a resposta é montada; só falta exibir.
- **Certo quando:** toda resposta da IA com fonte mostra pelo menos um trecho.

### 4. ⬜ O código de verdade (`ler_codigo`)
- **A pessoa vê:** pergunta "como você protegeu esse chat?" e recebe a explicação curta com o trecho de
  código do próprio site do lado.
- **Como:** uma lista fechada de arquivos do repositório vira JSON no build. **Nenhum arquivo de empresa**,
  só deste portfólio.
- **Certo quando:** teste garante que só arquivos da lista saem e que nenhum tem segredo.

### 5. ⬜ "Cole a vaga" (recrutador)
- **A pessoa vê:** cola a vaga e recebe onde o João encaixa, com qual projeto como prova, e onde não encaixa.
  Pode copiar ou imprimir.
- **Como:** a IA só separa os requisitos. Quem decide o encaixe é a prova encontrada no site: sem trecho,
  o requisito vai para "não encaixa". **Custo:** uma chamada a mais, só quando alguém usa.
- **Certo quando:** teste com uma vaga cheia de coisas que ele não tem devolve essas coisas em "não encaixa".

### 6. ⬜ "O João está off" e o recado
- **A pessoa vê:** na abertura, "O João não está aqui agora. Eu respondo pelo que ele já escreveu". Quando
  ele não sabe, aparece um recado pronto para mandar ao João pelo WhatsApp da seção Contato.
- **Como:** o mesmo cartão do diagnóstico. Nada guardado no servidor.
- **Certo quando:** pergunta sem resposta no site gera o recado e nunca uma resposta inventada.

### 7. ⬜ Pequenos que deixam o chat inteiro
- `Ctrl`/`⌘` + `K` abre o Nexus de qualquer página.
- Botão "copiar a conversa".
- Responde em inglês quando perguntam em inglês, sem traduzir nome, número e data.
- Números calculados do próprio conteúdo (anos, contagens), para ele não errar justo o que chama atenção.

### 8. ⬜ Bateria de avaliação (sem erros)
- **O que é:** cerca de 40 perguntas reais com a fonte esperada de cada uma. Elas rodam **aqui nesta
  máquina, sob comando**, e medem quantas respostas citaram a página certa, quantas disseram "não sei" quando
  deviam e quantas tiveram frase de robô.
- **Custo:** centavos por rodada, só quando rodamos.
- **Por que importa:** é o único jeito de provar que os itens de cima funcionam e de perceber quando algo piora.

### ✅ Modo consultor e pedido de cotação (pedido de 2026-11-30, feito)
- **A pessoa vê:** se é uma empresa com uma necessidade, o Nexus entende o problema, propõe uma ideia de
  sistema, mostra o trabalho mais parecido e diz o que o João ainda não fez igual. Quando a ideia faz sentido,
  aparece o pedido pronto e o botão "Mandar para o João no WhatsApp".
- **Como:** regras no prompt (só para empresa; recrutador e dev nunca recebem oferta), `registrar_diagnostico`
  com `ideia` e `mais_perto`, e o resumo vai pela seção Contato até o WhatsApp da pessoa. Nada no servidor.
- **Falta:** testar com a IA de verdade (gasta).

### Depois (ideias aprovadas na conversa, sem ordem)
"Tenho 3 minutos" (roteiro do tamanho do tempo) · "explica como se eu fosse leigo/CTO" · "o que deu errado?" ·
comparar dois projetos · "a gente usa tal stack" → o que transfere · sugestões que mudam com a conversa ·
mostrar o tempo e o custo da própria resposta · perguntas difíceis sugeridas pelo próprio site · botão
"provar" em cada frase · "tente me fazer quebrar as regras" · página `/nexus` explicando o próprio agente ·
resumo de 5 linhas para mandar ao gestor · diagnóstico em PDF · link que reabre uma pergunta (com botão,
nunca disparando sozinho) · lembrar entre visitas no próprio navegador · easter egg para dev.

## O que ele não vai ter (decidido)

Voz (arquivada por custo e porque widget falante espanta em página de apresentação) · falar em primeira
pessoa fingindo ser o João · pedir nome, e-mail ou empresa do visitante · preço · **história inventada**,
mesmo "parecida com real" · cronômetro de quanto tempo a pessoa ficou em cada página.

## Pendências do João 🟡

1. Rodada 2 da entrevista: bug real, quando travou, cliente com cena. As pistas estão na conversa e em
   `docs/referencia/entrevista-nexus-2026-11-30.md`.
2. Confirmar: "CRM: organização e prospecção de leads" foi a primeira coisa que ele automatizou no Menino do Vaso?
3. Explicar um trecho da resposta dos dois anos que ficou sem entender (o original está em `docs/referencia/`).
4. `experiences.yaml` (editado fora desta sessão): está quebrado nas linhas 61–62 e diz "RAG e grafo de
   passos" sobre o assistente, o que é mais fundo do que o "só por cima" decidido.
5. Autorizar o envio ao ar do que está ✅ (nada foi publicado).
6. Revisar o `voz.yaml` (tudo `status: draft`).
