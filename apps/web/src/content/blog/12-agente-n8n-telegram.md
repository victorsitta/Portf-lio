---
order: 12
title: "Um agente de IA no Telegram com n8n"
summary: Como montei um agente que responde pelo chat e pelo Telegram, consultando uma base de documentos, sem escrever um servidor.
kind: artigo
tags: [ia, n8n, automação]
status: draft
---

No n8n dá para montar um agente de IA ligando blocos, sem subir um servidor próprio. Foi assim que construí o [agente RAG no n8n](/projetos/agente-rag-n8n).

## As peças

1. **Gatilho**: mensagem chegando pelo chat ou pelo Telegram.
2. **Agente**: um modelo de linguagem com instruções claras do que pode e não pode fazer.
3. **Memória**: o histórico curto da conversa, para ele entender o contexto.
4. **Ferramenta de busca**: uma base vetorial com os documentos.
5. **Resposta**: de volta para o mesmo canal.

## Cuidados

- **Instruções curtas e diretas.** Diga o papel do agente, o tom e quando ele deve passar para um humano.
- **Teste com perguntas reais.** As perguntas que as pessoas fazem nunca são as que imaginamos.
- **Registre tudo.** O histórico mostra onde o agente erra e o que falta na base.

> Rascunho. Vou completar com prints do fluxo antes de publicar.
