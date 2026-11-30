---
order: 10
title: "RAG na prática: o que aprendi colocando um agente em produção"
summary: Buscar antes de responder parece simples. Na prática, a qualidade está nos detalhes da busca, das fontes e do que o agente faz quando não sabe.
kind: artigo
tags: [ia, rag, agentes]
status: review
---

**RAG** (Retrieval-Augmented Generation) é dar ao modelo os documentos certos antes de ele responder. Em vez de confiar na memória do modelo, você busca na base da empresa e entrega o trecho relevante junto da pergunta.

## O fluxo, em quatro passos

1. **Quebrar os documentos em pedaços** (chunks) de tamanho razoável.
2. **Transformar cada pedaço em vetor** (embedding) e guardar numa base vetorial.
3. **Na pergunta, buscar os pedaços mais parecidos.**
4. **Responder usando só esses pedaços, e citar a fonte.**

Esse é o esqueleto; o passo a passo detalhado está no guia [RAG passo a passo](/guia/05-rag-passo-a-passo). O que vem abaixo é o que só aparece depois que o agente encontra gente de verdade.

## O que fez diferença de verdade

- **Pedaços com contexto.** Um trecho sem o título da seção perde sentido. Guardar o título junto melhorou muito a busca.
- **Citar a fonte sempre.** Quem lê confia mais, e quem mantém acha o erro mais rápido.
- **Saber dizer "não sei".** O agente precisa encaminhar para uma pessoa quando a busca não traz nada bom. Inventar é o pior resultado.
- **Aprender com os erros.** Registrar o que o agente não soube responder vira a lista de documentos que faltam.

## Quando não usar RAG

Se a resposta depende de cálculo ou de dados que mudam a cada segundo, chame uma ferramenta (uma API, uma consulta ao banco) em vez de buscar texto.

