import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Endereço público do site. Usado em links canônicos, sitemap e imagem de prévia
// (WhatsApp e LinkedIn exigem endereço completo). A variável de build SITE_URL troca o padrão,
// por exemplo quando houver domínio próprio.
const site = process.env.SITE_URL || "https://portif-lio.joaositta28.workers.dev";

export default defineConfig({
  site,
  vite: {
    plugins: [tailwindcss()],
  },
});
