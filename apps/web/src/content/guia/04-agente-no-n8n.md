---
order: 4
title: "Agente de IA no n8n, sem escrever código"
summary: O nó AI Agent, um modelo, ferramentas e memória. Bom para automações de atendimento; nem sempre a melhor escolha.
audience: [d, e]
tags: [ia, agentes, n8n, automacao]
refs:
  - { label: "freeCodeCamp: workflows de IA com n8n", url: "https://www.freecodecamp.org/news/how-to-build-ai-workflows-with-n8n/" }
  - { label: "Hostinger: agente de IA no n8n", url: "https://www.hostinger.com/tutorials/how-to-build-ai-agent-with-n8n/" }
status: draft
---

No n8n, um agente é um fluxo com o nó **AI Agent** no meio. É o que uso em automações de WhatsApp e Instagram.

## Montando

1. **Gatilho:** uma mensagem de chat, um webhook do WhatsApp ou um formulário.
2. **AI Agent:** o "cérebro". Nele você liga:
   - um **modelo de chat** (OpenAI, Gemini, Claude…);
   - **memória**, para lembrar a conversa;
   - **ferramentas**: outros nós que o agente pode chamar (Google Agenda, planilha, uma API HTTP, o banco).
3. **Saída:** responder no canal, criar o registro, avisar alguém.

## Detalhes que fazem diferença

- As ferramentas usam as credenciais dos próprios nós; o agente não guarda chave nenhuma.
- Escreva no prompt o que ele **não** pode fazer (dar desconto, prometer prazo) e quando passar para um humano.
- Se os passos são sempre os mesmos, um fluxo normal (sem agente) é mais barato e fácil de depurar.

## Exemplo de uso

Atendimento que responde dúvidas com base no catálogo, agenda horário e, se o cliente pedir algo fora do padrão, abre um chamado para a equipe.
