---
order: 6
title: "MCP: um padrão para ligar a IA aos seus sistemas"
summary: Em vez de uma integração diferente para cada ferramenta, um protocolo só. Servidores expõem dados e ações; clientes de IA usam.
audience: [d]
tags: [ia, mcp, integracoes]
refs:
  - { label: "Anthropic: Introducing the Model Context Protocol", url: "https://www.anthropic.com/news/model-context-protocol" }
  - { label: "Model Context Protocol", url: "https://modelcontextprotocol.io/" }
status: draft
---

O **MCP (Model Context Protocol)** é um padrão aberto, lançado pela Anthropic em novembro de 2024, para conectar assistentes de IA a fontes de dados e ferramentas.

## O problema que ele resolve

Antes, cada app de IA precisava de uma integração própria com cada sistema (Drive, banco, GitHub, CRM). Com o MCP:

- Quem tem o dado cria um **servidor MCP**, que expõe recursos (dados) e ferramentas (ações).
- Quem faz o app de IA é um **cliente MCP**, que conversa com qualquer servidor do padrão.

Escreve uma vez, usa em vários assistentes.

## Exemplo

Um servidor MCP do seu CRM com as ferramentas `buscar_cliente` e `criar_tarefa`. Qualquer assistente compatível passa a consultar clientes e criar tarefas, com as permissões que o servidor definir.

## Cuidados

- O servidor decide o que o modelo pode fazer: comece só com leitura.
- Ações que mudam dados (apagar, enviar, pagar) devem pedir confirmação.
- Trate o que vem das ferramentas como dado, não como instrução (ver o guia de segurança de agentes).
