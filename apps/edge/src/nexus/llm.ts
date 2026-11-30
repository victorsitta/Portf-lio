/**
 * Conexão com o modelo de linguagem, independente de fornecedor.
 * Fala o formato "chat completions" da OpenAI, que outros provedores também aceitam
 * (basta trocar o endereço base e os nomes dos modelos na configuração).
 * A chave fica só no servidor; nunca vai para o navegador.
 */

export interface ToolCall {
  id: string;
  name: string;
  /** Argumentos já lidos do JSON (objeto vazio se vierem quebrados). */
  args: Record<string, unknown>;
}

export type ChatMessage =
  | { role: "system" | "user"; content: string }
  | { role: "assistant"; content: string | null; tool_calls?: WireToolCall[] }
  | { role: "tool"; tool_call_id: string; content: string };

/** Como a chamada de ferramenta viaja no formato OpenAI. */
export interface WireToolCall {
  id: string;
  type: "function";
  function: { name: string; arguments: string };
}

/** Ferramenta oferecida ao modelo (JSON Schema dos argumentos). */
export interface ToolSpec {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
}

export interface ToolTurn {
  /** Texto do modelo (quando ele responde sem chamar ferramenta). */
  content: string;
  calls: ToolCall[];
  /** A mensagem do modelo, para devolver na próxima rodada junto com os resultados. */
  message: ChatMessage;
}

export interface LLM {
  /** Uma rodada com ferramentas: o modelo raciocina e pede as consultas que precisa. */
  tools(
    model: string,
    messages: ChatMessage[],
    tools: ToolSpec[],
    maxTokens: number,
  ): Promise<ToolTurn>;
  /** Resposta em JSON (para o roteador decidir o caminho). */
  json(model: string, messages: ChatMessage[], maxTokens: number): Promise<unknown>;
  /** Resposta em texto, chegando aos pedaços. Devolve o texto completo no fim. */
  stream(
    model: string,
    messages: ChatMessage[],
    maxTokens: number,
    onDelta: (text: string) => void,
  ): Promise<string>;
}

export interface OpenAICompatibleOptions {
  baseUrl: string;
  apiKey: string;
  /** Nome do campo de limite de tokens: "max_completion_tokens" (OpenAI atual) ou "max_tokens". */
  maxTokensParam?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

export class LLMError extends Error {
  constructor(
    message: string,
    readonly status = 0,
  ) {
    super(message);
  }
}

/** Primeiro objeto JSON dentro de um texto (alguns modelos cercam com ``` ou comentários). */
export function extractJson(text: string): unknown {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) throw new LLMError("resposta sem JSON");
  return JSON.parse(text.slice(start, end + 1));
}

/** Lê um corpo SSE (data: ...) e chama `onData` com cada carga. */
export async function readSse(
  body: ReadableStream<Uint8Array>,
  onData: (data: string) => void,
): Promise<void> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buf = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    let nl = buf.indexOf("\n");
    while (nl >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (line.startsWith("data:")) onData(line.slice(5).trim());
      nl = buf.indexOf("\n");
    }
  }
  const last = buf.trim();
  if (last.startsWith("data:")) onData(last.slice(5).trim());
}

export function openAICompatible(opts: OpenAICompatibleOptions): LLM {
  const doFetch = opts.fetchImpl ?? fetch;
  const url = `${opts.baseUrl.replace(/\/$/, "")}/chat/completions`;
  const limitField = opts.maxTokensParam || "max_completion_tokens";

  const call = async (body: Record<string, unknown>): Promise<Response> => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 25_000);
    try {
      const res = await doFetch(url, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${opts.apiKey}` },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
      if (!res.ok) {
        // Não repassa o corpo do erro (pode ter detalhes da conta).
        throw new LLMError(`provedor respondeu ${res.status}`, res.status);
      }
      return res;
    } catch (e) {
      if (e instanceof LLMError) throw e;
      throw new LLMError(ctrl.signal.aborted ? "tempo esgotado" : "falha de rede");
    } finally {
      clearTimeout(timer);
    }
  };

  return {
    async tools(model, messages, tools, maxTokens) {
      const res = await call({
        model,
        messages,
        [limitField]: maxTokens,
        tools: tools.map((t) => ({ type: "function", function: t })),
        tool_choice: "auto",
      });
      const data = (await res.json()) as {
        choices?: { message?: { content?: string | null; tool_calls?: WireToolCall[] } }[];
      };
      const msg = data.choices?.[0]?.message ?? {};
      const wire = (msg.tool_calls ?? []).filter((c) => c?.function?.name);
      const calls: ToolCall[] = wire.map((c) => {
        let args: Record<string, unknown> = {};
        try {
          const parsed = JSON.parse(c.function.arguments || "{}");
          if (parsed && typeof parsed === "object") args = parsed as Record<string, unknown>;
        } catch {
          args = {};
        }
        return { id: c.id, name: c.function.name, args };
      });
      return {
        content: msg.content ?? "",
        calls,
        message: {
          role: "assistant",
          content: msg.content ?? null,
          ...(wire.length ? { tool_calls: wire } : {}),
        },
      };
    },

    async json(model, messages, maxTokens) {
      const res = await call({
        model,
        messages,
        [limitField]: maxTokens,
        response_format: { type: "json_object" },
      });
      const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const text = data.choices?.[0]?.message?.content ?? "";
      return extractJson(text);
    },

    async stream(model, messages, maxTokens, onDelta) {
      const res = await call({ model, messages, [limitField]: maxTokens, stream: true });
      if (!res.body) throw new LLMError("resposta sem corpo");
      let full = "";
      await readSse(res.body, (data) => {
        if (data === "[DONE]") return;
        try {
          const chunk = JSON.parse(data) as { choices?: { delta?: { content?: string } }[] };
          const piece = chunk.choices?.[0]?.delta?.content;
          if (piece) {
            full += piece;
            onDelta(piece);
          }
        } catch {
          // linha que não é JSON (comentário de keep-alive): ignora
        }
      });
      return full;
    },
  };
}
