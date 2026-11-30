---
order: 12
title: "Um agente de IA no Telegram com n8n"
summary: Como montei um agente que responde pelo chat e pelo Telegram, consultando uma base de documentos, sem escrever um servidor.
kind: artigo
tags: [ia, n8n, automação]
status: review
---

No n8n dá para montar um agente de IA ligando blocos, sem subir um servidor próprio. Foi assim que construí o [agente RAG no n8n](/projetos/agente-rag-n8n), durante a Imersão Agentes de IA.

O passo a passo das peças (gatilho, agente, memória, ferramenta de busca e resposta) está no guia [Agente de IA no n8n, sem escrever código](/guia/04-agente-no-n8n). Aqui eu conto o que só se aprende montando.

## O que eu aprendi montando

- **Duas ferramentas, uma escolha difícil.** O agente tinha a base vetorial e uma consulta ao MySQL à
  disposição. Documento e dado estruturado respondem perguntas diferentes, e às vezes ele escolhe a
  ferramenta errada: a instrução precisa dizer quando usar cada uma.
- **Instruções curtas e diretas.** O papel do agente, o tom e quando ele deve passar para um humano.
- **Teste com perguntas reais.** As perguntas que as pessoas fazem nunca são as que imaginamos.
- **Registre tudo.** O histórico mostra onde o agente erra e o que falta na base.

