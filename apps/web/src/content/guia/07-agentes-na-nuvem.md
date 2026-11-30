---
order: 7
title: "Onde criar agentes: AWS, Google, OpenAI e código próprio"
summary: Bedrock, Agent Development Kit do Google, Agents SDK da OpenAI, LangGraph e n8n. O que cada um faz e quando eu escolheria.
audience: [d, r]
tags: [ia, agentes, aws, google, openai]
refs:
  - { label: "AWS: como o Bedrock Agents funciona", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html" }
  - { label: "Google: Agent Development Kit (quickstart)", url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/agent-development-kit/quickstart" }
  - { label: "OpenAI: Agents SDK", url: "https://openai.github.io/openai-agents-python/" }
  - { label: "LangGraph: quickstart", url: "https://docs.langchain.com/oss/python/langgraph/quickstart" }
status: draft
---

Não existe um lugar único para criar agentes. O que muda é quanto você quer controlar e onde a empresa já está.

## As opções

- **Amazon Bedrock (AWS):** o agente junta um modelo, instruções, **grupos de ação** (APIs descritas em OpenAPI, normalmente com Lambda) e **bases de conhecimento** (RAG gerenciado). Bom para quem já está na AWS. A própria documentação da AWS hoje indica o **Bedrock AgentCore** para projetos novos.
- **Google ADK (Agent Development Kit):** framework em Python (e outras linguagens) para agentes e multiagentes, otimizado para o Gemini mas aberto a outros modelos. Roda local com uma interface de teste e sobe para o Agent Engine do Vertex AI.
- **OpenAI Agents SDK:** poucos blocos: agentes, ferramentas, **handoffs** (passar a conversa para um agente especialista) e **guardrails** (validar entrada e saída). Tem rastreamento das execuções.
- **LangGraph / LangChain:** código próprio, independente de provedor. Mais trabalho, mais controle.
- **n8n:** sem código, ótimo para automações de atendimento e integrações rápidas.

## Como eu escolheria

- Automação de atendimento rápida para uma pequena empresa: **n8n**.
- Produto com regras próprias e troca de modelo no futuro: **LangGraph** ou código próprio.
- Empresa já na AWS ou no Google, com dados lá dentro: **Bedrock** ou **ADK**.

Em qualquer um: limite de passos, logs, testes com perguntas reais e nada de chave no navegador.
