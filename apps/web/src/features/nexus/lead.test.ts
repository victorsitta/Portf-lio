import { describe, expect, it } from "vitest";
import { isLeadIntent, LEAD_STEPS, leadSummary, pageHints, recommend } from "./lead";

describe("diagnóstico de clientes", () => {
  it("reconhece quem quer contratar", () => {
    expect(isLeadIntent("Quero um orçamento")).toBe(true);
    expect(isLeadIntent("quero fazer um diagnóstico")).toBe(true);
    // Perguntas abertas vão para a IA, que convida para o diagnóstico.
    expect(isLeadIntent("preciso de um sistema para minha oficina")).toBe(false);
    expect(isLeadIntent("ele sabe aws?")).toBe(false);
  });

  it("tem as 4 etapas com opções", () => {
    expect(LEAD_STEPS.map((s) => s.key)).toEqual(["ramo", "problema", "hoje", "prazo"]);
    for (const s of LEAD_STEPS) expect(s.options.length).toBeGreaterThan(1);
  });

  it("indica o sistema do ramo e a solução do problema", () => {
    const links = recommend({ ramo: "Oficina mecânica", problema: "Atendimento no WhatsApp" });
    expect(links[0]?.href).toBe("/negocios/oficina-mecanica");
    expect(links.some((l) => l.href === "/solucoes/atendimento-whatsapp")).toBe(true);
    expect(recommend({ ramo: "Outro" }).some((l) => l.href === "/solucoes")).toBe(true);
  });

  it("resumo pronto, sem dado pessoal", () => {
    const s = leadSummary({
      ramo: "Clínica",
      problema: "Agenda",
      hoje: "Planilha",
      prazo: "O quanto antes",
    });
    expect(s).toContain("Clínica");
    expect(s).toContain("Agenda");
    expect(s).not.toMatch(/\d{4,}/);
  });

  it("sugestões conforme a página", () => {
    expect(pageHints("/negocios/oficina-mecanica").ramo).toBe("oficina mecânica");
    expect(pageHints("/guia/06-mcp").suggestions).toContain("O que é MCP?");
    expect(pageHints("/").suggestions).toEqual([]);
  });
});

describe("pedido de cotação (modo consultor)", () => {
  it("leva a ideia desenhada e o trabalho mais parecido", () => {
    const s = leadSummary({
      ramo: "Distribuidora",
      problema: "cotação demora",
      hoje: "planilha",
      prazo: "o quanto antes",
      ideia: "um sistema de cotação que monta o preço pelo catálogo",
      maisPerto: "CRM com pipeline",
    });
    expect(s).toContain("O que desenhamos no Nexus: um sistema de cotação");
    expect(s).toContain("Parecido com o que você já fez: CRM com pipeline");
    expect(s).toContain("Gostaria de uma cotação.");
  });

  it("sem ideia, continua sendo uma conversa", () => {
    expect(leadSummary({ ramo: "Pet shop" })).toContain("Gostaria de conversar sobre uma solução.");
  });
});
