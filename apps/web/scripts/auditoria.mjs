// Auditoria do site, NESTA máquina (nada sai daqui e nada é instalado).
// Mede, em cada página escolhida: acessibilidade (axe-core, WCAG 2.2 AA), Core Web Vitals que dá
// para medir em laboratório (LCP e CLS), peso transferido, erros de console e links quebrados.
//
// Uso (na pasta beyond-code):
//   pnpm --filter @beyond/web build && pnpm --filter @beyond/web auditoria
//
// Não é Lighthouse: não existe "nota". São as medidas reais desta máquina, com o Edge sem janela,
// que é o que dá para afirmar sem inventar pontuação. O relatório vai para docs/auditoria/.
import { spawn } from "node:child_process";
import { setMaxListeners } from "node:events";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const web = fileURLToPath(new URL("..", import.meta.url));
const raiz = join(web, "..", "..");
const dist = join(web, "dist");
// pnpm guarda o pacote no node_modules do próprio app; aceita os dois nomes do arquivo.
const axeFonte = [
  join(web, "node_modules", "axe-core", "axe.min.js"),
  join(web, "node_modules", "axe-core", "axe.js"),
  join(raiz, "node_modules", "axe-core", "axe.min.js"),
  join(raiz, "node_modules", "axe-core", "axe.js"),
].find((f) => existsSync(f));

/** As páginas que importam: uma por jornada, mais as que carregam mais coisa. */
const PAGINAS = [
  { url: "/", nome: "Home (Tudo)" },
  { url: "/?para=recrutador", nome: "Home (Recrutador)" },
  { url: "/?para=empresa", nome: "Home (Empresa)" },
  { url: "/?para=dev", nome: "Home (Dev)" },
  { url: "/experience/entende-ai/", nome: "Case · Entende.ai" },
  { url: "/projetos/plataforma-de-lojas/", nome: "Projeto · Plataforma de lojas" },
  { url: "/solucoes/", nome: "Soluções" },
  { url: "/projetos/", nome: "Projetos" },
  { url: "/laboratorio/", nome: "Laboratório" },
  { url: "/ferramentas/", nome: "Ferramentas" },
  { url: "/resumo/", nome: "Currículo" },
];

/**
 * Fluxos críticos: não basta a página abrir, o que ela promete tem de responder.
 * Cada um roda dentro da página e devolve { ok, detalhe }.
 */
const FLUXOS = [
  {
    nome: "Trocar de visão reordena a home",
    url: "/",
    script: `(async () => {
      const antes = [...document.querySelectorAll("main section[id]")]
        .filter((s) => s.offsetParent).map((s) => s.id).join(",");
      document.querySelector('[data-lens-option="d"]').click();
      await new Promise((r) => setTimeout(r, 600));
      const depois = [...document.querySelectorAll("main section[id]")]
        .filter((s) => s.offsetParent)
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)
        .map((s) => s.id);
      return { ok: depois[1] === "kit-dev" && antes !== depois.join(","), detalhe: depois.slice(0, 3).join(" > ") };
    })()`,
  },
  {
    nome: "Validador de JSON aponta o erro",
    url: "/ferramentas/",
    script: `(async () => {
      const campo = document.querySelector('[data-in="json"]');
      const saida = document.querySelector('[data-out="json"]');
      if (!campo || !saida) return { ok: false, detalhe: "campo ou saída não encontrados" };
      campo.value = '{"a": 1,}';
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 400));
      const texto = saida.textContent.trim();
      return { ok: texto.length > 0 && /linha|coluna|erro/i.test(texto), detalhe: texto.slice(0, 80) };
    })()`,
  },
  {
    nome: "Simulador de retries roda e muda o placar",
    url: "/laboratorio/",
    script: `(async () => {
      const placar = () => [...document.querySelectorAll("[data-stat]")].map((e) => e.textContent).join("|");
      const antes = placar();
      const preset = document.querySelectorAll("[data-preset]")[1];
      if (!preset) return { ok: false, detalhe: "sem cenários" };
      preset.click();
      await new Promise((r) => setTimeout(r, 900));
      return { ok: placar() !== antes && placar().length > 0, detalhe: placar().slice(0, 70) };
    })()`,
  },
  {
    nome: "Busca rápida abre e encontra",
    url: "/",
    script: `(async () => {
      document.querySelector("[data-search-open]").click();
      await new Promise((r) => setTimeout(r, 500));
      const campo = document.querySelector("dialog[open] input, [data-search] input");
      if (!campo) return { ok: false, detalhe: "a busca não abriu" };
      campo.value = "currículo";
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 600));
      const achou = document.querySelectorAll("dialog[open] a, [data-search] a").length;
      return { ok: achou > 0, detalhe: achou + " resultado(s)" };
    })()`,
  },
  {
    nome: "Nexus abre o painel",
    url: "/",
    script: `(async () => {
      document.querySelector("[data-chat-open]").click();
      await new Promise((r) => setTimeout(r, 700));
      const painel = document.querySelector(".chat-panel");
      return { ok: !!painel && !painel.hidden, detalhe: painel ? "painel aberto" : "sem painel" };
    })()`,
  },
];

/**
 * Varredura: em cada página, clica em TODO controle (botão, aba, caixa, seletor) e confere se a
 * página reagiu — mudou texto, mudou atributo, apareceu algo. O que não reage vira lista no
 * relatório. É o teste do pedido "tem que funcionar mesmo, não só a tela bonita".
 * Links ficam de fora (levariam para outra página) e o chat e a busca também, porque abrem
 * camadas por cima e bloqueiam o resto da varredura.
 */
const VARRER = [
  { url: "/", nome: "Home (Tudo)" },
  { url: "/?para=dev", nome: "Home (Dev)" },
  { url: "/?para=empresa", nome: "Home (Empresa)" },
  { url: "/?para=recrutador", nome: "Home (Recrutador)" },
  { url: "/ferramentas/", nome: "Ferramentas" },
  { url: "/laboratorio/", nome: "Laboratório" },
  { url: "/whatsapp/", nome: "API do WhatsApp" },
  { url: "/negocios/", nome: "Sistemas por ramo" },
  { url: "/solucoes/", nome: "Soluções" },
  { url: "/projetos/", nome: "Projetos" },
  { url: "/sobre/", nome: "Sobre" },
  { url: "/certificacoes/", nome: "Certificações" },
];

const SCRIPT_VARREDURA = `(async () => {
  const dorme = (ms) => new Promise((r) => setTimeout(r, ms));
  const visivel = (el) => el.getClientRects().length > 0;
  // A impressão digital da página: texto, quantidade de nós, estado dos controles, o que está
  // visível e até onde a página rolou (botão "voltar ao topo" só muda isso).
  const impressao = () =>
    [
      document.body.innerText.length,
      document.querySelectorAll("*").length,
      Math.round(window.scrollY),
      document.querySelectorAll("[hidden]").length,
      [...document.querySelectorAll("[aria-pressed],[aria-selected],[aria-expanded],[data-on],[data-open],[open],[hidden],[data-active]")]
        .map((e) => e.className + e.getAttribute("aria-pressed") + e.getAttribute("aria-selected") + e.getAttribute("aria-expanded") + e.hasAttribute("data-open") + e.hasAttribute("hidden"))
        .join("").length,
      [...document.querySelectorAll("input,textarea,select")].map((e) => e.value).join("|").length,
      [...document.querySelectorAll("*")]
        .filter((e) => e.scrollWidth > e.clientWidth + 4 || e.scrollHeight > e.clientHeight + 4)
        .map((e) => e.scrollLeft + ":" + e.scrollTop)
        .join(","),
    ].join("/");

  const ignorar = (el) =>
    el.closest("[data-chat]") ||
    el.closest("[data-search]") ||
    el.closest("dialog") ||
    el.hasAttribute("data-search-open") ||
    el.hasAttribute("data-menu-open") ||
    el.getAttribute("aria-pressed") === "true" ||
    el.getAttribute("aria-selected") === "true" ||
    (el.tagName === "INPUT" && el.checked) ||
    /copiar|copy|fechar|baixar|topo|↑/i.test(
      (el.textContent || "") + (el.getAttribute("aria-label") || ""),
    );

  // A capa "Como você quer ver o site?" fica por cima: escolhe "ver tudo" e segue.
  const capa = document.querySelector(".lens-cover:not(.hidden)");
  if (capa && capa.getClientRects().length) {
    const verTudo = [...capa.querySelectorAll("button")].pop();
    verTudo?.click();
    await dorme(700);
  }

  const controles = [...document.querySelectorAll("button, [role='button'], [role='tab'], input[type='checkbox'], input[type='radio'], select")]
    .filter((el) => visivel(el) && !el.disabled && !ignorar(el));

  const mudos = [];
  let testados = 0;
  for (const el of controles.slice(0, 160)) {
    if (!visivel(el)) continue;
    const antes = impressao();
    try {
      if (el.tagName === "SELECT") {
        const op = [...el.options].find((o) => !o.selected);
        if (!op) continue;
        el.value = op.value;
        el.dispatchEvent(new Event("change", { bubbles: true }));
      } else {
        el.click();
      }
    } catch (e) {
      mudos.push({ texto: (el.textContent || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 48), motivo: "erro: " + e.message });
      continue;
    }
    testados++;
    await dorme(520);
    if (impressao() === antes) {
      mudos.push({
        texto: (el.textContent || el.getAttribute("aria-label") || el.tagName).trim().replace(/s+/g, " ").slice(0, 48),
        motivo: "nada mudou ao clicar",
      });
    }
    // fecha qualquer camada que o clique tenha aberto
    document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  }

  // Campos de texto: digita e vê se a saída ao lado responde.
  const campos = [
    ...document.querySelectorAll("textarea, input[type='text'], input[type='search']"),
  ].filter((c) => visivel(c) && !ignorar(c) && !c.readOnly && !c.closest("[data-search]"));
  const camposMudos = [];
  for (const campo of campos.slice(0, 40)) {
    const antes = document.body.innerText;
    campo.value = campo.value && campo.value.length > 3 ? campo.value.slice(0, -1) : "teste 123";
    campo.dispatchEvent(new Event("input", { bubbles: true }));
    campo.dispatchEvent(new Event("keyup", { bubbles: true }));
    await dorme(400);
    if (document.body.innerText === antes)
      camposMudos.push((campo.getAttribute("aria-label") || campo.name || campo.dataset.in || campo.placeholder || "campo").slice(0, 40));
  }

  return { controles: controles.length, testados, mudos, campos: campos.length, camposMudos };
})()`;

/**
 * Teclado: aperta Tab de verdade (pelo protocolo do navegador) e acompanha para onde o foco vai.
 * Confere o que o axe não mede: se dá para pular o menu, se todo elemento focado tem contorno
 * visível, se nenhum usa tabindex positivo e se o foco chega ao conteúdo sem ficar preso.
 */
const TECLADO = [
  { url: "/", nome: "Home (Tudo)" },
  { url: "/ferramentas/", nome: "Ferramentas" },
  { url: "/solucoes/", nome: "Soluções" },
  { url: "/experience/entende-ai/", nome: "Case · Entende.ai" },
];

const FOCO_ATUAL = `(() => {
  const el = document.activeElement;
  if (!el || el === document.body) return { fim: true };
  const cs = getComputedStyle(el);
  // O indicador não precisa ser contorno: borda, sombra e fundo também marcam o foco.
  // Comparo com um gêmeo sem foco, do mesmo jeito que o olho compara com os vizinhos.
  const assinatura = (e) => {
    const c = getComputedStyle(e);
    return [c.outlineWidth, c.outlineStyle, c.outlineColor, c.boxShadow, c.borderColor, c.backgroundColor].join("|");
  };
  const gemeo = el.cloneNode(false);
  gemeo.removeAttribute("id");
  gemeo.style.position = "fixed";
  gemeo.style.left = "-9999px";
  el.parentElement?.appendChild(gemeo);
  const mudou = assinatura(gemeo) !== assinatura(el);
  gemeo.remove();
  const contorno =
    mudou ||
    (Number.parseFloat(cs.outlineWidth) > 0 && cs.outlineStyle !== "none") ||
    (cs.boxShadow !== "none" && cs.boxShadow !== "");
  const r = el.getBoundingClientRect();
  return {
    tag: el.tagName.toLowerCase(),
    nome: (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 36),
    tabindex: el.getAttribute("tabindex"),
    contorno,
    noMain: !!el.closest("main"),
    visivel: r.width > 0 && r.height > 0,
  };
})()`;

/** Estados de erro: entrada inválida tem de virar mensagem, não silêncio nem tela quebrada. */
const ERROS = [
  {
    nome: "JSON com vírgula sobrando",
    url: "/ferramentas/",
    script: `(async () => {
      const campo = document.querySelector('[data-in="json"]');
      const saida = document.querySelector('[data-out="json"]');
      campo.value = '{"a": 1,}';
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 400));
      const t = saida.textContent.trim();
      return { ok: /linha|coluna|erro|✗/i.test(t), detalhe: t.slice(0, 60) };
    })()`,
  },
  {
    nome: "Base64 que não é base64",
    url: "/ferramentas/",
    script: `(async () => {
      document.querySelector('[data-tool-tab="base64"]').click();
      await new Promise((r) => setTimeout(r, 300));
      const p = document.querySelector('[data-tool-panel="base64"]');
      // Em "Codificar" qualquer texto é válido; o erro só existe ao decodificar.
      [...p.querySelectorAll("button")].find((b) => /decodificar/i.test(b.textContent || ""))?.click();
      await new Promise((r) => setTimeout(r, 250));
      const campo = p.querySelector("textarea, input");
      campo.value = "não é base64 ãéî";
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 400));
      const t = p.querySelector("[data-out]").textContent.trim();
      return { ok: /✗|não|inválid/i.test(t), detalhe: t.slice(0, 60) };
    })()`,
  },
  {
    nome: "JWT com token truncado",
    url: "/ferramentas/",
    script: `(async () => {
      document.querySelector('[data-tool-tab="jwt"]').click();
      await new Promise((r) => setTimeout(r, 300));
      const p = document.querySelector('[data-tool-panel="jwt"]');
      const campo = p.querySelector("textarea, input");
      campo.value = "eyJhbGciOiJIUzI1NiJ9.quebrado";
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 400));
      const t = p.innerText.trim();
      return { ok: /✗|não|inválid|erro/i.test(t), detalhe: t.replace(/\\s+/g, " ").slice(0, 60) };
    })()`,
  },
  {
    nome: "PIX com código inválido",
    url: "/ferramentas/",
    script: `(async () => {
      document.querySelector('[data-tool-tab="pix"]').click();
      await new Promise((r) => setTimeout(r, 300));
      const p = document.querySelector('[data-tool-panel="pix"]');
      const campo = p.querySelector("textarea, input");
      campo.value = "0002012658";
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 400));
      const t = p.innerText.trim();
      return { ok: /✗|não|inválid|erro|crc/i.test(t), detalhe: t.replace(/\\s+/g, " ").slice(0, 60) };
    })()`,
  },
  {
    nome: "CNPJ com dígito errado",
    url: "/ferramentas/",
    script: `(async () => {
      document.querySelector('[data-tool-tab="cnpj"]').click();
      await new Promise((r) => setTimeout(r, 300));
      const p = document.querySelector('[data-tool-panel="cnpj"]');
      const campo = p.querySelector("textarea, input");
      campo.value = "11222333000100";
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 400));
      const t = p.innerText.trim();
      return { ok: /✗|não|inválid/i.test(t), detalhe: t.replace(/\\s+/g, " ").slice(0, 60) };
    })()`,
  },
];

const navegadores = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
];
const navegador = navegadores.find((b) => existsSync(b));
if (!navegador) throw new Error("Edge ou Chrome não encontrado nesta máquina.");
if (!existsSync(join(dist, "index.html"))) throw new Error("Rode o build antes (dist não existe).");
if (!axeFonte) throw new Error("axe-core não encontrado em node_modules.");
const axe = readFileSync(axeFonte, "utf-8");

const tipos = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".pdf": "application/pdf",
};

/** Servidor local só com os arquivos de dist (igual ao do currículo). */
function servir() {
  const server = createServer((req, res) => {
    const caminho = normalize(
      decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname),
    ).replace(/^([/\\])+/, "");
    let arquivo = join(dist, caminho);
    if (!arquivo.startsWith(dist)) return res.writeHead(403).end();
    if (existsSync(arquivo) && statSync(arquivo).isDirectory())
      arquivo = join(arquivo, "index.html");
    if (!existsSync(arquivo)) return res.writeHead(404).end();
    res.writeHead(200, { "content-type": tipos[extname(arquivo)] ?? "application/octet-stream" });
    res.end(readFileSync(arquivo));
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

/** Uma porta livre para o depurador do navegador. */
function portaLivre() {
  return new Promise((ok) => {
    const s = createServer();
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => ok(port));
    });
  });
}

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** Conversa com o navegador pelo protocolo do DevTools (WebSocket nativo do Node). */
class Browser {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pendentes = new Map();
    ws.addEventListener("message", (e) => {
      const msg = JSON.parse(e.data);
      const p = this.pendentes.get(msg.id);
      if (!p) return;
      this.pendentes.delete(msg.id);
      msg.error ? p.erro(new Error(msg.error.message)) : p.ok(msg.result);
    });
  }
  static async abrir(porta) {
    for (let i = 0; i < 50; i++) {
      try {
        const r = await fetch(`http://127.0.0.1:${porta}/json/version`);
        const { webSocketDebuggerUrl } = await r.json();
        const ws = new WebSocket(webSocketDebuggerUrl);
        await new Promise((ok, erro) => {
          ws.addEventListener("open", ok, { once: true });
          ws.addEventListener("error", erro, { once: true });
        });
        return new Browser(ws);
      } catch {
        await espera(200);
      }
    }
    throw new Error("Não consegui falar com o navegador.");
  }
  enviar(method, params = {}, sessionId) {
    const id = ++this.id;
    return new Promise((ok, erro) => {
      this.pendentes.set(id, { ok, erro });
      this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }
}

/** O que roda dentro da página: espera assentar, mede e devolve tudo de uma vez. */
const MEDIDOR = `(async () => {
  const vitals = { lcp: 0, cls: 0 };
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) vitals.lcp = Math.max(vitals.lcp, e.startTime);
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) if (!e.hadRecentInput) vitals.cls += e.value;
  }).observe({ type: "layout-shift", buffered: true });

  await new Promise((r) => setTimeout(r, 2500));

  const nav = performance.getEntriesByType("navigation")[0] || {};
  const recursos = performance.getEntriesByType("resource");
  const bytes = recursos.reduce((t, r) => t + (r.transferSize || 0), 0) + (nav.transferSize || 0);

  const resultado = await window.axe.run(document, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
  });

  // Âncoras desta página que não existem (link que não leva a lugar nenhum).
  const ancoras = [...document.querySelectorAll('a[href^="#"]')]
    .map((a) => a.getAttribute("href"))
    .filter((h) => h && h.length > 1 && !document.querySelector(h));

  return {
    lcp: Math.round(vitals.lcp),
    cls: Number(vitals.cls.toFixed(3)),
    ttfb: Math.round(nav.responseStart || 0),
    carregado: Math.round(nav.domContentLoadedEventEnd || 0),
    kb: Math.round(bytes / 1024),
    requisicoes: recursos.length,
    violacoes: resultado.violations.map((v) => ({
      id: v.id,
      impacto: v.impact,
      quantos: v.nodes.length,
      descricao: v.help,
      exemplo: v.nodes.slice(0, 3).map((n) => (n.target && n.target[0]) || "").join(" | "),
    })),
    ancorasQuebradas: [...new Set(ancoras)],
  };
})()`;

const server = await servir();
const base = `http://127.0.0.1:${server.address().port}`;
const porta = await portaLivre();
const perfil = join(web, ".auditoria-perfil");
const filho = spawn(
  navegador,
  [
    "--headless=new",
    "--disable-gpu",
    `--remote-debugging-port=${porta}`,
    `--user-data-dir=${perfil}`,
    "--no-first-run",
    "--window-size=1440,900",
    "about:blank",
  ],
  { stdio: "ignore" },
);

const browser = await Browser.abrir(porta);
setMaxListeners(0, browser.ws);
const linhas = [];
const fluxos = [];
const varreduras = [];
const teclados = [];
const erros = [];
let falhou = false;

try {
  for (const pagina of PAGINAS) {
    const { targetId } = await browser.enviar("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await browser.enviar("Target.attachToTarget", {
      targetId,
      flatten: true,
    });
    const erros = [];
    browser.ws.addEventListener("message", (e) => {
      const m = JSON.parse(e.data);
      if (m.sessionId !== sessionId) return;
      if (m.method === "Log.entryAdded" && m.params.entry.level === "error")
        erros.push(m.params.entry.text);
      if (m.method === "Runtime.exceptionThrown")
        erros.push(m.params.exceptionDetails.text ?? "exceção");
    });
    await browser.enviar("Runtime.enable", {}, sessionId);
    await browser.enviar("Log.enable", {}, sessionId);
    await browser.enviar("Page.enable", {}, sessionId);
    // Movimento reduzido: a página fica parada, e o que o axe mede é a cor de verdade.
    await browser.enviar(
      "Emulation.setEmulatedMedia",
      { features: [{ name: "prefers-reduced-motion", value: "reduce" }] },
      sessionId,
    );
    await browser.enviar("Page.navigate", { url: base + pagina.url }, sessionId);
    await espera(1200);
    await browser.enviar("Runtime.evaluate", { expression: axe }, sessionId);
    const { result, exceptionDetails } = await browser.enviar(
      "Runtime.evaluate",
      { expression: MEDIDOR, awaitPromise: true, returnByValue: true },
      sessionId,
    );
    if (exceptionDetails) throw new Error(`${pagina.nome}: ${exceptionDetails.text}`);
    const m = result.value;
    m.erros = erros;
    m.nome = pagina.nome;
    m.url = pagina.url;
    linhas.push(m);

    const serias = m.violacoes.filter((v) => v.impacto === "critical" || v.impacto === "serious");
    if (serias.length || m.erros.length || m.ancorasQuebradas.length) falhou = true;
    console.log(
      `${serias.length || m.erros.length || m.ancorasQuebradas.length ? "✗" : "✓"} ${pagina.nome.padEnd(32)} LCP ${String(m.lcp).padStart(5)}ms  CLS ${String(m.cls).padStart(5)}  ${String(m.kb).padStart(5)} KB  axe ${m.violacoes.length}  erros ${m.erros.length}`,
    );
    await browser.enviar("Target.closeTarget", { targetId });
  }
  console.log("");
  for (const alvo of VARRER) {
    const { targetId } = await browser.enviar("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await browser.enviar("Target.attachToTarget", {
      targetId,
      flatten: true,
    });
    const erros = [];
    browser.ws.addEventListener("message", (e) => {
      const m = JSON.parse(e.data);
      if (m.sessionId !== sessionId) return;
      if (
        m.method === "Log.entryAdded" &&
        m.params.entry.level === "error" &&
        !/\/(api|h)\//.test(m.params.entry.url ?? "")
      )
        erros.push(m.params.entry.text);
      if (m.method === "Runtime.exceptionThrown")
        erros.push(m.params.exceptionDetails.text ?? "exceção");
    });
    await browser.enviar("Runtime.enable", {}, sessionId);
    await browser.enviar("Log.enable", {}, sessionId);
    await browser.enviar("Page.enable", {}, sessionId);
    await browser.enviar("Network.enable", {}, sessionId);
    browser.ws.addEventListener("message", (e) => {
      const m = JSON.parse(e.data);
      if (m.sessionId !== sessionId) return;
      if (m.method === "Network.responseReceived" && m.params.response.status >= 400) {
        const caminho = m.params.response.url.replace(base, "");
        // /api/* e /h/* são do Worker (apps/edge); este servidor só entrega arquivos.
        if (!/^\/(api|h)\//.test(caminho)) erros.push(`${m.params.response.status} em ${caminho}`);
      }
    });
    await browser.enviar("Page.navigate", { url: base + alvo.url }, sessionId);
    await espera(2200);
    const { result, exceptionDetails } = await browser.enviar(
      "Runtime.evaluate",
      { expression: SCRIPT_VARREDURA, awaitPromise: true, returnByValue: true },
      sessionId,
    );
    const r = exceptionDetails ? null : result.value;
    if (!r) {
      varreduras.push({ nome: alvo.nome, erro: exceptionDetails?.text ?? "falhou" });
      falhou = true;
      console.log(`✗ ${alvo.nome.padEnd(26)} varredura falhou`);
    } else {
      r.nome = alvo.nome;
      r.erros = erros;
      varreduras.push(r);
      const problemas = r.mudos.length + r.camposMudos.length + erros.length;
      if (problemas) falhou = true;
      console.log(
        `${problemas ? "✗" : "✓"} ${alvo.nome.padEnd(26)} ${String(r.testados).padStart(3)} controles · ${String(r.campos).padStart(2)} campos · mudos ${r.mudos.length} · campos sem resposta ${r.camposMudos.length} · erros ${erros.length}`,
      );
    }
    await browser.enviar("Target.closeTarget", { targetId });
  }

  console.log("");
  for (const fluxo of FLUXOS) {
    const { targetId } = await browser.enviar("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await browser.enviar("Target.attachToTarget", {
      targetId,
      flatten: true,
    });
    await browser.enviar("Runtime.enable", {}, sessionId);
    await browser.enviar("Page.enable", {}, sessionId);
    await browser.enviar("Page.navigate", { url: base + fluxo.url }, sessionId);
    await espera(2000);
    const { result, exceptionDetails } = await browser.enviar(
      "Runtime.evaluate",
      { expression: fluxo.script, awaitPromise: true, returnByValue: true },
      sessionId,
    );
    const r = exceptionDetails
      ? { ok: false, detalhe: exceptionDetails.text }
      : (result.value ?? { ok: false, detalhe: "sem resposta" });
    fluxos.push({ nome: fluxo.nome, ...r });
    if (!r.ok) falhou = true;
    console.log(`${r.ok ? "✓" : "✗"} ${fluxo.nome.padEnd(42)} ${r.detalhe}`);
    await browser.enviar("Target.closeTarget", { targetId });
  }
  console.log("");
  for (const alvo of TECLADO) {
    const { targetId } = await browser.enviar("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await browser.enviar("Target.attachToTarget", {
      targetId,
      flatten: true,
    });
    await browser.enviar("Runtime.enable", {}, sessionId);
    await browser.enviar("Page.enable", {}, sessionId);
    await browser.enviar("Page.navigate", { url: base + alvo.url }, sessionId);
    await espera(2200);
    // Sem fechar a capa "Como você quer ver o site?", o Tab mede só a capa.
    await browser.enviar(
      "Runtime.evaluate",
      {
        expression: `(async () => {
          const capa = document.querySelector(".lens-cover:not(.hidden)");
          if (capa && capa.getClientRects().length) {
            [...capa.querySelectorAll("button")].pop()?.click();
            await new Promise((r) => setTimeout(r, 700));
          }
          document.body.focus();
        })()`,
        awaitPromise: true,
      },
      sessionId,
    );
    const passos = [];
    for (let i = 0; i < 70; i++) {
      await browser.enviar(
        "Input.dispatchKeyEvent",
        { type: "rawKeyDown", windowsVirtualKeyCode: 9, key: "Tab", code: "Tab" },
        sessionId,
      );
      await browser.enviar(
        "Input.dispatchKeyEvent",
        { type: "keyUp", windowsVirtualKeyCode: 9, key: "Tab", code: "Tab" },
        sessionId,
      );
      const { result } = await browser.enviar(
        "Runtime.evaluate",
        { expression: FOCO_ATUAL, returnByValue: true },
        sessionId,
      );
      const f = result.value ?? {};
      if (f.fim) break;
      passos.push(f);
    }
    const semContorno = passos.filter((p) => p.visivel && !p.contorno);
    const positivos = passos.filter((p) => Number(p.tabindex) > 0);
    const chegouAoConteudo = passos.some((p) => p.noMain);
    const primeiro = passos[0]?.nome ?? "(nada)";
    const problemas = semContorno.length + positivos.length + (chegouAoConteudo ? 0 : 1);
    if (problemas) falhou = true;
    teclados.push({
      nome: alvo.nome,
      paradas: passos.length,
      primeiro,
      semContorno: semContorno.map((p) => `${p.tag} "${p.nome}"`),
      positivos: positivos.map((p) => `${p.tag} "${p.nome}" (tabindex ${p.tabindex})`),
      chegouAoConteudo,
    });
    console.log(
      `${problemas ? "✗" : "✓"} ${alvo.nome.padEnd(22)} ${String(passos.length).padStart(3)} paradas · 1ª "${primeiro.slice(0, 22)}" · sem contorno ${semContorno.length} · tabindex+ ${positivos.length} · chega ao conteúdo ${chegouAoConteudo ? "sim" : "NÃO"}`,
    );
    await browser.enviar("Target.closeTarget", { targetId });
  }

  console.log("");
  for (const caso of ERROS) {
    const { targetId } = await browser.enviar("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await browser.enviar("Target.attachToTarget", {
      targetId,
      flatten: true,
    });
    await browser.enviar("Runtime.enable", {}, sessionId);
    await browser.enviar("Page.enable", {}, sessionId);
    await browser.enviar("Page.navigate", { url: base + caso.url }, sessionId);
    await espera(2200);
    const { result, exceptionDetails } = await browser.enviar(
      "Runtime.evaluate",
      { expression: caso.script, awaitPromise: true, returnByValue: true },
      sessionId,
    );
    const r = exceptionDetails
      ? { ok: false, detalhe: exceptionDetails.text }
      : (result.value ?? { ok: false, detalhe: "sem resposta" });
    erros.push({ nome: caso.nome, ...r });
    if (!r.ok) falhou = true;
    console.log(`${r.ok ? "✓" : "✗"} ${caso.nome.padEnd(30)} ${r.detalhe}`);
    await browser.enviar("Target.closeTarget", { targetId });
  }
} finally {
  filho.kill();
  server.close();
}

// Relatório, para comparar antes e depois.
const hoje = new Date().toISOString().slice(0, 10);
const pasta = join(raiz, "docs", "auditoria");
mkdirSync(pasta, { recursive: true });
const md = [
  `# Auditoria de ${hoje}`,
  "",
  "Medido nesta máquina, com o Edge sem janela, sobre o build de produção (`dist`).",
  "Não são notas do Lighthouse: são as medidas desta máquina, em laboratório.",
  "Medido com `prefers-reduced-motion: reduce`, senão o axe lê a cor de elementos no meio da animação.",
  "LCP e CLS de laboratório não substituem dados de usuários reais. INP não entra aqui:",
  "depende de interação de gente de verdade.",
  "",
  "| Página | LCP | CLS | TTFB | Peso | Requisições | axe (sérias) | Erros no console |",
  "|---|---|---|---|---|---|---|---|",
  ...linhas.map((m) => {
    const serias = m.violacoes.filter(
      (v) => v.impacto === "critical" || v.impacto === "serious",
    ).length;
    return `| ${m.nome} | ${m.lcp} ms | ${m.cls} | ${m.ttfb} ms | ${m.kb} KB | ${m.requisicoes} | ${m.violacoes.length} (${serias}) | ${m.erros.length} |`;
  }),
  "",
  "## Varredura: cada controle responde?",
  "",
  "Clica em todo botão, aba e caixa de cada página e digita em cada campo. O que não reage aparece aqui.",
  "Links, o chat e a busca ficam de fora da varredura (levam para outro lugar ou abrem camada por cima).",
  'Atenção: "nada mudou" pode ser um controle que já estava ligado quando chegou a vez dele.',
  "Cada item precisa ser conferido à mão antes de virar correção.",
  "",
  "| Página | Controles | Campos | Não reagiram | Campos sem resposta | Erros |",
  "|---|---|---|---|---|---|",
  ...varreduras.map((v) =>
    v.erro
      ? `| ${v.nome} | — | — | — | — | ${v.erro} |`
      : `| ${v.nome} | ${v.testados} | ${v.campos} | ${v.mudos.length} | ${v.camposMudos.length} | ${v.erros.length} |`,
  ),
  "",
  ...varreduras.flatMap((v) => {
    if (v.erro) return [];
    const itens = [
      ...v.mudos.map((m) => `- "${m.texto}" — ${m.motivo}`),
      ...v.camposMudos.map((c) => `- campo "${c}" — digitei e nada mudou ao lado`),
      ...v.erros.map((e) => `- console: ${e.slice(0, 160)}`),
    ];
    return itens.length ? [`### ${v.nome}`, ...itens, ""] : [];
  }),
  "### Conhecidos e esperados",
  "",
  '- Ferramentas · "CEP (ViaCEP)": é o exemplo que já vem carregado no cliente HTTP — clicar nele',
  "  não muda nada porque ele já está em uso. Os outros três exemplos trocam a requisição.",
  '- Ferramentas · campo "Corpo recebido": é a resposta que o testador de webhook vai devolver;',
  "  ela só passa a valer quando a pessoa salva.",
  "- `/api/*` e `/h/*` respondem 404 nesta medição: são do Worker (`apps/edge`), e aqui o servidor",
  "  entrega só os arquivos do build. No ar eles funcionam.",
  "",
  "## Teclado",
  "",
  "Tab de verdade, pelo protocolo do navegador. Confere o que o axe não mede: se o foco tem contorno",
  "visível em cada parada, se ninguém usa tabindex positivo e se o foco chega ao conteúdo.",
  "",
  "| Página | Paradas | Primeira parada | Sem contorno | tabindex+ | Chega ao conteúdo |",
  "|---|---|---|---|---|---|",
  ...teclados.map(
    (t) =>
      `| ${t.nome} | ${t.paradas} | ${t.primeiro} | ${t.semContorno.length} | ${t.positivos.length} | ${t.chegouAoConteudo ? "sim" : "**não**"} |`,
  ),
  "",
  ...teclados.flatMap((t) => {
    const itens = [
      ...t.semContorno.map((x) => `- sem contorno de foco: ${x}`),
      ...t.positivos.map((x) => `- tabindex positivo: ${x}`),
    ];
    return itens.length ? [`### Teclado · ${t.nome}`, ...itens, ""] : [];
  }),
  "## Estados de erro",
  "",
  "Entrada inválida tem de virar mensagem, não silêncio nem tela quebrada.",
  "",
  "| Caso | Resultado |",
  "|---|---|",
  ...erros.map((e) => `| ${e.nome} | ${e.ok ? "✓" : "✗"} ${e.detalhe} |`),
  "",
  "## Fluxos críticos",
  "",
  "| Fluxo | Resultado |",
  "|---|---|",
  ...fluxos.map((f) => `| ${f.nome} | ${f.ok ? "✓" : "✗"} ${f.detalhe} |`),
  "",
  "## O que apareceu",
  "",
  ...linhas.flatMap((m) => {
    const itens = [
      ...m.violacoes.map(
        (v) =>
          `- axe · ${v.impacto}: ${v.descricao} (${v.quantos}× · ${v.id}) — ex.: \`${v.exemplo}\``,
      ),
      ...m.ancorasQuebradas.map((a) => `- âncora sem destino: ${a}`),
      ...m.erros.map((e) => `- console: ${e.slice(0, 160)}`),
    ];
    return itens.length ? [`### ${m.nome}`, ...itens, ""] : [];
  }),
].join("\n");
const destino = join(pasta, `${hoje}.md`);
writeFileSync(destino, `${md}\n`, "utf-8");
console.log(`\nRelatório: ${destino}`);
process.exit(falhou ? 1 : 0);
