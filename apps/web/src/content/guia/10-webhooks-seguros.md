---
order: 10
title: "Webhooks sem dor: assinatura, idempotência e resposta rápida"
summary: Confirmar que veio de quem diz, não processar duas vezes e responder antes de o remetente desistir.
audience: [d]
tags: [backend, webhooks, seguranca]
refs:
  - { label: "GitHub: validar entregas de webhook", url: "https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries" }
  - { label: "Stripe: assinaturas de webhook", url: "https://docs.stripe.com/webhooks" }
status: draft
---

Webhook é o outro sistema chamando o seu quando algo acontece (pagamento aprovado, mensagem recebida). Três cuidados resolvem quase todos os problemas.

## 1. Assinatura (HMAC)

O remetente assina o corpo com um segredo compartilhado e manda a assinatura num cabeçalho (`X-Hub-Signature-256` no GitHub e na Meta, `Stripe-Signature` no Stripe). Você recalcula com o mesmo segredo e compara **em tempo constante**. Sem assinatura válida, descarta.

## 2. Idempotência

O remetente reenvia quando não recebe resposta a tempo. Use o id do evento como **chave de idempotência**: se já processou, responde 200 e não faz de novo. Assim o pagamento não é cobrado duas vezes.

## 3. Responder rápido

Confirme o recebimento (200) em poucos segundos e faça o trabalho pesado depois, numa fila. Webhook lento vira reenvio, e reenvio sem idempotência vira duplicidade.

Na área de ferramentas dá para criar um endereço de teste, configurar status e atraso da resposta e conferir assinaturas HMAC.
