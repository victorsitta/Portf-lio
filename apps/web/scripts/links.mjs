// Confere os links internos do site, NESTA máquina, sobre o build (`dist`).
// Lê cada .html gerado, junta todo href que começa com "/" e verifica se o destino existe:
// página, arquivo em public/ ou âncora dentro da página de destino.
//
// Uso (na pasta beyond-code):
//   pnpm --filter @beyond/web build && pnpm --filter @beyond/web links
//
// Sai com código 1 se achar link quebrado, para a auditoria não passar batido.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const web = fileURLToPath(new URL("..", import.meta.url));
const dist = join(web, "dist");
if (!existsSync(dist)) throw new Error("Rode o build antes (dist não existe).");

/** Todos os .html do build. */
function paginas(dir) {
  const achados = [];
  for (const nome of readdirSync(dir)) {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) achados.push(...paginas(caminho));
    else if (nome.endsWith(".html")) achados.push(caminho);
  }
  return achados;
}

const arquivos = paginas(dist);

/** Caminho da URL → arquivo no build (a Cloudflare serve /x/ como /x/index.html). */
function destino(caminho) {
  const limpo = decodeURIComponent(caminho).replace(/\/+$/, "");
  if (limpo === "") return join(dist, "index.html");
  const comoArquivo = join(dist, limpo);
  if (existsSync(comoArquivo) && statSync(comoArquivo).isFile()) return comoArquivo;
  const comoPasta = join(dist, limpo, "index.html");
  if (existsSync(comoPasta)) return comoPasta;
  const comHtml = `${comoArquivo}.html`;
  if (existsSync(comHtml)) return comHtml;
  return null;
}

/** Os id= de uma página (para conferir âncora). */
const idsDe = (arquivo) =>
  new Set([...readFileSync(arquivo, "utf-8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

/** Caminhos que o Worker atende, não o build estático. */
const doWorker = /^\/(api|h)\//;

const quebrados = [];
let total = 0;

for (const arquivo of arquivos) {
  const pagina = `/${relative(dist, arquivo)
    .replaceAll("\\", "/")
    .replace(/index\.html$/, "")}`;
  const html = readFileSync(arquivo, "utf-8");
  const hrefs = [...html.matchAll(/href="(\/[^"#]*)(#[^"]*)?"/g)];
  for (const [, bruto, ancora] of hrefs) {
    // O link pode levar consulta (`/?para=dev`): o destino é só o caminho.
    const caminho = (bruto ?? "").split("?")[0] ?? "/";
    if (doWorker.test(caminho)) continue;
    total++;
    const alvo = destino(caminho);
    if (!alvo) {
      quebrados.push({ pagina, link: bruto + (ancora ?? ""), motivo: "destino não existe" });
      continue;
    }
    if (!ancora || ancora === "#") continue;
    // Âncora: só dá para conferir no HTML entregue. Seções que o JavaScript cria ficam de fora.
    const id = ancora.slice(1);
    if (!idsDe(alvo).has(id))
      quebrados.push({ pagina, link: bruto + ancora, motivo: `sem id="${id}" no destino` });
  }
}

console.log(`${arquivos.length} páginas · ${total} links internos conferidos`);
if (quebrados.length === 0) {
  console.log("✓ nenhum link interno quebrado");
  process.exit(0);
}
for (const q of quebrados) console.log(`✗ ${q.pagina} → ${q.link} (${q.motivo})`);
console.log(`\n${quebrados.length} link(s) para olhar.`);
process.exit(1);
