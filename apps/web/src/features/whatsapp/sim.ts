/**
 * Simulação da API do WhatsApp (Cloud API da Meta), só no navegador. Nada é enviado.
 * - Templates com variáveis ({{1}}, {{2}}) e o corpo do pedido que iria para a Graph API.
 * - Disparo para uma lista: fila com limite por segundo, erros comuns (número inválido, sem opt-in,
 *   limite da API) e nova tentativa com espera crescente; cada mensagem tem um id (idempotência).
 * - Webhooks de status: enviada → entregue → lida (ou falhou), como a Meta avisa o seu sistema.
 * Lógica pura e com semente: o mesmo cenário dá sempre o mesmo resultado.
 */
import { createRandom } from "../../lib/random";

export type Category = "utility" | "marketing" | "authentication";

export interface Template {
  id: string;
  name: string;
  label: string;
  category: Category;
  body: string;
  /** Valores de exemplo de cada variável, na ordem. */
  vars: { label: string; example: string }[];
  buttons: string[];
}

export const TEMPLATES: Template[] = [
  {
    id: "pedido",
    name: "pedido_confirmado",
    label: "Pedido confirmado",
    category: "utility",
    body: "Oi, {{1}}! Seu pedido {{2}} foi confirmado e chega até {{3}}. Qualquer dúvida, é só responder aqui.",
    vars: [
      { label: "Nome", example: "Ana" },
      { label: "Pedido", example: "#4821" },
      { label: "Entrega", example: "sexta-feira" },
    ],
    buttons: ["Acompanhar pedido"],
  },
  {
    id: "consulta",
    name: "lembrete_consulta",
    label: "Lembrete de consulta",
    category: "utility",
    body: "Olá, {{1}}. Lembrete da sua consulta amanhã às {{2}}. Responda 1 para confirmar ou 2 para remarcar.",
    vars: [
      { label: "Nome", example: "Carlos" },
      { label: "Horário", example: "14h30" },
    ],
    buttons: ["Confirmar", "Remarcar"],
  },
  {
    id: "carrinho",
    name: "carrinho_esquecido",
    label: "Carrinho esquecido",
    category: "marketing",
    body: "{{1}}, você deixou {{2}} no carrinho. Para fechar hoje, use o cupom {{3}} 🙂",
    vars: [
      { label: "Nome", example: "Bia" },
      { label: "Produto", example: "o vaso de cimento" },
      { label: "Cupom", example: "VOLTA10" },
    ],
    buttons: ["Finalizar compra"],
  },
  {
    id: "codigo",
    name: "codigo_acesso",
    label: "Código de acesso",
    category: "authentication",
    body: "Seu código de acesso é {{1}}. Não compartilhe com ninguém.",
    vars: [{ label: "Código", example: "482 913" }],
    buttons: ["Copiar código"],
  },
];

export const CATEGORY_INFO: Record<Category, { name: string; when: string }> = {
  utility: {
    name: "Utilidade",
    when: "Aviso sobre algo que a pessoa fez ou pediu (pedido, agenda, cobrança).",
  },
  marketing: {
    name: "Marketing",
    when: "Promoção, novidade ou reativação. Precisa de opt-in claro.",
  },
  authentication: { name: "Autenticação", when: "Código de verificação de uso único." },
};

/** Texto final, com as variáveis preenchidas (variável vazia vira [variável]). */
export function renderTemplate(t: Template, values: string[]): string {
  return t.body.replace(/\{\{(\d+)\}\}/g, (_, n: string) => {
    const v = values[Number(n) - 1]?.trim();
    return v || `[${t.vars[Number(n) - 1]?.label.toLowerCase() ?? "variável"}]`;
  });
}

/** Corpo do POST /{PHONE_NUMBER_ID}/messages (formato da Cloud API para template). */
export function templatePayload(t: Template, values: string[], to = "5516999990000") {
  return {
    messaging_product: "whatsapp",
    to,
    type: "template",
    template: {
      name: t.name,
      language: { code: "pt_BR" },
      components: [
        {
          type: "body",
          parameters: t.vars.map((v, i) => ({
            type: "text",
            text: values[i]?.trim() || v.example,
          })),
        },
      ],
    },
  };
}

/** Exemplo do webhook de status que a Meta manda para o seu endpoint. */
export function statusWebhook(messageId: string, status: MsgStatus, to = "5516999990000") {
  return {
    object: "whatsapp_business_account",
    entry: [
      {
        changes: [
          {
            field: "messages",
            value: {
              messaging_product: "whatsapp",
              statuses: [
                {
                  id: messageId,
                  status,
                  recipient_id: to,
                  timestamp: "1764460800",
                  ...(status === "failed"
                    ? { errors: [{ code: 131026, title: "Message undeliverable" }] }
                    : {}),
                },
              ],
            },
          },
        ],
      },
    ],
  };
}

/* ---------------- disparo ---------------- */

export type MsgStatus = "queued" | "sent" | "delivered" | "read" | "failed";

export interface CampaignConfig {
  contacts: number;
  /** Mensagens que a API aceita por segundo (o resto volta com 429 e tenta de novo). */
  perSecond: number;
  /** % de números inválidos ou sem WhatsApp. */
  invalidPct: number;
  /** % de contatos sem opt-in (o sistema nem envia: bloqueado antes). */
  noOptInPct: number;
  /** % de quem lê a mensagem. */
  readPct: number;
  seed: number;
}

export const DEFAULT_CAMPAIGN: CampaignConfig = {
  contacts: 60,
  perSecond: 12,
  invalidPct: 4,
  noOptInPct: 8,
  readPct: 70,
  seed: 7,
};

export interface Contact {
  id: number;
  messageId: string;
  /** Status a cada segundo da simulação. */
  timeline: MsgStatus[];
  final: MsgStatus | "blocked";
  attempts: number;
}

export interface CampaignResult {
  contacts: Contact[];
  seconds: number;
  totals: {
    blocked: number;
    sent: number;
    delivered: number;
    read: number;
    failed: number;
    retries: number;
  };
  /** Status de cada segundo: quantos em cada estado. */
  frames: Record<MsgStatus | "blocked", number>[];
}

const msgId = (r: () => number) =>
  `wamid.${Array.from({ length: 12 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(r() * 32)]).join("")}`;

export function simulateCampaign(cfg: CampaignConfig, seconds = 14): CampaignResult {
  const r = createRandom(cfg.seed);
  const contacts: Contact[] = [];
  // Quem envia em qual segundo (fila com limite por segundo; o que passa do limite volta com espera).
  const queue: { c: Contact; at: number }[] = [];
  let retries = 0;

  for (let i = 0; i < cfg.contacts; i++) {
    const roll = r() * 100;
    const c: Contact = { id: i, messageId: msgId(r), timeline: [], final: "queued", attempts: 0 };
    if (roll < cfg.noOptInPct) c.final = "blocked";
    else queue.push({ c, at: 0 });
    contacts.push(c);
  }

  const sentAt = new Map<number, number>();
  const fate = new Map<
    number,
    { invalid: boolean; reads: boolean; deliverLag: number; readLag: number }
  >();
  for (const { c } of queue) {
    fate.set(c.id, {
      invalid: r() * 100 < cfg.invalidPct,
      reads: r() * 100 < cfg.readPct,
      deliverLag: 1 + Math.floor(r() * 2),
      readLag: 2 + Math.floor(r() * 6),
    });
  }

  for (let s = 0; s < seconds; s++) {
    const due = queue.filter((q) => q.at === s && !sentAt.has(q.c.id));
    due.forEach((q, i) => {
      q.c.attempts++;
      if (i < cfg.perSecond) sentAt.set(q.c.id, s);
      else {
        // 429: espera crescente com sorteio (jitter) antes de tentar de novo.
        retries++;
        q.at = s + 1 + Math.floor(r() * Math.min(4, q.c.attempts + 1));
      }
    });
  }

  for (const c of contacts) {
    if (c.final === "blocked") continue;
    const at = sentAt.get(c.id);
    const f = fate.get(c.id);
    for (let s = 0; s < seconds; s++) {
      let st: MsgStatus = "queued";
      if (at !== undefined && f && s >= at) {
        st = "sent";
        if (s >= at + f.deliverLag) st = f.invalid ? "failed" : "delivered";
        if (!f.invalid && f.reads && s >= at + f.deliverLag + f.readLag) st = "read";
      }
      c.timeline.push(st);
    }
    c.final = c.timeline[c.timeline.length - 1] ?? "queued";
  }

  const frames = Array.from({ length: seconds }, (_, s) => {
    const f: Record<MsgStatus | "blocked", number> = {
      blocked: 0,
      queued: 0,
      sent: 0,
      delivered: 0,
      read: 0,
      failed: 0,
    };
    for (const c of contacts) {
      if (c.final === "blocked") f.blocked++;
      else f[c.timeline[s] ?? "queued"]++;
    }
    return f;
  });

  const count = (k: MsgStatus | "blocked") => contacts.filter((c) => c.final === k).length;
  return {
    contacts,
    seconds,
    frames,
    totals: {
      blocked: count("blocked"),
      sent: contacts.filter((c) => sentAt.has(c.id)).length,
      delivered: count("delivered") + count("read"),
      read: count("read"),
      failed: count("failed"),
      retries,
    },
  };
}
