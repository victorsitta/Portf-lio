import { describe, expect, it } from "vitest";
import {
  captureEvent,
  cleanHeaders,
  isHookId,
  MAX_BODY,
  newHookId,
  parseResponseConfig,
  RATE_PER_MINUTE,
  rateLimit,
  readCapped,
  route,
} from "./hooks";

const ID = "0123456789abcdef0123456789abcdef";
const enc = (s: string) => new TextEncoder().encode(s);

describe("ids", () => {
  it("gera 32 hexadecimais e valida o formato", () => {
    const id = newHookId((b) => b.fill(171));
    expect(id).toBe("ab".repeat(16));
    expect(isHookId(id)).toBe(true);
    expect(isHookId("ABC")).toBe(false);
    expect(isHookId(`${ID}0`)).toBe(false);
    expect(isHookId(undefined)).toBe(false);
  });
});

describe("rotas", () => {
  it("separa criação, recebimento, lista, ao vivo e apagar", () => {
    expect(route("POST", "/api/hooks")).toEqual({ kind: "create" });
    expect(route("GET", "/api/hooks")).toEqual({ kind: "not-found" });
    expect(route("PUT", `/h/${ID}/pedidos/1`)).toEqual({ kind: "receive", id: ID });
    expect(route("POST", "/h/curto")).toEqual({ kind: "not-found" });
    expect(route("GET", `/api/hooks/${ID}/events`)).toEqual({ kind: "events", id: ID });
    expect(route("GET", `/api/hooks/${ID}/live`)).toEqual({ kind: "live", id: ID });
    expect(route("DELETE", `/api/hooks/${ID}`)).toEqual({ kind: "clear", id: ID });
    expect(route("GET", "/ferramentas/")).toEqual({ kind: "assets" });
    expect(route("GET", "/")).toEqual({ kind: "assets" });
  });
});

describe("captura", () => {
  it("descarta cabeçalhos com IP e cookies", () => {
    const h = cleanHeaders([
      ["CF-Connecting-IP", "1.2.3.4"],
      ["X-Forwarded-For", "1.2.3.4"],
      ["Cookie", "a=1"],
      ["Content-Type", "application/json"],
    ]);
    expect(h).toEqual([["content-type", "application/json"]]);
  });

  it("guarda método, rota, query e corpo de texto", () => {
    const e = captureEvent({
      seq: 3,
      at: 10,
      method: "post",
      url: new URL(`https://x.dev/h/${ID}/pedidos/criado?origem=loja&v=2`),
      headers: [["content-type", "application/json"]],
      body: enc('{"id":7}'),
    });
    expect(e).toMatchObject({
      seq: 3,
      method: "POST",
      path: "/pedidos/criado",
      query: [
        ["origem", "loja"],
        ["v", "2"],
      ],
      body: '{"id":7}',
      size: 8,
      truncated: false,
      binary: false,
    });
  });

  it("corta corpo grande e guarda binário em base64", () => {
    const big = captureEvent({
      seq: 1,
      at: 0,
      method: "POST",
      url: new URL(`https://x.dev/h/${ID}`),
      headers: [],
      body: new Uint8Array(MAX_BODY + 10).fill(97),
    });
    expect(big.truncated).toBe(true);
    expect(big.body.length).toBe(MAX_BODY);
    expect(big.path).toBe("/");

    const bin = captureEvent({
      seq: 2,
      at: 0,
      method: "POST",
      url: new URL(`https://x.dev/h/${ID}`),
      headers: [],
      body: new Uint8Array([0, 1, 2, 255]),
    });
    expect(bin.binary).toBe(true);
    expect(bin.body).toBe("AAEC/w==");
  });
});

describe("limite por minuto", () => {
  it("aceita até o limite e libera depois de um minuto", () => {
    let recent: number[] = [];
    for (let i = 0; i < RATE_PER_MINUTE; i++) {
      const r = rateLimit(recent, 1000 + i);
      expect(r.ok).toBe(true);
      recent = r.recent;
    }
    expect(rateLimit(recent, 2000).ok).toBe(false);
    expect(rateLimit(recent, 70_000).ok).toBe(true);
  });
});

describe("leitura com teto", () => {
  const stream = (chunks: number[]) =>
    new ReadableStream<Uint8Array>({
      start(c) {
        for (const n of chunks) c.enqueue(new Uint8Array(n).fill(97));
        c.close();
      },
    });
  it("junta as partes e recusa quando passa do teto, sem confiar no content-length", async () => {
    expect((await readCapped(stream([3, 4]), 10))?.length).toBe(7);
    expect(await readCapped(stream([6, 6]), 10)).toBeNull();
    expect((await readCapped(null, 10))?.length).toBe(0);
  });
});

describe("corte em UTF-8", () => {
  it("não parte um caractere ao meio no limite de 64 KB", () => {
    const text = `${"a".repeat(MAX_BODY - 1)}é${"b".repeat(10)}`; // "é" ocupa 2 bytes e cruza o limite
    const e = captureEvent({
      seq: 1,
      at: 0,
      method: "POST",
      url: new URL(`https://x.dev/h/${ID}`),
      headers: [],
      body: enc(text),
    });
    expect(e.binary).toBe(false);
    expect(e.truncated).toBe(true);
    expect(e.body.endsWith("a")).toBe(true);
  });
});

describe("resposta configurável", () => {
  it("aceita status e atraso dentro do permitido e recusa o resto", () => {
    expect(parseResponseConfig({ status: 503, delayMs: 2000 })).toEqual({
      status: 503,
      delayMs: 2000,
      body: "",
    });
    expect(parseResponseConfig({ status: 418 })).toBeNull();
    expect(parseResponseConfig({ status: 200, delayMs: 20_000 })).toBeNull();
    expect(parseResponseConfig({ status: 200, body: "x".repeat(3000) })).toBeNull();
    expect(parseResponseConfig(null)).toBeNull();
    expect(route("PUT", `/api/hooks/${ID}/response`)).toEqual({ kind: "config", id: ID });
  });
});
