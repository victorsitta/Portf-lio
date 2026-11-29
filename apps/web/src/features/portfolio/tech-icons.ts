/**
 * Ícones das tecnologias (Simple Icons, licença CC0). Só roda no build: o SVG sai inline no HTML.
 * Nomes sem ícone (ex.: serviços AWS) caem num monograma.
 */
import type { SimpleIcon } from "simple-icons";
import * as si from "simple-icons";

const map: Record<string, SimpleIcon> = {
  typescript: si.siTypescript,
  javascript: si.siJavascript,
  python: si.siPython,
  html: si.siHtml5,
  css: si.siCss,
  "tailwind css": si.siTailwindcss,
  tailwind: si.siTailwindcss,
  react: si.siReact,
  "react.js": si.siReact,
  "react 19": si.siReact,
  "node.js": si.siNodedotjs,
  express: si.siExpress,
  docker: si.siDocker,
  supabase: si.siSupabase,
  "supabase edge functions": si.siSupabase,
  postgresql: si.siPostgresql,
  mysql: si.siMysql,
  cloudflare: si.siCloudflare,
  coolify: si.siCoolify,
  n8n: si.siN8n,
  whatsapp: si.siWhatsapp,
  instagram: si.siInstagram,
  telegram: si.siTelegram,
  shopify: si.siShopify,
  shopee: si.siShopee,
  "tiktok shop": si.siTiktok,
  gemini: si.siGooglegemini,
  "gemini enterprise": si.siGooglegemini,
  langchain: si.siLangchain,
  langgraph: si.siLangchain,
  git: si.siGit,
  github: si.siGithub,
  "git e github": si.siGithub,
  astro: si.siAstro,
  vite: si.siVite,
  vitest: si.siVitest,
  pandas: si.siPandas,
  numpy: si.siNumpy,
  opencv: si.siOpencv,
  streamlit: si.siStreamlit,
  gradio: si.siGradio,
  tanstack: si.siTanstack,
  "framer motion": si.siFramer,
  jwt: si.siJsonwebtokens,
  arduino: si.siArduino,
  esp32: si.siEspressif,
  "c++": si.siCplusplus,
  "shadcn/ui": si.siShadcnui,
  "hugging face": si.siHuggingface,
  "google cloud": si.siGooglecloud,
  linux: si.siLinux,
  kubernetes: si.siKubernetes,
  terraform: si.siTerraform,
  gsap: si.siGsap,
  "three.js": si.siThreedotjs,
  zod: si.siZod,
  resend: si.siResend,
  claude: si.siClaude,
  anthropic: si.siAnthropic,
  biome: si.siBiome,
  yaml: si.siYaml,
  meta: si.siMeta,
};

export function normalizeTech(name: string): string {
  return name
    .replace(/\s*\(.*\)\s*/g, "")
    .trim()
    .toLowerCase();
}

export function techIcon(name: string): SimpleIcon | undefined {
  return map[normalizeTech(name)];
}

/** Cores muito escuras somem no fundo escuro: usa a cor do texto. */
export function readableHex(hex: string): string | null {
  const n = Number.parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luma < 60 ? null : `#${hex}`;
}

export function monogram(name: string): string {
  const words = normalizeTech(name)
    .split(/[\s.-]+/)
    .filter(Boolean);
  return (
    words.length > 1 ? `${words[0]?.[0]}${words[1]?.[0]}` : (words[0] ?? "?").slice(0, 2)
  ).toUpperCase();
}
