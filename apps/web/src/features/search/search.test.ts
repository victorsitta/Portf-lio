import { describe, expect, it } from "vitest";
import { fold, type SearchItem, search } from "./search";

const items: SearchItem[] = [
  { g: "Páginas", t: "Início", d: "Do vaso ao algoritmo", h: "/" },
  { g: "Para empresas", t: "Atendimento no WhatsApp", d: "Vendas 24 horas", h: "/a" },
  { g: "Ferramentas", t: "Testador de webhook", d: "Recebe e mostra ao vivo", h: "/b" },
  { g: "Blog", t: "Prêmios do Transforme-se", d: "Nota 1000 e Colega para Toda Hora", h: "/c" },
];

describe("busca", () => {
  it("ignora acentos e maiúsculas", () => {
    expect(fold("Início ÇÃO")).toBe("inicio cao");
    expect(search(items, "premios")[0]?.h).toBe("/c");
  });
  it("exige todas as palavras e prioriza o título", () => {
    expect(search(items, "whatsapp vendas").map((i) => i.h)).toEqual(["/a"]);
    expect(search(items, "webhook")[0]?.h).toBe("/b");
    expect(search(items, "nada disso")).toEqual([]);
  });
  it("sem texto mostra páginas e ferramentas", () => {
    expect(search(items, "  ").map((i) => i.h)).toEqual(["/", "/b"]);
  });
});
