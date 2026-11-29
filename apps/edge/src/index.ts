/**
 * Worker do site: serve os arquivos do Astro e, em /api/hooks e /h/{id}, o testador de webhook.
 *
 * POST   /api/hooks               cria uma caixa (vale 24 h) e devolve o endereço
 * ANY    /h/{id}[/qualquer/rota]  recebe e guarda a requisição
 * GET    /api/hooks/{id}/events   lista o que chegou (?after=seq para só as novas)
 * GET    /api/hooks/{id}/live     WebSocket: avisa na hora quando chega algo
 * DELETE /api/hooks/{id}          apaga tudo da caixa
 *
 * Cada caixa é um Durable Object (SQLite) que se apaga sozinho depois de 24 horas.
 */
import { DurableObject } from "cloudflare:workers";
import {
  CREATE_PER_MINUTE,
  captureEvent,
  type HookEvent,
  MAX_EVENTS,
  newHookId,
  rateLimit,
  readCapped,
  route,
  TTL_MS,
} from "./hooks";

interface Env {
  ASSETS: Fetcher;
  HOOKS: DurableObjectNamespace<HookBin>;
}

/** Corpos acima disso nem são lidos. */
const MAX_REQUEST = 1_000_000;

const cors: Record<string, string> = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS",
  "access-control-allow-headers": "*",
  "access-control-expose-headers": "*",
  "access-control-max-age": "86400",
};

const json = (data: unknown, status = 200): Response =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...cors,
    },
  });

const gone = () => json({ erro: "Este endereço não existe ou já expirou (vale 24 horas)." }, 404);

export class HookBin extends DurableObject<Env> {
  private recent: number[] = [];
  private creations: number[] = [];

  /** Só na instância "limitador": quantas caixas novas cabem neste minuto (aproximado, em memória). */
  async allowCreate(now: number): Promise<boolean> {
    const kept = this.creations.filter((t) => now - t < 60_000);
    if (kept.length >= CREATE_PER_MINUTE) {
      this.creations = kept;
      return false;
    }
    this.creations = [...kept, now];
    return true;
  }

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.storage.sql.exec(
      "CREATE TABLE IF NOT EXISTS events (seq INTEGER PRIMARY KEY, data TEXT NOT NULL)",
    );
  }

  async create(now: number): Promise<number> {
    const expires = now + TTL_MS;
    await this.ctx.storage.put("expires", expires);
    await this.ctx.storage.setAlarm(expires);
    return expires;
  }

  /** Quando a caixa expira (ou undefined se não existe ou já expirou). */
  async expires(): Promise<number | undefined> {
    const e = await this.ctx.storage.get<number>("expires");
    return e && e > Date.now() ? e : undefined;
  }

  async receive(input: {
    method: string;
    url: string;
    headers: [string, string][];
    body: Uint8Array;
  }): Promise<{ status: number; seq?: number }> {
    if (!(await this.expires())) return { status: 404 };
    const now = Date.now();
    const rl = rateLimit(this.recent, now);
    this.recent = rl.recent;
    if (!rl.ok) return { status: 429 };

    const seq = ((await this.ctx.storage.get<number>("seq")) ?? 0) + 1;
    await this.ctx.storage.put("seq", seq);
    const event = captureEvent({ ...input, url: new URL(input.url), seq, at: now });
    const sql = this.ctx.storage.sql;
    sql.exec("INSERT INTO events (seq, data) VALUES (?, ?)", seq, JSON.stringify(event));
    sql.exec("DELETE FROM events WHERE seq <= ?", seq - MAX_EVENTS);

    const msg = JSON.stringify({ type: "event", event });
    for (const ws of this.ctx.getWebSockets()) {
      try {
        ws.send(msg);
      } catch {
        // conexão já fechada
      }
    }
    return { status: 200, seq };
  }

  async list(after: number): Promise<{ expires: number; events: HookEvent[] } | undefined> {
    const expires = await this.expires();
    if (!expires) return undefined;
    const rows = this.ctx.storage.sql
      .exec<{ data: string }>("SELECT data FROM events WHERE seq > ? ORDER BY seq DESC", after)
      .toArray();
    return { expires, events: rows.map((r) => JSON.parse(r.data) as HookEvent) };
  }

  async clear(): Promise<boolean> {
    if (!(await this.expires())) return false;
    this.ctx.storage.sql.exec("DELETE FROM events");
    for (const ws of this.ctx.getWebSockets()) ws.send(JSON.stringify({ type: "cleared" }));
    return true;
  }

  /** Só o WebSocket passa por aqui (com hibernação: conexão parada não gasta nada). */
  override async fetch(request: Request): Promise<Response> {
    if (request.headers.get("upgrade") !== "websocket")
      return json({ erro: "Use WebSocket." }, 426);
    if (!(await this.expires())) return gone();
    const pair = new WebSocketPair();
    this.ctx.acceptWebSocket(pair[1]);
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  override webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): void {
    if (message === "ping") ws.send("pong");
  }

  override webSocketClose(ws: WebSocket, code: number): void {
    ws.close(code, "fim");
  }

  /** 24 horas depois de criada: fecha as conexões e apaga tudo. */
  override async alarm(): Promise<void> {
    for (const ws of this.ctx.getWebSockets()) ws.close(1000, "expirou");
    await this.ctx.storage.deleteAll();
  }
}

const bin = (env: Env, id: string) => env.HOOKS.get(env.HOOKS.idFromName(id));

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    const r = route(request.method, url.pathname);
    if (r.kind === "assets") return env.ASSETS.fetch(request);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    switch (r.kind) {
      case "not-found":
        return gone();
      case "create": {
        const limiter = env.HOOKS.get(env.HOOKS.idFromName("limitador-de-criacao"));
        if (!(await limiter.allowCreate(Date.now())))
          return json({ erro: "Muitos endereços criados agora. Tente em um minuto." }, 429);
        const id = newHookId((b) => crypto.getRandomValues(b));
        const expires = await bin(env, id).create(Date.now());
        return json({ id, url: `${url.origin}/h/${id}`, expires }, 201);
      }
      case "receive": {
        const length = Number(request.headers.get("content-length") ?? 0);
        if (length > MAX_REQUEST) return json({ erro: "Corpo grande demais (máx. 1 MB)." }, 413);
        const body = await readCapped(request.body, MAX_REQUEST);
        if (!body) return json({ erro: "Corpo grande demais (máx. 1 MB)." }, 413);
        const res = await bin(env, r.id).receive({
          method: request.method,
          url: request.url,
          headers: [...request.headers],
          body,
        });
        if (res.status === 404) return gone();
        if (res.status === 429) return json({ erro: "Muitas requisições. Espere um minuto." }, 429);
        if (request.method === "HEAD") return new Response(null, { status: 200, headers: cors });
        return json({
          ok: true,
          recebido: res.seq,
          mensagem: "Recebido. Veja no testador de webhook.",
        });
      }
      case "events": {
        const after = Number(url.searchParams.get("after") ?? 0) || 0;
        const data = await bin(env, r.id).list(after);
        return data ? json(data) : gone();
      }
      case "live":
        return bin(env, r.id).fetch(request);
      case "clear":
        return (await bin(env, r.id).clear()) ? json({ ok: true }) : gone();
    }
  },
} satisfies ExportedHandler<Env>;
