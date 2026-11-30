---
order: 3
title: "Montando um agente com LangGraph, passo a passo"
summary: Estado, nós e arestas. O mesmo desenho que usei no Nexus, explicado com um exemplo pequeno.
audience: [d]
tags: [ia, agentes, langgraph, langchain]
refs:
  - { label: "LangGraph: quickstart oficial", url: "https://docs.langchain.com/oss/python/langgraph/quickstart" }
  - { label: "Real Python: LangGraph", url: "https://realpython.com/langgraph-python/" }
status: draft
---

O **LangGraph** organiza um agente como um grafo:

- **Estado:** o que o agente sabe até agora (as mensagens, quantas vezes chamou o modelo).
- **Nós:** funções que leem o estado e devolvem o que mudou (chamar o modelo, rodar uma ferramenta).
- **Arestas:** qual nó vem depois. As **condicionais** decidem pelo estado (o modelo pediu ferramenta? vai para o nó de ferramentas; senão, termina).

## O desenho mínimo

```
início → modelo ──(pediu ferramenta?)──► ferramentas ──┐
            ▲                                          │
            └──────────────────────────────────────────┘
          (não pediu) → fim
```

## Os passos

1. Defina as ferramentas como funções com descrição clara (o modelo escolhe pela descrição).
2. Crie o estado (lista de mensagens).
3. Adicione o nó do modelo e o nó de ferramentas.
4. Ligue com uma aresta condicional e compile o grafo.
5. Teste com perguntas reais e coloque um limite de passos, para nunca entrar em laço.

## O que aprendi na prática

- Descrição de ferramenta mal escrita gera chamada errada. Vale mais que o prompt.
- Guarde o caminho percorrido (quais nós rodaram): é o que salva na hora de depurar.
- No Nexus escrevi o grafo em TypeScript puro, com a mesma ideia, para rodar leve no Worker gratuito.
