// Gera o PDF do currículo a partir da página /resumo, NESTA máquina (nada vai para fora).
// Uso (na pasta beyond-code):  pnpm --filter @beyond/web build && pnpm --filter @beyond/web cv
// Sobe um servidor local temporário com apps/web/dist, imprime /resumo com o Edge (ou Chrome) sem janela
// e salva em apps/web/public/curriculo-joao-victor-sitta.pdf (e copia para dist).
import { spawn } from "node:child_process";
import { copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const web = fileURLToPath(new URL("..", import.meta.url));
const dist = join(web, "dist");
const out = join(web, "public", "curriculo-joao-victor-sitta.pdf");

const browsers = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
];
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error("Edge ou Chrome não encontrado nesta máquina.");
if (!existsSync(join(dist, "resumo", "index.html")))
  throw new Error("Rode o build antes (dist/resumo não existe).");

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname)).replace(
    /^([/\\])+/,
    "",
  );
  let file = join(dist, path);
  if (!file.startsWith(dist)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});

server.listen(0, "127.0.0.1", () => {
  const { port } = server.address();
  const url = `http://127.0.0.1:${port}/resumo/`;
  const args = [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=4000",
    `--print-to-pdf=${out}`,
    url,
  ];
  const child = spawn(browser, args, { stdio: "ignore" });
  child.on("exit", (code) => {
    server.close();
    if (code !== 0 || !existsSync(out)) {
      console.error(`Falhou ao gerar o PDF (código ${code}).`);
      process.exit(1);
    }
    copyFileSync(out, join(dist, "curriculo-joao-victor-sitta.pdf"));
    console.log(`PDF gerado: ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
  });
});
