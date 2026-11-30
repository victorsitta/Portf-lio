import { describe, expect, it } from "vitest";
import {
  DEFAULT_CAMPAIGN,
  renderTemplate,
  simulateCampaign,
  statusWebhook,
  TEMPLATES,
  templatePayload,
} from "./sim";

const pedido = TEMPLATES.find((t) => t.id === "pedido");
if (!pedido) throw new Error("template de teste sumiu");

describe("templates", () => {
  it("preenche as variáveis e marca as que faltam", () => {
    expect(renderTemplate(pedido, ["Ana", "#1", "amanhã"])).toContain("Oi, Ana! Seu pedido #1");
    expect(renderTemplate(pedido, ["", "#1", "amanhã"])).toContain("[nome]");
  });

  it("monta o corpo no formato da Cloud API", () => {
    const p = templatePayload(pedido, ["Ana", "#1", "amanhã"]);
    expect(p.messaging_product).toBe("whatsapp");
    expect(p.type).toBe("template");
    expect(p.template.language.code).toBe("pt_BR");
    expect(p.template.components[0]?.parameters.map((x) => x.text)).toEqual([
      "Ana",
      "#1",
      "amanhã",
    ]);
  });

  it("webhook de falha traz o erro", () => {
    const w = statusWebhook("wamid.X", "failed");
    expect(w.entry[0]?.changes[0]?.value.statuses[0]).toMatchObject({
      id: "wamid.X",
      status: "failed",
    });
  });
});

describe("disparo", () => {
  it("é determinístico e cada contato termina num estado só", () => {
    const a = simulateCampaign(DEFAULT_CAMPAIGN);
    expect(a).toEqual(simulateCampaign(DEFAULT_CAMPAIGN));
    const t = a.totals;
    expect(
      t.blocked +
        t.read +
        (t.delivered - t.read) +
        t.failed +
        a.contacts.filter((c) => c.final === "sent" || c.final === "queued").length,
    ).toBe(DEFAULT_CAMPAIGN.contacts);
  });

  it("sem opt-in nem envia; limite por segundo gera novas tentativas", () => {
    const r = simulateCampaign({
      ...DEFAULT_CAMPAIGN,
      contacts: 100,
      perSecond: 10,
      noOptInPct: 20,
    });
    expect(r.totals.blocked).toBeGreaterThan(5);
    expect(r.totals.retries).toBeGreaterThan(0);
    // Nunca mais que o limite por segundo.
    const perSecond = new Map<number, number>();
    for (const c of r.contacts) {
      const first = c.timeline.indexOf("sent");
      if (first >= 0) perSecond.set(first, (perSecond.get(first) ?? 0) + 1);
    }
    expect(Math.max(...perSecond.values())).toBeLessThanOrEqual(10);
  });

  it("ids de mensagem únicos (base da idempotência)", () => {
    const r = simulateCampaign(DEFAULT_CAMPAIGN);
    expect(new Set(r.contacts.map((c) => c.messageId)).size).toBe(r.contacts.length);
  });
});
