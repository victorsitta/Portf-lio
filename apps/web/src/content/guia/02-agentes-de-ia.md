---
order: 2
title: "Agentes de IA: o que são e quando não usar"
summary: Workflow é um caminho que você desenha; agente é o modelo escolhendo o próximo passo. Comece pelo mais simples.
audience: [d, r]
tags: [ia, agentes]
refs:
  - { label: "Anthropic: Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" }
status: draft
---

A Anthropic separa dois jeitos de montar sistemas com IA, e essa distinção me ajudou muito:

- **Workflow:** o código decide o caminho. O modelo faz uma etapa (classificar, resumir, extrair) e o fluxo segue o que você desenhou.
- **Agente:** o modelo decide o próximo passo. Ele recebe ferramentas (buscar, consultar uma API, criar um registro) e escolhe qual usar até terminar.

## O ciclo de um agente

1. Recebe o pedido e o contexto.
2. Pensa no próximo passo e chama uma ferramenta.
3. Lê o resultado e decide de novo: outra ferramenta ou a resposta final.

## Quando usar cada um

- Tarefa previsível (triagem de e-mail, resumo de reunião): **workflow**. Mais barato, mais fácil de testar.
- Tarefa aberta, com passos que mudam a cada caso: **agente**.

A recomendação que sigo é a mesma do artigo: começar pela solução mais simples e só aumentar a complexidade quando ela provar que precisa.

## Exemplo neste site

O Nexus é um meio-termo: um **grafo** com etapas fixas (proteger, rotear, buscar, responder), em que um modelo pequeno só decide o caminho. É previsível como um workflow e flexível onde importa.
