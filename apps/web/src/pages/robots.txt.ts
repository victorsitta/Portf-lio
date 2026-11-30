/**
 * robots.txt: libera o Google (decisão do proprietário, 2026-11-29); PUBLIC_ALLOW_INDEX=false esconde.
 */
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const allow = import.meta.env.PUBLIC_ALLOW_INDEX !== "false";
  const lines = ["User-agent: *", allow ? "Allow: /" : "Disallow: /"];
  if (allow && site) lines.push("", `Sitemap: ${new URL("/sitemap.xml", site).href}`);
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
