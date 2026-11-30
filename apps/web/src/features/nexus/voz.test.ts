/**
 * Guarda do voz.yaml (as respostas do João nas palavras dele).
 * O que é pessoal ou da empresa só vai ao site com a decisão dele escrita no próprio arquivo.
 * Leitura por linhas, sem depender de biblioteca de YAML.
 */
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildBrain, search } from "./agent";
import { terms } from "./ask";
import { PERSONAL_GATE, type VozEntry, vozDocs } from "./knowledge";

const raw = readFileSync(new URL("../../content/voz.yaml", import.meta.url), "utf-8").replace(
  /\r\n/g,
  "\n",
);
const entries = raw
  .split(/\n(?=- id: )/)
  .filter((b) => b.startsWith("- id: "))
  .map((b) => {
    const field = (k: string) => b.match(new RegExp(`^ {2}${k}: (.+)$`, "m"))?.[1]?.trim();
    return {
      id: b.match(/^- id: (.+)$/m)?.[1]?.trim() ?? "",
      resposta: field("resposta"),
      publico: field("publico"),
      status: field("status"),
      temas: field("temas") ?? "",
      motivo: field("motivo") ?? field("pendente_por"),
      limite: field("limite"),
      soSePerguntarem: field("so_se_perguntarem") === "true",
      pergunta: field("pergunta") ?? "",
    };
  });

const EMPRESAS = /entende|draiven|nanomed/;

describe("voz.yaml", () => {
  it("tem entradas e cada uma tem id, resposta, publico e status", () => {
    expect(entries.length).toBeGreaterThan(5);
    for (const e of entries) {
      expect(e.id, "id").toMatch(/^[a-z0-9-]+$/);
      expect(e.resposta, e.id).toBeTruthy();
      // Privado ("nao") não fica neste arquivo: ele vai para o GitHub público.
      expect(["sim", "pendente"], e.id).toContain(e.publico);
      expect(e.status, e.id).toBe("draft");
    }
  });

  it("não repete id", () => {
    const ids = entries.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("o que não vai ao site diz por quê", () => {
    for (const e of entries.filter((x) => x.publico !== "sim")) expect(e.motivo, e.id).toBeTruthy();
  });

  it("toda resposta pública sobre empresa tem o limite combinado com o João", () => {
    for (const e of entries.filter((x) => x.publico === "sim" && EMPRESAS.test(x.temas)))
      expect(e.limite, e.id).toBeTruthy();
  });

  it("vida pessoal é pública só quando perguntarem", () => {
    for (const e of entries.filter((x) => x.publico === "sim" && /familia/.test(x.temas)))
      expect(e.soSePerguntarem, e.id).toBe(true);
  });

  it("o assistente da Entende.ai aparece só por cima", () => {
    expect(entries.some((e) => e.id === "sem-pedir-detalhe")).toBe(false);
    const curta = entries.find((e) => e.id === "sem-pedir");
    expect(curta?.publico).toBe("sim");
    expect(curta?.resposta).not.toMatch(/financeiro|tutorial|voz/i);
  });
});

/** As entradas do arquivo no formato que o build usa. */
const asEntries = (): VozEntry[] =>
  entries.map((e) => ({
    id: e.id,
    data: {
      pergunta: e.pergunta,
      resposta: (e.resposta ?? "").replace(/^"|"$/g, ""),
      temas: e.temas
        .replace(/[[\]]/g, "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      publico: e.publico as "sim" | "nao" | "pendente",
      so_se_perguntarem: e.soSePerguntarem,
    },
  }));

describe("voz no Nexus", () => {
  const docs = vozDocs(asEntries());

  it("só o que o João liberou entra no conhecimento", () => {
    const fechados = entries.filter((e) => e.publico !== "sim").map((e) => `voz:${e.id}`);
    for (const id of fechados) expect(docs.map((d) => d.id)).not.toContain(id);
    expect(docs.length).toBe(entries.filter((e) => e.publico === "sim").length);
    expect(
      vozDocs([
        {
          id: "x",
          data: {
            pergunta: "p",
            resposta: "r",
            temas: [],
            publico: "nao",
            so_se_perguntarem: false,
          },
        },
      ]),
    ).toEqual([]);
  });

  it("a citação é a frase dele, sem mexer", () => {
    const quem = docs.find((d) => d.id === "voz:quem");
    expect(quem?.quote).toMatch(/^Sou um menino que começou a fabricar vasos/);
  });

  it("vida pessoal só aparece quando perguntam sobre ela", () => {
    const brain = buildBrain({ faq: [], docs });
    const pessoal = (q: string) => search(brain, terms(q), 10).some((h) => Boolean(h.doc.gate));
    expect(pessoal("ele tem noiva?")).toBe(true);
    expect(pessoal("qual o sonho dele?")).toBe(true);
    expect(pessoal("quem é o joão?")).toBe(false);
    expect(pessoal("o que ele ama fazer no trabalho?")).toBe(false);
    expect(PERSONAL_GATE).toContain("noiva");
  });
});

// Com o build feito, confere o arquivo que vai para o navegador de verdade.
const built = new URL("../../../dist/nexus/conhecimento.json", import.meta.url);
describe.skipIf(!existsSync(built))("voz no conhecimento do build", () => {
  it("nada de 'nao' ou 'pendente' no JSON publicado", () => {
    const json = readFileSync(built, "utf-8");
    for (const e of entries.filter((x) => x.publico !== "sim")) {
      expect(json).not.toContain(`"voz:${e.id}"`);
      const trecho = (e.resposta ?? "").replace(/^"|"$/g, "").slice(0, 40);
      if (trecho) expect(json).not.toContain(trecho);
    }
  });
});
