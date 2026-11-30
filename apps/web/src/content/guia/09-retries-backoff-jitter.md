---
order: 9
title: "Retries, backoff e jitter: por que o servidor cai de novo"
summary: Tentar de novo ao mesmo tempo derruba o servidor que acabou de voltar. Espalhar as tentativas resolve.
audience: [d]
tags: [backend, resiliencia, sistemas-distribuidos]
refs:
  - { label: "AWS Architecture Blog: Exponential Backoff And Jitter", url: "https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/" }
status: draft
---

Quando um serviço cai e volta, todos os clientes tentam de novo. Se tentam **juntos**, a carga passa da capacidade e ele cai outra vez. É o efeito manada.

## As estratégias

- **Sem espera:** tenta na hora. O pior caso.
- **Backoff exponencial:** espera 1, 2, 4, 8… Melhor, mas todos esperam igual e voltam em ondas.
- **Jitter total:** sorteia a espera entre zero e o teto do backoff. As tentativas se espalham.
- **Jitter igual:** metade fixa, metade sorteada.
- **Decorrelacionado:** cada espera nasce da anterior. É a recomendação do artigo da AWS.

## Regras de produção

- Limite de tentativas e teto de espera.
- Só repita o que é seguro repetir (operação **idempotente**).
- Respeite o cabeçalho `Retry-After` quando o servidor mandar.

No simulador "Sistemas que não caem" (visão Dev) dá para ver as cinco estratégias lado a lado no mesmo cenário.
