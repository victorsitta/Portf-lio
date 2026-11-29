import { describe, expect, it } from "vitest";
import { checkJson, positionToLineColumn } from "./json-check";

function errorAt(text: string) {
  const r = checkJson(text);
  if (r.ok) throw new Error("esperava erro");
  return r;
}

describe("checkJson: válidos", () => {
  it("objeto conta as chaves", () => {
    expect(checkJson('{"a": 1, "b": [2]}')).toEqual({ ok: true, keys: 2, kind: "object" });
  });

  it("array e valores simples", () => {
    expect(checkJson("[1,2,3]")).toEqual({ ok: true, keys: 3, kind: "array" });
    expect(checkJson('"texto"')).toEqual({ ok: true, keys: 0, kind: "value" });
    expect(checkJson("-1.5e+3")).toEqual({ ok: true, keys: 0, kind: "value" });
  });

  it("Unicode e escapes", () => {
    expect(checkJson('{"ação": "çãõ 🌱", "e": "\\u00e7\\n"}').ok).toBe(true);
  });
});

describe("checkJson: erros com linha e coluna", () => {
  it("pede conteúdo quando vazio", () => {
    expect(errorAt("   ").line).toBeNull();
  });

  it("valor faltando", () => {
    const r = errorAt('{\n  "a": 1,\n  "b": }');
    expect([r.line, r.column]).toEqual([3, 8]);
    expect(r.message).toMatch(/Valor inesperado/);
  });

  it("vírgula sobrando", () => {
    const r = errorAt('{"a": 1,}');
    expect([r.line, r.column]).toEqual([1, 9]);
    expect(r.message).toMatch(/Vírgula sobrando/);
  });

  it("aspas simples", () => {
    expect(errorAt("{'a': 1}").message).toMatch(/aspas duplas/);
  });

  it("objeto não fechado", () => {
    expect(errorAt('{"a": 1').message).toMatch(/Faltou fechar o objeto/);
  });

  it("conteúdo extra", () => {
    const r = errorAt("[1] [2]");
    expect([r.line, r.column]).toEqual([1, 5]);
  });

  it("escape inválido", () => {
    expect(errorAt('"\\x"').message).toMatch(/Escape inválido/);
  });

  it("número com zero à esquerda", () => {
    expect(errorAt("[01]").message).toMatch(/Esperava , ou \]/);
  });
});

describe("positionToLineColumn", () => {
  it("converte posição em linha/coluna", () => {
    expect(positionToLineColumn("ab\ncd", 4)).toEqual({ line: 2, column: 2 });
  });
});
