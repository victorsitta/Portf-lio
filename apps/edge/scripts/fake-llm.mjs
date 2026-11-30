// Modelo falso no formato da API da OpenAI, só para testar o Nexus localmente sem chave e sem custo.
// Uso: node apps/edge/scripts/fake-llm.mjs   (escuta em http://127.0.0.1:8799/v1)
// Roteador: decide pelo texto da última mensagem. Resposta: devolve o começo dos trechos recebidos.
import { createServer } from "node:http";

const PORT = 8799;
const KEY = "teste-local";

const server = createServer(async (req, res) => {
  if (req.method !== "POST" || !req.url?.endsWith("/chat/completions")) {
    res.writeHead(404).end();
    return;
  }
  if (req.headers.authorization !== `Bearer ${KEY}`) {
    res.writeHead(401).end('{"error":"chave errada"}');
    return;
  }
  let raw = "";
  for await (const chunk of req) raw += chunk;
  const body = JSON.parse(raw);
  const last = body.messages.at(-1)?.content ?? "";

  if (body.tools) {
    const usedTool = body.messages.some((m) => m.role === "tool");
    const q = (last.split("Mensagem: ")[1] ?? last).trim();
    const message = usedTool
      ? { role: "assistant", content: "PRONTO" }
      : {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: "call_1",
              type: "function",
              function: { name: "buscar_portfolio", arguments: JSON.stringify({ consulta: q }) },
            },
          ],
        };
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ choices: [{ message }] }));
    return;
  }

  if (body.response_format) {
    const q = last.toLowerCase();
    const route = /leva|abre|mostra/.test(q)
      ? { intencao: "navegar", busca: q, destino: "/projetos", publico: null }
      : /bolo|futebol|piada/.test(q)
        ? { intencao: "fora", busca: q, destino: null, publico: null }
        : {
            intencao: "portfolio",
            busca: last.replace(/^[\s\S]*Última mensagem: /, ""),
            destino: null,
            publico: null,
          };
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ choices: [{ message: { content: JSON.stringify(route) } }] }));
    return;
  }

  const system = body.messages[0]?.content ?? "";
  const ctx =
    system.split("Trechos do portfólio:")[1]?.trim().replace(/\s+/g, " ").slice(0, 220) ?? "";
  const text = `[modelo falso] Com base no portfólio: ${ctx}`;
  res.writeHead(200, { "content-type": "text/event-stream" });
  for (const piece of text.match(/.{1,12}/g) ?? []) {
    res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: piece } }] })}\n\n`);
    await new Promise((r) => setTimeout(r, 25));
  }
  res.end("data: [DONE]\n\n");
});

server.listen(PORT, "127.0.0.1", () => console.log(`modelo falso em http://127.0.0.1:${PORT}/v1`));
