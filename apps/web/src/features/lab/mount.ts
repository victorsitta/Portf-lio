/**
 * Liga as simulações da página /laboratorio aos algoritmos puros de ./systems.
 * Todo texto vindo de campos é inserido com textContent (nada de HTML do usuário).
 */
import {
  type Breaker,
  type Bucket,
  buildRing,
  chunk,
  circuitBreaker,
  fnv1a,
  lruAccess,
  moved,
  nodeFor,
  processDeliveries,
  rank,
  simulateDeliveries,
  slidingWindow,
  tokenBucket,
} from "./systems";

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text = "") => {
  const e = document.createElement(tag);
  e.className = cls;
  if (text) e.textContent = text;
  return e;
};
const reduced = () => document.documentElement.dataset.motion === "reduced";

/** Marca uma requisição (verde aceita, vermelha recusada) numa fila de no máximo 30. */
const pushMark = (log: HTMLElement, ok: boolean, label: string) => {
  const m = el(
    "li",
    `h-6 min-w-6 rounded-md px-1 text-center font-mono text-[10px] leading-6 ${ok ? "bg-ok/20 text-ok" : "bg-fail/20 text-fail"}`,
    label,
  );
  log.append(m);
  while (log.children.length > 30) log.firstElementChild?.remove();
};

function mountLimiter(root: HTMLElement) {
  const bucket = tokenBucket(5, 1);
  const win = slidingWindow(5, 5000);
  let algo: "bucket" | "window" = "bucket";
  let b: Bucket = bucket.start(performance.now());
  let wlog: number[] = [];
  let ok = 0;
  let no = 0;
  const level = root.querySelector<HTMLElement>("[data-rl-level]");
  const count = root.querySelector<HTMLElement>("[data-rl-count]");
  const label = root.querySelector<HTMLElement>("[data-rl-label]");
  const log = root.querySelector<HTMLElement>("[data-rl-log]");
  const stats = root.querySelector<HTMLElement>("[data-rl-stats]");
  const paint = () => {
    const now = performance.now();
    const available =
      algo === "bucket"
        ? Math.min(5, b.tokens + ((now - b.at) / 1000) * 1)
        : 5 - wlog.filter((t) => now - t < 5000).length;
    if (level) level.style.height = `${(available / 5) * 100}%`;
    if (count) count.textContent = algo === "bucket" ? available.toFixed(1) : String(available);
    if (label)
      label.textContent =
        algo === "bucket" ? "fichas no balde (enche 1 por segundo)" : "vagas na janela de 5 s";
  };
  const one = () => {
    const now = performance.now();
    let accepted: boolean;
    if (algo === "bucket") {
      const r = bucket.take(b, now);
      b = r.bucket;
      accepted = r.ok;
    } else {
      const r = win.take(wlog, now);
      wlog = r.log;
      accepted = r.ok;
    }
    accepted ? ok++ : no++;
    if (log) pushMark(log, accepted, accepted ? "200" : "429");
    if (stats) stats.textContent = `aceitas ${ok} · recusadas (429) ${no}`;
    paint();
  };
  root.querySelector("[data-rl-one]")?.addEventListener("click", one);
  root.querySelector("[data-rl-burst]")?.addEventListener("click", () => {
    for (let i = 0; i < 10; i++) setTimeout(one, reduced() ? 0 : i * 60);
  });
  const chips = [...root.querySelectorAll<HTMLButtonElement>("[data-rl-algo]")];
  for (const c of chips) {
    c.addEventListener("click", () => {
      algo = c.dataset.rlAlgo === "window" ? "window" : "bucket";
      for (const o of chips) o.setAttribute("aria-pressed", String(o === c));
      b = bucket.start(performance.now());
      wlog = [];
      paint();
    });
  }
  setInterval(paint, 250);
  paint();
}

function mountBreaker(root: HTMLElement) {
  const cb = circuitBreaker(3, 4000);
  let br: Breaker = cb.start();
  let failRate = 0.2;
  let timer = 0;
  let s = 0;
  let f = 0;
  let r = 0;
  const slider = root.querySelector<HTMLInputElement>("[data-cb-fail]");
  const sliderLabel = root.querySelector<HTMLElement>("[data-cb-fail-label]");
  const log = root.querySelector<HTMLElement>("[data-cb-log]");
  const stats = root.querySelector<HTMLElement>("[data-cb-stats]");
  const runBtn = root.querySelector<HTMLButtonElement>("[data-cb-run]");
  const paint = () => {
    for (const st of root.querySelectorAll<HTMLElement>("[data-cb-state]"))
      st.dataset.on = String(st.dataset.cbState === br.state);
    if (stats) stats.textContent = `sucesso ${s} · falha ${f} · recusadas na hora ${r}`;
  };
  const setRate = (v: number) => {
    failRate = v / 100;
    if (slider) slider.value = String(v);
    if (sliderLabel) sliderLabel.textContent = `${v}% de falha`;
  };
  const call = () => {
    const now = performance.now();
    const a = cb.allow(br, now);
    br = a.breaker;
    if (!a.allowed) {
      r++;
      if (log) pushMark(log, false, "⚡");
    } else {
      const success = Math.random() >= failRate;
      br = cb.record(br, success, now);
      success ? s++ : f++;
      if (log) pushMark(log, success, success ? "ok" : "×");
    }
    paint();
  };
  slider?.addEventListener("input", () => setRate(Number(slider.value)));
  runBtn?.addEventListener("click", () => {
    if (timer) {
      clearInterval(timer);
      timer = 0;
      runBtn.textContent = "ligar tráfego";
      return;
    }
    timer = window.setInterval(call, 400);
    runBtn.textContent = "pausar tráfego";
  });
  root.querySelector("[data-cb-break]")?.addEventListener("click", () => setRate(100));
  root.querySelector("[data-cb-heal]")?.addEventListener("click", () => setRate(0));
  paint();
}

function mountCache(root: HTMLElement) {
  let keys: string[] = [];
  let hits = 0;
  let misses = 0;
  const slots = root.querySelector<HTMLElement>("[data-lru-slots]");
  const msg = root.querySelector<HTMLElement>("[data-lru-msg]");
  const stats = root.querySelector<HTMLElement>("[data-lru-stats]");
  const products = [...root.querySelectorAll<HTMLButtonElement>("[data-lru-key]")].map(
    (b) => b.dataset.lruKey ?? "",
  );
  const paint = (last?: string, hit?: boolean) => {
    if (!slots) return;
    slots.replaceChildren();
    for (let i = 0; i < 3; i++) {
      const k = keys[i];
      const li = el(
        "li",
        `rounded-xl border px-2 py-4 text-center font-mono text-xs ${k ? (k === last ? (hit ? "border-ok bg-ok/10 text-ok" : "border-accent-soft bg-accent-soft/10 text-fg") : "border-line-strong text-fg") : "border-dashed border-line text-fg-subtle"}`,
        k ?? "vazio",
      );
      slots.append(li);
    }
    const total = hits + misses;
    if (stats)
      stats.textContent = `acertos ${hits} · faltas ${misses} · taxa ${total ? Math.round((hits / total) * 100) : 0}%`;
  };
  const visit = (k: string, quiet = false) => {
    const r = lruAccess(keys, k, 3);
    keys = r.keys;
    r.hit ? hits++ : misses++;
    if (!quiet && msg)
      msg.textContent = r.hit
        ? `${k}: acerto, veio da memória em ~1 ms.`
        : `${k}: falta, foi ao banco (~40 ms)${r.evicted ? ` e tirou ${r.evicted}, o menos usado.` : "."}`;
    if (!quiet) paint(k, r.hit);
  };
  for (const b of root.querySelectorAll<HTMLButtonElement>("[data-lru-key]"))
    b.addEventListener("click", () => visit(b.dataset.lruKey ?? ""));
  root.querySelector("[data-lru-auto]")?.addEventListener("click", () => {
    // Visitas com produtos populares (Lei de Pareto): os 2 primeiros recebem a maioria.
    for (let i = 0; i < 100; i++) {
      const p =
        Math.random() < 0.7
          ? products[Math.floor(Math.random() * 2)]
          : products[Math.floor(Math.random() * products.length)];
      visit(p ?? "", true);
    }
    if (msg)
      msg.textContent =
        "100 visitas: com poucos produtos muito procurados, o cache acerta a maior parte.";
    paint();
  });
  paint();
}

function mountHash(root: HTMLElement) {
  const svg = root.querySelector<SVGSVGElement>("[data-hash-svg]");
  const msg = root.querySelector<HTMLElement>("[data-hash-msg]");
  const dist = root.querySelector<HTMLElement>("[data-hash-dist]");
  const colors = ["#b4a2fb", "#4ade80", "#f472b6", "#facc15", "#38bdf8", "#fb923c"];
  const names = ["A", "B", "C", "D", "E", "F"];
  const keys = Array.from({ length: 60 }, (_, i) => `pedido:${i}`);
  let n = 3;
  const NS = "http://www.w3.org/2000/svg";
  const at = (h: number, r: number) => {
    const a = (h / 2 ** 32) * Math.PI * 2 - Math.PI / 2;
    return [150 + Math.cos(a) * r, 150 + Math.sin(a) * r] as const;
  };
  const draw = (prev?: string[]) => {
    if (!svg) return;
    const nodes = names.slice(0, n);
    const ring = buildRing(nodes, 24);
    svg.replaceChildren();
    const circle = document.createElementNS(NS, "circle");
    for (const [k, v] of Object.entries({
      cx: "150",
      cy: "150",
      r: "110",
      fill: "none",
      stroke: "#2a2b33",
      "stroke-width": "2",
    }))
      circle.setAttribute(k, v);
    svg.append(circle);
    for (const p of ring) {
      const [x, y] = at(p.point, 110);
      const d = document.createElementNS(NS, "rect");
      for (const [k, v] of Object.entries({
        x: String(x - 4),
        y: String(y - 4),
        width: "8",
        height: "8",
        rx: "2",
        fill: colors[names.indexOf(p.node)] ?? "#fff",
      }))
        d.setAttribute(k, v);
      svg.append(d);
    }
    const owners = keys.map((k) => nodeFor(ring, k) ?? "");
    keys.forEach((k, i) => {
      const [x, y] = at(fnv1a(k), 88);
      const c = document.createElementNS(NS, "circle");
      const changed = prev && prev[i] !== owners[i];
      for (const [a, v] of Object.entries({
        cx: String(x),
        cy: String(y),
        r: changed ? "4" : "2.5",
        fill: colors[names.indexOf(owners[i] ?? "")] ?? "#fff",
        opacity: changed ? "1" : "0.6",
      }))
        c.setAttribute(a, v);
      svg.append(c);
    });
    const label = document.createElementNS(NS, "text");
    for (const [k, v] of Object.entries({
      x: "150",
      y: "155",
      "text-anchor": "middle",
      fill: "#9a9aa5",
      "font-size": "12",
      "font-family": "monospace",
    }))
      label.setAttribute(k, v);
    label.textContent = `${n} servidores`;
    svg.append(label);
    if (dist)
      dist.textContent = nodes
        .map((node) => `${node}: ${owners.filter((o) => o === node).length}`)
        .join(" · ");
    return owners;
  };
  let owners = draw() ?? [];
  const change = (delta: number) => {
    const next = Math.max(2, Math.min(6, n + delta));
    if (next === n) return;
    const before = names.slice(0, n);
    n = next;
    const after = names.slice(0, n);
    const rb = buildRing(before, 24);
    const ra = buildRing(after, 24);
    const ringMoved = moved(
      keys,
      (k) => nodeFor(rb, k),
      (k) => nodeFor(ra, k),
    );
    const modMoved = moved(
      keys,
      (k) => before[fnv1a(k) % before.length],
      (k) => after[fnv1a(k) % after.length],
    );
    owners = draw(owners) ?? [];
    if (msg)
      msg.textContent = `Mudaram de servidor: ${ringMoved} de ${keys.length} com o anel · ${modMoved} com hash % n.`;
  };
  root.querySelector("[data-hash-add]")?.addEventListener("click", () => change(1));
  root.querySelector("[data-hash-remove]")?.addEventListener("click", () => change(-1));
  if (msg)
    msg.textContent = "Adicione um servidor e veja quantas chaves (pontos maiores) mudam de lugar.";
}

function mountRag(root: HTMLElement) {
  const doc = root.querySelector<HTMLTextAreaElement>("[data-rag-doc]");
  const q = root.querySelector<HTMLInputElement>("[data-rag-q]");
  const out = root.querySelector<HTMLElement>("[data-rag-out]");
  const prompt = root.querySelector<HTMLElement>("[data-rag-prompt]");
  const run = () => {
    if (!doc || !q || !out) return;
    const parts = chunk(doc.value, 18);
    const top = rank(parts, q.value, 3);
    out.replaceChildren();
    if (!top.length) {
      out.append(
        el(
          "li",
          "rounded-xl border border-dashed border-line px-3 py-3 text-sm text-fg-muted",
          'Nenhum trecho parecido. Um bom assistente responderia: "não encontrei isso nos documentos", em vez de inventar.',
        ),
      );
    }
    const max = top[0]?.score ?? 1;
    top.forEach((t, i) => {
      const li = el("li", "rounded-xl border border-line bg-ink-950/60 p-3");
      const head = el("div", "flex items-center gap-2 font-mono text-[10px] text-fg-subtle");
      head.append(
        el("span", "text-accent-soft", `trecho ${t.index + 1}`),
        el("span", "", `similaridade ${t.score.toFixed(2)}`),
      );
      const bar = el("div", "mt-1.5 h-1 rounded-full bg-line");
      const fill = el("div", `h-1 rounded-full ${i === 0 ? "bg-ok" : "bg-accent-soft/70"}`);
      fill.style.width = `${(t.score / max) * 100}%`;
      bar.append(fill);
      const text = el("p", "mt-2 text-sm text-fg", t.text);
      const terms = el(
        "p",
        "mt-1 font-mono text-[10px] text-fg-muted",
        `palavras em comum: ${t.terms.join(", ")}`,
      );
      li.append(head, bar, text, terms);
      out.append(li);
    });
    if (prompt)
      prompt.textContent = `Responda só com base nos trechos abaixo. Se não estiver neles, diga que não sabe.\n\n${top.map((t) => `[trecho ${t.index + 1}] ${t.text}`).join("\n")}\n\nPergunta: ${q.value}`;
  };
  q?.addEventListener("input", run);
  doc?.addEventListener("input", run);
  const chips = [...root.querySelectorAll<HTMLButtonElement>("[data-rag-ask]")];
  for (const c of chips) {
    c.addEventListener("click", () => {
      if (q) q.value = c.dataset.ragAsk ?? "";
      for (const o of chips) o.setAttribute("aria-pressed", String(o === c));
      run();
    });
  }
  run();
}

function mountShortener(root: HTMLElement) {
  const writes = root.querySelector<HTMLInputElement>("[data-url-writes]");
  const ratio = root.querySelector<HTMLInputElement>("[data-url-ratio]");
  const out = root.querySelector<HTMLElement>("[data-url-out]");
  const fmt = (n: number) =>
    n >= 1e9
      ? `${(n / 1e9).toFixed(1)} bi`
      : n >= 1e6
        ? `${(n / 1e6).toFixed(1)} mi`
        : n >= 1e3
          ? `${(n / 1e3).toFixed(1)} mil`
          : n.toFixed(n < 10 ? 1 : 0);
  const bytes = (n: number) =>
    n >= 1e12
      ? `${(n / 1e12).toFixed(1)} TB`
      : n >= 1e9
        ? `${(n / 1e9).toFixed(1)} GB`
        : `${(n / 1e6).toFixed(0)} MB`;
  const calc = () => {
    if (!writes || !ratio || !out) return;
    const perDay = 10 ** Number(writes.value);
    const reads = perDay * Number(ratio.value);
    const perYear = perDay * 365;
    // Menor tamanho de código em base62 que cobre 5 anos de links.
    const len = Math.max(1, Math.ceil(Math.log(perYear * 5) / Math.log(62)));
    const rows: [string, string][] = [
      ["Links novos por dia", fmt(perDay)],
      ["Escritas por segundo", fmt(perDay / 86400)],
      ["Cliques por segundo", fmt(reads / 86400)],
      ["Espaço por ano (500 B/link)", bytes(perYear * 500)],
      ["Cache para 20% dos links do dia", bytes(perDay * 0.2 * 500 * Number(ratio.value) ** 0)],
      ["Tamanho do código (base62, 5 anos)", `${len} caracteres`],
    ];
    out.replaceChildren(
      ...rows.map(([k, v]) => {
        const d = el("div", "rounded-xl border border-line bg-ink-950/60 px-3 py-2.5");
        d.append(
          el("dt", "font-mono text-[10px] text-fg-subtle", k),
          el("dd", "mt-1 text-lg font-medium", v),
        );
        return d;
      }),
    );
  };
  writes?.addEventListener("input", calc);
  ratio?.addEventListener("input", calc);
  calc();
  const hops = [...root.querySelectorAll<HTMLElement>("[data-hop]")];
  const hopMsg = root.querySelector<HTMLElement>("[data-url-hop-msg]");
  root.querySelector("[data-url-click]")?.addEventListener("click", () => {
    for (const h of hops) {
      h.dataset.on = "false";
      h.dataset.hit = "false";
    }
    const hitAt = Math.random() < 0.8 ? 2 : 4; // 80% dos cliques acham o link no cache
    const delay = reduced() ? 0 : 280;
    hops.slice(0, hitAt + 1).forEach((h, i) => {
      setTimeout(() => {
        h.dataset.on = "true";
        if (i === hitAt) h.dataset.hit = "true";
      }, i * delay);
    });
    setTimeout(
      () => {
        if (hopMsg)
          hopMsg.textContent =
            hitAt === 2
              ? "Achou no cache: redirecionou em poucos milissegundos, sem tocar no banco."
              : "Link frio: foi até o banco, e agora fica no cache para o próximo clique.";
      },
      (hitAt + 1) * delay,
    );
  });
}

function mountIdempotency(root: HTMLElement) {
  const loss = root.querySelector<HTMLInputElement>("[data-idem-loss]");
  const lossLabel = root.querySelector<HTMLElement>("[data-idem-loss-label]");
  const log = root.querySelector<HTMLElement>("[data-idem-log]");
  const msg = root.querySelector<HTMLElement>("[data-idem-msg]");
  const box = root.querySelector<HTMLElement>("[data-idem-box]");
  const set = (sel: string, v: number) => {
    const e = root.querySelector<HTMLElement>(sel);
    if (e) e.textContent = String(v);
  };
  const modes = [...root.querySelectorAll<HTMLButtonElement>("[data-idem-mode]")];
  let idempotent = true;
  let last: ReturnType<typeof simulateDeliveries> = [];
  const render = () => {
    if (!last.length || !log) return;
    const r = processDeliveries(last, idempotent);
    log.replaceChildren(
      ...r.results.map((d) => {
        const repeated = d.attempt > 1;
        const li = el(
          "li",
          `rounded-md px-1.5 py-1 font-mono text-[10px] ${d.action === "ignorou" ? "bg-line text-fg-muted" : repeated ? "bg-fail/20 text-fail" : "bg-ok/20 text-ok"}`,
          `#${d.order}${repeated ? ` ↻${d.attempt}` : ""}`,
        );
        li.title =
          d.action === "ignorou" ? "repetição ignorada" : repeated ? "cobrou de novo!" : "cobrou";
        return li;
      }),
    );
    const orders = new Set(last.map((d) => d.order)).size;
    set("[data-idem-orders]", orders);
    set("[data-idem-deliveries]", last.length);
    set("[data-idem-charges]", r.charges);
    if (box)
      box.className = `rounded-xl border px-2 py-3 ${r.doubled > 0 ? "border-fail/60 bg-fail/10" : "border-ok/50 bg-ok/10"}`;
    if (msg)
      msg.textContent =
        r.doubled > 0
          ? `${r.doubled} cobrança(s) a mais: cliente pagando em dobro. Ligue a chave de idempotência.`
          : last.length > orders
            ? `${last.length - orders} repetição(ões) ignorada(s). Cada cliente pagou uma vez só.`
            : "Nenhuma confirmação se perdeu desta vez. Aumente a rede instável.";
  };
  loss?.addEventListener("input", () => {
    if (lossLabel) lossLabel.textContent = `${loss.value}% perdidas`;
  });
  for (const m of modes) {
    m.addEventListener("click", () => {
      idempotent = m.dataset.idemMode === "on";
      for (const o of modes) o.setAttribute("aria-pressed", String(o === m));
      render();
    });
  }
  root.querySelector("[data-idem-run]")?.addEventListener("click", () => {
    const p = Number(loss?.value ?? 30) / 100;
    last = simulateDeliveries(12, () => Math.random() < p);
    render();
  });
}

export function mountLab(doc: Document) {
  const get = (id: string) => doc.querySelector<HTMLElement>(`[data-demo="${id}"]`);
  const map: [string, (r: HTMLElement) => void][] = [
    ["limitador", mountLimiter],
    ["breaker", mountBreaker],
    ["cache", mountCache],
    ["hash", mountHash],
    ["rag", mountRag],
    ["encurtador", mountShortener],
    ["idempotencia", mountIdempotency],
  ];
  for (const [id, fn] of map) {
    const r = get(id);
    if (r) fn(r);
  }
}
