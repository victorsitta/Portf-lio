/**
 * Validação de JSON com posição do erro (linha/coluna) e mensagem em pt-BR.
 * Os navegadores não informam posição de forma consistente (o V8 atual não informa),
 * então um analisador próprio localiza o primeiro erro. Sem rede, sem dependências.
 */

export interface JsonCheckOk {
  readonly ok: true;
  readonly keys: number;
  readonly kind: "object" | "array" | "value";
}

export interface JsonCheckError {
  readonly ok: false;
  readonly message: string;
  readonly line: number | null;
  readonly column: number | null;
}

export type JsonCheckResult = JsonCheckOk | JsonCheckError;

export function positionToLineColumn(
  text: string,
  position: number,
): { line: number; column: number } {
  const before = text.slice(0, Math.max(0, position));
  const lines = before.split("\n");
  return { line: lines.length, column: (lines[lines.length - 1]?.length ?? 0) + 1 };
}

interface ScanError {
  readonly position: number;
  readonly message: string;
}

class Scanner {
  private i = 0;
  constructor(private readonly s: string) {}

  run(): ScanError | null {
    try {
      this.ws();
      this.value();
      this.ws();
      if (this.i < this.s.length) this.fail("Conteúdo extra depois do fim do JSON");
      return null;
    } catch (e) {
      if (e instanceof ScanFailure) return { position: e.position, message: e.message };
      throw e;
    }
  }

  private fail(message: string): never {
    throw new ScanFailure(this.i, message);
  }

  private ws(): void {
    while (this.i < this.s.length && " \t\n\r".includes(this.s[this.i] ?? "")) this.i++;
  }

  private value(): void {
    const c = this.s[this.i];
    if (c === undefined) this.fail("O JSON terminou antes do esperado");
    if (c === "{") {
      this.object();
      return;
    }
    if (c === "[") {
      this.array();
      return;
    }
    if (c === '"') {
      this.string();
      return;
    }
    if (c === "-" || (c >= "0" && c <= "9")) {
      this.number();
      return;
    }
    for (const lit of ["true", "false", "null"]) {
      if (this.s.startsWith(lit, this.i)) {
        this.i += lit.length;
        return;
      }
    }
    if (c === "'") this.fail('Use aspas duplas ("), não simples');
    this.fail(`Valor inesperado: "${c}"`);
  }

  private object(): void {
    this.i++;
    this.ws();
    if (this.s[this.i] === "}") {
      this.i++;
      return;
    }
    for (;;) {
      this.ws();
      if (this.s[this.i] === "}") this.fail("Vírgula sobrando antes de }");
      if (this.s[this.i] !== '"') this.fail("Esperava uma chave entre aspas duplas");
      this.string();
      this.ws();
      if (this.s[this.i] !== ":") this.fail("Esperava : depois da chave");
      this.i++;
      this.ws();
      this.value();
      this.ws();
      const c = this.s[this.i];
      if (c === ",") {
        this.i++;
        continue;
      }
      if (c === "}") {
        this.i++;
        return;
      }
      this.fail(c === undefined ? "Faltou fechar o objeto com }" : "Esperava , ou }");
    }
  }

  private array(): void {
    this.i++;
    this.ws();
    if (this.s[this.i] === "]") {
      this.i++;
      return;
    }
    for (;;) {
      this.ws();
      if (this.s[this.i] === "]") this.fail("Vírgula sobrando antes de ]");
      this.value();
      this.ws();
      const c = this.s[this.i];
      if (c === ",") {
        this.i++;
        continue;
      }
      if (c === "]") {
        this.i++;
        return;
      }
      this.fail(c === undefined ? "Faltou fechar a lista com ]" : "Esperava , ou ]");
    }
  }

  private string(): void {
    this.i++;
    while (this.i < this.s.length) {
      const c = this.s[this.i] ?? "";
      if (c === '"') {
        this.i++;
        return;
      }
      if (c === "\n") this.fail("Quebra de linha dentro de texto (use \\n)");
      if (c === "\\") {
        const n = this.s[this.i + 1] ?? "";
        if (n === "u") {
          if (!/^[0-9a-fA-F]{4}$/.test(this.s.slice(this.i + 2, this.i + 6))) {
            this.fail("Escape \\u precisa de 4 dígitos hexadecimais");
          }
          this.i += 6;
          continue;
        }
        if (!'"\\/bfnrt'.includes(n) || n === "") this.fail(`Escape inválido: \\${n}`);
        this.i += 2;
        continue;
      }
      this.i++;
    }
    this.fail("Texto sem aspas de fechamento");
  }

  private number(): void {
    const m = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(this.s.slice(this.i));
    if (!m || m[0] === "-") this.fail("Número inválido");
    this.i += m[0].length;
  }
}

class ScanFailure extends Error {
  constructor(
    readonly position: number,
    message: string,
  ) {
    super(message);
  }
}

export function checkJson(text: string): JsonCheckResult {
  if (text.trim() === "") {
    return { ok: false, message: "Cole um JSON para validar.", line: null, column: null };
  }
  try {
    const value: unknown = JSON.parse(text);
    if (Array.isArray(value)) return { ok: true, keys: value.length, kind: "array" };
    if (value !== null && typeof value === "object") {
      return { ok: true, keys: Object.keys(value).length, kind: "object" };
    }
    return { ok: true, keys: 0, kind: "value" };
  } catch (error) {
    const scan = new Scanner(text).run();
    if (scan) {
      const { line, column } = positionToLineColumn(text, scan.position);
      return { ok: false, message: scan.message, line, column };
    }
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, message, line: null, column: null };
  }
}
