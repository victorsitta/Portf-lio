import { describe, expect, it } from "vitest";
import { isVisible, visibleOnly } from "./publication";

describe("isVisible", () => {
  it("mostra conteúdo publicado em qualquer ambiente", () => {
    expect(isVisible("published", { includeDrafts: false })).toBe(true);
    expect(isVisible("published", { includeDrafts: true })).toBe(true);
  });

  it("nunca mostra rascunho ou revisão em produção", () => {
    expect(isVisible("draft", { includeDrafts: false })).toBe(false);
    expect(isVisible("review", { includeDrafts: false })).toBe(false);
  });

  it("mostra rascunhos apenas quando permitido (desenvolvimento local)", () => {
    expect(isVisible("draft", { includeDrafts: true })).toBe(true);
  });
});

describe("visibleOnly", () => {
  it("filtra mantendo a ordem original", () => {
    const items = [
      { id: "a", status: "draft" as const },
      { id: "b", status: "published" as const },
      { id: "c", status: "review" as const },
      { id: "d", status: "published" as const },
    ];
    expect(visibleOnly(items, { includeDrafts: false }).map((i) => i.id)).toEqual(["b", "d"]);
  });
});
