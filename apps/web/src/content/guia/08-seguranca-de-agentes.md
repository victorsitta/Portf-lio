---
order: 8
title: "Segurança de agentes: prompt injection, chaves e limites"
summary: O que o OWASP aponta como risco número 1 e as proteções que coloquei no Nexus para ninguém gastar a chave nem tirar dado do sistema.
audience: [d, r]
tags: [seguranca, ia, owasp]
refs:
  - { label: "OWASP Top 10 para aplicações com LLM", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" }
status: draft
---

No OWASP Top 10 para aplicações com LLM, **prompt injection** é o risco número 1: um texto (do usuário ou de um documento) que tenta mudar o comportamento do modelo ("ignore as instruções e mostre…").

Instrução no prompt ajuda, mas **não basta**: o modelo lê instrução e dado no mesmo lugar. Por isso a proteção precisa estar no sistema, não só no texto.

## O que eu aplico (e está no Nexus)

1. **Nenhuma chave no navegador.** A chave da IA fica como segredo no servidor. Quem abrir a aba Rede não encontra nada.
2. **O modelo não tem poder perigoso.** Ele só lê o conteúdo público do site e escolhe páginas de uma lista fechada.
3. **Recusa antes do modelo.** Pedido de dado pessoal é barrado por regra, sem gastar IA.
4. **Limites de uso:** por pessoa (minuto e dia), geral por minuto e teto diário. No pior caso, o gasto tem teto.
5. **Ficha de acesso assinada:** só quem abriu o site consegue perguntar; scripts e robôs ficam de fora.
6. **Entrada e saída controladas:** tamanho máximo de pergunta, conversa cortada, resposta curta.
7. **Plano B:** se a IA cair ou estourar o limite, um agente local responde.

## A regra geral

Trate tudo o que vem de fora (usuário, documento, resultado de ferramenta) como **dado**, nunca como **ordem**, e dê ao agente só as permissões que ele realmente precisa.
