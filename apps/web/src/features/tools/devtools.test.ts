import { describe, expect, it } from "vitest";
import {
  contrastRatio,
  csvToJson,
  diffLines,
  explainCron,
  generatePassword,
  hexToRgb,
  jsonToCsv,
  jsonToTs,
  parseTimestamp,
  parseUrl,
  passwordStrength,
  randomCpf,
  relativeTime,
  rgbToHsl,
  testRegex,
  validateCpf,
  wcag,
} from "./devtools";

describe("regex", () => {
  it("acha todas as ocorrências com grupos", () => {
    const r = testRegex("(\\d{2})/(\\d{2})", "", "01/02 e 03/04");
    expect(r.ok && r.matches.map((m) => m.groups)).toEqual([
      ["01", "02"],
      ["03", "04"],
    ]);
  });
  it("avisa erro de sintaxe", () => {
    expect(testRegex("(", "", "x").ok).toBe(false);
  });
});

describe("timestamp", () => {
  it("segundos e milissegundos dão a mesma data", () => {
    const a = parseTimestamp("1700000000");
    const b = parseTimestamp("1700000000000");
    expect(a.ok && b.ok && a.ms === b.ms).toBe(true);
  });
  it("tempo relativo", () => {
    expect(relativeTime(new Date(0), new Date(7200_000))).toBe("há 2 horas");
  });
});

describe("url", () => {
  it("separa as partes e os parâmetros", () => {
    const r = parseUrl("https://site.com/a/b?x=1&y=dois#topo");
    expect(r.ok && r.params).toEqual([
      ["x", "1"],
      ["y", "dois"],
    ]);
    expect(r.ok && r.hash).toBe("topo");
  });
});

describe("cores", () => {
  it("converte e mede contraste", () => {
    const white = hexToRgb("#fff");
    const black = hexToRgb("000000");
    expect(white && black && contrastRatio(white, black)).toBe(21);
    expect(wcag(4.6).aa).toBe(true);
    expect(rgbToHsl({ r: 255, g: 0, b: 0 })).toEqual({ h: 0, s: 100, l: 50 });
  });
});

describe("json → ts", () => {
  it("gera interfaces aninhadas", () => {
    const ts = jsonToTs(
      { nome: "Ana", idade: 30, endereco: { cidade: "SP" }, tags: ["a"] },
      "Pessoa",
    );
    expect(ts).toContain("export interface Pessoa");
    expect(ts).toContain("endereco: Endereco;");
    expect(ts).toContain("tags: string[];");
  });
});

describe("diff", () => {
  it("marca linhas adicionadas e removidas", () => {
    const d = diffLines("a\nb\nc", "a\nx\nc");
    expect(d.map((l) => l.kind)).toEqual(["same", "del", "add", "same"]);
  });
});

describe("cron", () => {
  it("explica e calcula as próximas execuções", () => {
    const r = explainCron("0 9 * * 1-5", new Date(2026, 10, 27, 10, 0)); // sexta 10h
    expect(r.ok && r.text).toBe("Roda às 09:00, de segunda a sexta.");
    expect(r.ok && r.next[0]?.getDay()).toBe(1);
  });
  it("rejeita campos fora do intervalo", () => {
    expect(explainCron("99 * * * *").ok).toBe(false);
    // 7 também é domingo, inclusive dentro de intervalos (1-7 = todos os dias)
    const all = explainCron("0 9 * * 1-7", new Date(2026, 10, 28, 10, 0));
    expect(all.ok && all.next.length).toBe(5);
    // dia do mês E dia da semana restritos: vale um OU outro (dia 13 ou sexta)
    const or = explainCron("0 0 13 * 5", new Date(2026, 10, 1, 0, 0));
    expect(or.ok && or.next.slice(0, 3).map((d) => d.getDate())).toEqual([6, 13, 20]);
    expect(or.ok && or.text).toContain("ou");
  });
});

describe("csv", () => {
  it("ida e volta com aspas", () => {
    const rows = csvToJson('nome,obs\nAna,"oi, tudo bem"\nRui,ok');
    expect(rows[0]).toEqual({ nome: "Ana", obs: "oi, tudo bem" });
    expect(jsonToCsv(rows)).toBe('nome,obs\nAna,"oi, tudo bem"\nRui,ok');
  });
});

describe("senha", () => {
  it("respeita o tamanho e tem os grupos pedidos", () => {
    const pw = generatePassword(20);
    expect(pw).toHaveLength(20);
    expect(/[A-Z]/.test(pw) && /\d/.test(pw)).toBe(true);
    expect(passwordStrength(pw).label).toBe("muito forte");
  });
});

describe("cpf", () => {
  it("valida conhecido e gera válido", () => {
    expect(validateCpf("111.444.777-35").ok).toBe(true);
    expect(validateCpf("111.444.777-34").ok).toBe(false);
    let s = 7;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
    expect(validateCpf(randomCpf(rand)).ok).toBe(true);
  });
});
