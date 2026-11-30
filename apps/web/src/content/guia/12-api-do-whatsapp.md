---
order: 12
title: "API do WhatsApp (Meta): templates, disparos e webhooks"
summary: Como uma empresa manda avisos e campanhas pela API oficial, o que a Meta exige e como não ser bloqueado.
audience: [d, e, r]
tags: [whatsapp, meta, api, webhooks, automacao]
refs:
  - { label: "Meta: enviar templates (Cloud API)", url: "https://developers.facebook.com/docs/whatsapp/cloud-api/guides/send-message-templates" }
  - { label: "Meta: preços da WhatsApp Business Platform", url: "https://developers.facebook.com/docs/whatsapp/pricing" }
  - { label: "Meta: endpoint de webhook", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint" }
status: draft
---

A **Cloud API** da Meta é o jeito oficial de uma empresa mandar mensagens de WhatsApp a partir do próprio sistema. Na página [API do WhatsApp](/whatsapp) dá para ver tudo isso funcionando, simulado.

## As peças

1. **Template aprovado:** mensagem com variáveis (`{{1}}`, `{{2}}`) que a Meta aprova antes. Categorias: marketing, utilidade e autenticação.
2. **Envio:** `POST /{PHONE_NUMBER_ID}/messages` com `type: template`, o nome do template, o idioma e os valores das variáveis.
3. **Webhooks:** a Meta avisa o seu endpoint quando a mensagem foi enviada, entregue, lida ou falhou, e quando o cliente responde.

## Regras que importam

- **Janela de 24 horas:** depois que o cliente fala com você, dá para responder livremente por 24 horas. Fora disso, só template.
- **Opt-in:** só envie para quem autorizou. Bloqueios derrubam a qualidade do número.
- **Custo por mensagem**, conforme categoria e país (a tabela muda; confira a da Meta).

## O que faz um disparo não dar problema

- **Fila com limite por segundo** e nova tentativa com espera sorteada quando a API devolver limite (429).
- **Webhook seguro:** confirmar o `hub.challenge` na verificação e a assinatura `X-Hub-Signature-256` com o app secret, sobre o corpo bruto.
- **Idempotência:** deduplicar status pelo id da mensagem, para não contar duas vezes.
- **Responder 200 rápido** e processar depois.

## Para empresas

Avisos de pedido e entrega, lembretes de consulta, cobrança no vencimento, carrinho esquecido e atendimento com IA que passa para uma pessoa quando precisa.
