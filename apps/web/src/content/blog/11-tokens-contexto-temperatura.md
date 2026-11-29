---
order: 11
title: "Tokens, janela de contexto e temperatura, sem jargão"
summary: Três conceitos que explicam a maior parte dos comportamentos estranhos de um modelo de linguagem.
kind: artigo
tags: [ia, llm, fundamentos]
status: draft
---

## Tokens

O modelo não lê letras nem palavras: lê **tokens**, pedaços de texto. Em português, uma palavra costuma virar um ou mais tokens. Custo e limite são medidos em tokens.

## Janela de contexto

É **quanto texto o modelo consegue considerar de uma vez**: instruções, histórico da conversa, documentos e a resposta. Passou do limite, algo fica de fora.

Na prática:

- Conversas longas "esquecem" o começo.
- Colar documentos inteiros nem sempre ajuda. Às vezes é melhor buscar só o trecho certo (é aí que entra o RAG).

## Temperatura

Controla **o quanto o modelo arrisca** na escolha das próximas palavras.

- **Baixa** (perto de 0): respostas mais previsíveis. Boa para extrair dados, classificar e seguir regras.
- **Alta**: respostas mais variadas. Boa para ideias e textos criativos.

## Resumo de bolso

| Situação | O que ajustar |
|---|---|
| O modelo esquece instruções | Encurte o histórico ou repita as regras no fim |
| Respostas inventadas | Dê a fonte (RAG) e baixe a temperatura |
| Respostas sempre iguais | Suba um pouco a temperatura |

> Rascunho escrito a partir dos meus estudos para a AWS AI Practitioner. Vou revisar antes de publicar.
