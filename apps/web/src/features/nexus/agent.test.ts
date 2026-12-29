import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildBrain, type Knowledge, NexusAgent } from "./agent";
import { editDistance, normalize, stem, terms } from "./ask";
import { chunk, flatten, markdownToText } from "./knowledge";

const fixture: Knowledge = {
  faq: [
    {
      id: "nuvem",
      q: "Ele sabe AWS?",
      keys: ["nuvem", "aws"],
      answer: "Sim, tem a AWS Cloud Practitioner.",
      links: [{ label: "Certificações", href: "/certificacoes" }],
    },
    {
      id: "preco",
      q: "Quanto custa um sistema?",
      keys: ["preco", "orcamento"],
      answer: "Depende do diagnóstico.",
      links: [{ label: "Contato", href: "/#contato" }],
    },
  ],
  docs: [
    {
      id: "experiencia:draiven",
      kind: "experiencia",
      title: "Draiven · Freelance",
      text: "Automações de WhatsApp e Instagram, chatbots e workflows com n8n e Typebot.",
      href: "/experience/draiven",
    },
    {
      id: "experiencia:entende-ai",
      kind: "experiencia",
      title: "Entende.ai · Desenvolvedor Full Stack Jr",
      text: "Levou o CRM de 20% a 100% com TypeScript, Node.js e Supabase.",
      href: "/experience/entende-ai",
    },
    {
      id: "negocio:oficina",
      kind: "negocio",
      title: "Sistema para oficina mecânica",
      text: "Orçamento aprovado pelo WhatsApp, ordem de serviço, peças e aviso de carro pronto.",
      href: "/negocios/oficina-mecanica",
    },
  ],
};

describe("texto", () => {
  it("tira acento, plural e reconhece erro de digitação", () => {
    expect(normalize("Certificações!")).toBe("certificacoes");
    expect(stem("certificacoes")).toBe("certificacao");
    expect(editDistance("automacao", "automasao")).toBe(1);
    expect(terms("Quais certificaçoes ele tem?")).toContain("certificado");
    expect(terms("ele sabe amazom?")).toContain("nuvem");
  });
  it("transforma conteúdo em frases e corta textos longos", () => {
    expect(flatten({ status: "draft", name: "X", stack: ["A", "B"] })).toEqual(["X", "A, B"]);
    expect(markdownToText("# Título\n![foto](a.jpg) [link](/x) **forte**")).toBe(
      "Título link forte",
    );
    expect(chunk("Uma frase. ".repeat(200), 300).every((c) => c.length <= 320)).toBe(true);
  });
});

describe("NexusAgent", () => {
  const agent = () => new NexusAgent(buildBrain(fixture));

  it("responde com a resposta aprovada", () => {
    const r = agent().reply("o joão sabe aws?");
    expect(r.source).toBe("aprovada");
    expect(r.text).toContain("Cloud Practitioner");
  });

  it("busca no portfólio quando não há resposta pronta", () => {
    const r = agent().reply("tem algo para oficina mecanica?");
    expect(r.source).toBe("portfolio");
    expect(r.links[0]?.href).toBe("/negocios/oficina-mecanica");
  });

  it("entende continuação da conversa", () => {
    const a = agent();
    a.reply("o que ele fez na draiven?");
    const r = a.reply("e quais ferramentas?");
    expect(r.links.some((l) => l.href === "/experience/draiven")).toBe(true);
  });

  it("não informa dado pessoal", () => {
    expect(agent().reply("qual o endereço dele?").source).toBe("privacidade");
    expect(agent().reply("qual o cpf?").source).toBe("privacidade");
  });

  it("leva até uma página", () => {
    expect(agent().reply("me leva para os projetos").navigate).toBe("/projetos");
  });

  it("muda o tom conforme quem pergunta", () => {
    const a = agent();
    const r = a.reply("sou recrutador");
    expect(r.setAudience).toBe("r");
    expect(a.audience).toBe("r");
  });

  it("diz que não sabe em vez de inventar", () => {
    expect(agent().reply("qual a cor favorita do gato do vizinho?").source).toBe("nao-sei");
  });
});

// Com o build feito, confere perguntas reais contra o conhecimento de verdade.
const built = new URL("../../../dist/nexus/conhecimento.json", import.meta.url);
describe.skipIf(!existsSync(built))("perguntas reais (conhecimento do build)", () => {
  // O corpo roda mesmo quando a suíte é pulada; sem o build não há o que ler.
  if (!existsSync(built)) {
    it.skip("precisa do build", () => {});
    return;
  }
  const k = JSON.parse(readFileSync(built, "utf-8")) as Knowledge;
  const brain = buildBrain(k);
  const cases: [string, RegExp][] = [
    ["quem é o joão?", /São Carlos/],
    ["onde ele trabalha?", /Entende\.ai/],
    ["o que ele fez na entende?", /CRM/],
    ["o que o joão fez na entende.ai?", /CRM/],
    ["ele faz automação de whatsapp?", /n8n|WhatsApp/],
    ["tem sistema pra academia?", /academia|Academia/],
    ["quais certificaçoes?", /Cloud Practitioner/],
    ["o que os professores falam dele?", /recomend/i],
    ["ele usa docker?", /Docker/],
    ["quanto custa?", /diagnóstico/],
    ["o que é RAG?", /RAG/],
    ["ele fala ingles?", /inglês/i],
    ["o que é MCP?", /MCP|protocolo|padrão/i],
    ["como criar um agente no n8n?", /n8n/i],
    ["o backend do site está junto do front?", /Worker|deploy/i],
    ["o que é prompt injection?", /injection|OWASP/i],
    ["como a ia pode ajudar minha empresa?", /atendimento|IA|negócio/i],
  ];

  it("continuação fica no assunto (Entende.ai → tecnologias de lá)", () => {
    const agent = new NexusAgent(brain);
    agent.reply("o que ele fez na entende?");
    const r = agent.reply("e quais tecnologias usa lá?");
    expect(`${r.text} ${r.links.map((l) => l.href).join(" ")}`).toMatch(/entende/i);
  });
  for (const [q, re] of cases) {
    it(q, () => {
      const r = new NexusAgent(brain).reply(q);
      expect(r.source).not.toBe("nao-sei");
      expect(`${r.text} ${r.links.map((l) => l.label).join(" ")}`).toMatch(re);
    });
  }

  const outros: [string, RegExp, string][] = [
    ["o que é o vida+?", /escuta emocional/, "/projetos/vida-acolhimento"],
    ["o que é o lovedev hub?", /sistema de gestão/, "/projetos/lovedev-hub"],
  ];
  for (const [q, re, href] of outros) {
    it(`Projeto: ${q}`, () => {
      const r = new NexusAgent(brain).reply(q);
      expect(r.text).toMatch(re);
      expect(r.links.map((l) => l.href)).toContain(href);
    });
  }

  const agro: [string, RegExp][] = [
    ["o que é o agromonitor?", /guarda grão em silo/],
    ["como o agromonitor avisa?", /WhatsApp, SMS/],
    ["o agromonitor manda whatsapp?", /provedor configurado/],
    ["com quantos graus o agromonitor avisa", /25 °C/],
    ["o agromonitor funciona sem internet?", /última leitura/],
    ["quais tecnologias usa no agromonitor?", /Supabase/],
    ["quanto custa o agromonitor?", /orçamento/],
    ["o agromonitor tem clientes reais?", /simuladas/],
    ["o agromonitor liga o ventilador?", /Não liga nada/],
    ["se o sensor do silo quebrar?", /3 horas/],
    ["quais grãos o agromonitor aceita, soja e milho?", /feijão/],
    ["como o motorista usa o agromonitor?", /link/],
    ["o agromonitor tem relatorio em pdf?", /PDF/],
    ["agromonitor é seguro? uma fazenda ve a outra?", /RLS/],
    ["agromonitor substitui o agronomo?", /Não substitui/],
    ["quem instala os cabos do agromonitor?", /técnico habilitado/],
    ["pra que serve o agromonitor", /ninguém vê/],
  ];
  for (const [q, re] of agro) {
    it(`AgroMonitor: ${q}`, () => {
      const r = new NexusAgent(brain).reply(q);
      expect(r.text).toMatch(re);
      expect(r.links.map((l) => l.href)).toContain("/projetos/agromonitor");
    });
  }

  it("AgroMonitor: continua o assunto e entende a página aberta", () => {
    const talk = new NexusAgent(brain);
    talk.reply("o que é o agromonitor?");
    expect(talk.reply("e quanto custa?").text).toMatch(/tabela de partida/);
    const page = new NexusAgent(brain);
    page.page = "/projetos/agromonitor";
    expect(page.reply("os dados são reais?").text).toMatch(/simuladas/);
    expect(page.reply("com que temperatura ele avisa?").text).toMatch(/25 °C/);
  });

  it("AgroMonitor não toma as perguntas gerais", () => {
    const page = new NexusAgent(brain);
    page.page = "/projetos/agromonitor";
    page.reply("como o agromonitor avisa?");
    for (const [q, re] of [
      ["Quanto custa um sistema?", /diagnóstico/],
      ["onde ele trabalha hoje?", /Entende\.ai/],
      ["o que ele fez na entende?", /CRM/],
      ["Quem é o João?", /São Carlos/],
    ] as const)
      expect(page.reply(q).text).toMatch(re);
    expect(new NexusAgent(brain).reply("quanto custa?").text).toMatch(/diagnóstico/);
  });
});
