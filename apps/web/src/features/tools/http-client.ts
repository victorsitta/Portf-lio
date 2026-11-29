/**
 * Cliente HTTP (estilo Postman) e testador de webhook: regras puras, testadas com Vitest.
 * A requisição sai direto do navegador de quem usa; nada passa por servidor nosso.
 */

export const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"] as const;
export type Method = (typeof METHODS)[number];
export type Pair = { key: string; value: string; on: boolean };
export type BodyKind = "none" | "json" | "text" | "form";
export type Auth =
  | { kind: "none" }
  | { kind: "bearer"; token: string }
  | { kind: "basic"; user: string; pass: string };

export type HttpRequest = {
  method: Method;
  url: string;
  params: Pair[];
  headers: Pair[];
  bodyKind: BodyKind;
  body: string;
  auth: Auth;
};

const active = (pairs: Pair[]) => pairs.filter((p) => p.on && p.key.trim());

/** Junta a URL com os parâmetros marcados (mantém os que já estão na URL). */
export const buildUrl = (url: string, params: Pair[]): string => {
  const extra = active(params);
  if (!extra.length) return url.trim();
  const [base, hash] = url.trim().split("#", 2) as [string, string | undefined];
  const qs = extra
    .map((p) => `${encodeURIComponent(p.key.trim())}=${encodeURIComponent(p.value)}`)
    .join("&");
  return `${base}${base.includes("?") ? "&" : "?"}${qs}${hash ? `#${hash}` : ""}`;
};

/** Lê os parâmetros que já estão na URL (para preencher a tabela). */
export const paramsFromUrl = (url: string): Pair[] => {
  const i = url.indexOf("?");
  if (i < 0) return [];
  return [...new URLSearchParams(url.slice(i + 1).split("#")[0]).entries()].map(([key, value]) => ({
    key,
    value,
    on: true,
  }));
};

const b64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));

/** Cabeçalhos finais, incluindo autenticação e Content-Type do corpo. */
export const finalHeaders = (req: HttpRequest): [string, string][] => {
  const out: [string, string][] = active(req.headers).map((h) => [h.key.trim(), h.value]);
  const has = (name: string) => out.some(([k]) => k.toLowerCase() === name);
  if (req.auth.kind === "bearer" && req.auth.token && !has("authorization"))
    out.push(["Authorization", `Bearer ${req.auth.token}`]);
  if (req.auth.kind === "basic" && !has("authorization"))
    out.push(["Authorization", `Basic ${b64(`${req.auth.user}:${req.auth.pass}`)}`]);
  if (hasBody(req) && !has("content-type")) {
    const type = {
      json: "application/json",
      text: "text/plain; charset=utf-8",
      form: "application/x-www-form-urlencoded",
      none: "",
    }[req.bodyKind];
    if (type) out.push(["Content-Type", type]);
  }
  return out;
};

export const hasBody = (req: HttpRequest) =>
  req.bodyKind !== "none" && req.method !== "GET" && req.method !== "HEAD";

/** Corpo pronto para enviar. Formulário: linhas "chave=valor" viram x-www-form-urlencoded. */
export const finalBody = (req: HttpRequest): string | undefined => {
  if (!hasBody(req)) return undefined;
  if (req.bodyKind !== "form") return req.body;
  return req.body
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const i = l.indexOf("=");
      const [k, v] = i < 0 ? [l, ""] : [l.slice(0, i), l.slice(i + 1)];
      return `${encodeURIComponent(k.trim())}=${encodeURIComponent(v.trim())}`;
    })
    .join("&");
};

/** Erro de JSON no corpo, com a mensagem do navegador (ou null se está ok). */
export const jsonBodyError = (req: HttpRequest): string | null => {
  if (req.bodyKind !== "json" || !req.body.trim()) return null;
  try {
    JSON.parse(req.body);
    return null;
  } catch (e) {
    return (e as Error).message;
  }
};

const shQuote = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

export const toCurl = (req: HttpRequest): string => {
  const parts = ["curl"];
  if (req.method !== "GET") parts.push(req.method === "HEAD" ? "-I" : `-X ${req.method}`);
  parts.push(shQuote(buildUrl(req.url, req.params)));
  for (const [k, v] of finalHeaders(req)) parts.push(`-H ${shQuote(`${k}: ${v}`)}`);
  const body = finalBody(req);
  if (body !== undefined && body !== "") parts.push(`--data-raw ${shQuote(body)}`);
  return parts.join(" \\\n  ");
};

export const toFetch = (req: HttpRequest): string => {
  const init: Record<string, unknown> = { method: req.method };
  const headers = finalHeaders(req);
  if (headers.length) init.headers = Object.fromEntries(headers);
  const body = finalBody(req);
  if (body !== undefined && body !== "") init.body = body;
  return `const res = await fetch(${JSON.stringify(buildUrl(req.url, req.params))}, ${JSON.stringify(init, null, 2)});\nconst data = await res.text();`;
};

/** Valida a URL antes de enviar: só http(s), com mensagem clara. */
export const checkUrl = (url: string): string | null => {
  try {
    const u = new URL(url.trim());
    return u.protocol === "http:" || u.protocol === "https:"
      ? null
      : "Use um endereço http:// ou https://.";
  } catch {
    return "Endereço inválido. Exemplo: https://viacep.com.br/ws/01001000/json/";
  }
};

export const formatBytes = (n: number): string =>
  n < 1024
    ? `${n} B`
    : n < 1024 * 1024
      ? `${(n / 1024).toFixed(1)} KB`
      : `${(n / 1024 / 1024).toFixed(1)} MB`;

/** Cor da resposta: 2xx ok, 3xx desvio, 4xx erro do pedido, 5xx erro do servidor. */
export const statusTone = (status: number): "ok" | "redirect" | "client" | "server" =>
  status < 300 ? "ok" : status < 400 ? "redirect" : status < 500 ? "client" : "server";

export const statusText: Record<number, string> = {
  200: "OK",
  201: "Criado",
  202: "Aceito",
  204: "Sem conteúdo",
  301: "Mudou de endereço",
  302: "Redirecionado",
  304: "Não modificado",
  400: "Pedido inválido",
  401: "Sem autenticação",
  403: "Proibido",
  404: "Não encontrado",
  405: "Método não permitido",
  409: "Conflito",
  413: "Grande demais",
  422: "Dados inválidos",
  429: "Muitas requisições",
  500: "Erro no servidor",
  502: "Gateway ruim",
  503: "Indisponível",
  504: "Tempo esgotado",
};

/** Formata o corpo da resposta: JSON bonito quando dá. */
export const prettyBody = (
  text: string,
  contentType: string | null,
): { text: string; json: boolean } => {
  const looksJson = (contentType ?? "").includes("json") || /^\s*[[{]/.test(text);
  if (!looksJson) return { text, json: false };
  try {
    return { text: JSON.stringify(JSON.parse(text), null, 2), json: true };
  } catch {
    return { text, json: false };
  }
};

/** Exemplos prontos de APIs públicas que aceitam chamada do navegador (CORS liberado). */
export const EXAMPLES: { label: string; req: Partial<HttpRequest> }[] = [
  { label: "CEP (ViaCEP)", req: { method: "GET", url: "https://viacep.com.br/ws/01001000/json/" } },
  {
    label: "Feriados (BrasilAPI)",
    req: { method: "GET", url: "https://brasilapi.com.br/api/feriados/v1/2026" },
  },
  {
    label: "Perfil no GitHub",
    req: { method: "GET", url: "https://api.github.com/users/victorsitta" },
  },
  {
    label: "POST com JSON",
    req: {
      method: "POST",
      url: "https://jsonplaceholder.typicode.com/posts",
      bodyKind: "json",
      body: '{\n  "title": "Pedido #42",\n  "body": "2 vasos de cimento",\n  "userId": 1\n}',
    },
  },
];

export const emptyRequest = (): HttpRequest => ({
  method: "GET",
  url: "",
  params: [],
  headers: [],
  bodyKind: "none",
  body: "",
  auth: { kind: "none" },
});

/** Quanto falta para a caixa do webhook expirar, em texto curto. */
export const timeLeft = (expires: number, now: number): string => {
  const ms = Math.max(0, expires - now);
  const h = Math.floor(ms / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  return h > 0 ? `${h} h ${m} min` : `${m} min`;
};
