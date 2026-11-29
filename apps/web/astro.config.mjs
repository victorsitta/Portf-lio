import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Endereço público do site (Cloudflare: variável de build SITE_URL, ex.: https://portif-lio.xxx.workers.dev).
// Usado em links canônicos, sitemap e imagem de prévia.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  vite: {
    plugins: [tailwindcss()],
  },
});
