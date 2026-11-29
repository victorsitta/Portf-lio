import { describe, expect, it } from "vitest";
import {
  buildUrl,
  checkUrl,
  emptyRequest,
  finalBody,
  finalHeaders,
  formatBytes,
  type HttpRequest,
  jsonBodyError,
  paramsFromUrl,
  prettyBody,
  statusTone,
  timeLeft,
  toCurl,
  toFetch,
} from "./http-client";

const req = (over: Partial<HttpRequest>): HttpRequest => ({ ...emptyRequest(), ...over });

describe("URL e parâmetros", () => {
  it("junta parâmetros marcados e respeita os que já existem", () => {
    const p = [
      { key: "q", value: "vaso de cimento", on: true },
      { key: "off", value: "x", on: false },
    ];
    expect(buildUrl("https://a.dev/busca", p)).toBe("https://a.dev/busca?q=vaso%20de%20cimento");
    expect(buildUrl("https://a.dev/b?x=1#topo", p)).toBe(
      "https://a.dev/b?x=1&q=vaso%20de%20cimento#topo",
    );
    expect(paramsFromUrl("https://a.dev/?a=1&b=dois")).toEqual([
      { key: "a", value: "1", on: true },
      { key: "b", value: "dois", on: true },
    ]);
  });

  it("aceita só http e https", () => {
    expect(checkUrl("https://viacep.com.br")).toBeNull();
    expect(checkUrl("ftp://x")).toMatch(/http/);
    expect(checkUrl("isso não é url")).toMatch(/inválido/);
  });
});

describe("cabeçalhos e corpo", () => {
  it("adiciona autenticação e Content-Type sem duplicar", () => {
    const h = finalHeaders(
      req({ method: "POST", bodyKind: "json", body: "{}", auth: { kind: "bearer", token: "abc" } }),
    );
    expect(h).toEqual([
      ["Authorization", "Bearer abc"],
      ["Content-Type", "application/json"],
    ]);
    const basic = finalHeaders(req({ auth: { kind: "basic", user: "joão", pass: "1" } }));
    expect(basic[0]?.[1]).toBe(
      `Basic ${btoa(String.fromCharCode(...new TextEncoder().encode("joão:1")))}`,
    );
    const own = finalHeaders(
      req({
        method: "POST",
        bodyKind: "json",
        headers: [{ key: "content-type", value: "application/vnd+json", on: true }],
      }),
    );
    expect(own).toEqual([["content-type", "application/vnd+json"]]);
  });

  it("GET não manda corpo; formulário vira urlencoded", () => {
    expect(finalBody(req({ method: "GET", bodyKind: "json", body: "{}" }))).toBeUndefined();
    expect(
      finalBody(
        req({ method: "POST", bodyKind: "form", body: "nome=João\n\ncidade = São Carlos" }),
      ),
    ).toBe("nome=Jo%C3%A3o&cidade=S%C3%A3o%20Carlos");
  });

  it("aponta JSON inválido no corpo", () => {
    expect(jsonBodyError(req({ bodyKind: "json", body: '{"a":1}' }))).toBeNull();
    expect(jsonBodyError(req({ bodyKind: "json", body: "{a:1}" }))).toBeTruthy();
  });
});

describe("copiar como código", () => {
  const r = req({ method: "POST", url: "https://a.dev/it's", bodyKind: "json", body: '{"a":1}' });
  it("gera curl com aspas escapadas", () => {
    expect(toCurl(r)).toBe(
      "curl \\\n  -X POST \\\n  'https://a.dev/it'\\''s' \\\n  -H 'Content-Type: application/json' \\\n  --data-raw '{\"a\":1}'",
    );
    expect(toCurl(req({ url: "https://a.dev" }))).toBe("curl \\\n  'https://a.dev'");
  });
  it("gera fetch", () => {
    expect(toFetch(r)).toContain('"method": "POST"');
    expect(toFetch(r)).toContain('"body": "{\\"a\\":1}"');
  });
});

describe("resposta", () => {
  it("formata tamanho, cor do status e JSON", () => {
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(2048)).toBe("2.0 KB");
    expect([200, 302, 404, 503].map(statusTone)).toEqual(["ok", "redirect", "client", "server"]);
    expect(prettyBody('{"a":1}', "application/json")).toEqual({
      text: '{\n  "a": 1\n}',
      json: true,
    });
    expect(prettyBody("<html>", "text/html")).toEqual({ text: "<html>", json: false });
  });
  it("mostra quanto falta para o webhook expirar", () => {
    expect(timeLeft(3_600_000 * 2 + 60_000 * 5, 0)).toBe("2 h 5 min");
    expect(timeLeft(60_000 * 7, 0)).toBe("7 min");
    expect(timeLeft(0, 10)).toBe("0 min");
  });
});
