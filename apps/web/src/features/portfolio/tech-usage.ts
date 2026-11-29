/**
 * "Onde usei cada tecnologia": cruza as stacks das experiências e dos projetos.
 * Puro e testado; nada é digitado à mão.
 */

export interface Place {
  label: string;
  href: string;
  kind: "trabalho" | "projeto";
}

export interface Source {
  label: string;
  href: string;
  kind: Place["kind"];
  stack: readonly string[];
}

export interface TechUsage {
  name: string;
  places: Place[];
  work: number;
}

/** Variações do mesmo nome contam como uma tecnologia só. */
const ALIASES: Record<string, string> = {
  "react 19": "react",
  "react.js": "react",
  "supabase edge functions": "supabase",
  "supabase (postgres)": "supabase",
  unnichat: "unichat",
};

export const techKey = (name: string): string => {
  const k = name
    .replace(/\s*\(.*\)\s*/g, "")
    .trim()
    .toLowerCase();
  return ALIASES[name.trim().toLowerCase()] ?? ALIASES[k] ?? k;
};

/** Termos genéricos que não são tecnologia (não entram na matriz). */
const IGNORE = new Set([
  "e-commerce",
  "catálogo",
  "mobile-first",
  "apis",
  "erp",
  "marketplaces",
  "rag",
  "embeddings",
  "grafos",
]);

export function techUsage(sources: readonly Source[]): TechUsage[] {
  const map = new Map<string, TechUsage>();
  for (const s of sources) {
    for (const raw of s.stack) {
      const key = techKey(raw);
      if (IGNORE.has(key)) continue;
      const clean = raw.replace(/\s*\(.*\)\s*/g, "").replace(/ 19$/, "");
      const entry = map.get(key) ?? { name: clean, places: [], work: 0 };
      // O nome exibido é a variação mais curta (ex.: "Supabase" em vez de "Supabase Edge Functions").
      if (clean.length < entry.name.length) entry.name = clean;
      if (!entry.places.some((p) => p.href === s.href)) {
        entry.places.push({ label: s.label, href: s.href, kind: s.kind });
        if (s.kind === "trabalho") entry.work++;
      }
      map.set(key, entry);
    }
  }
  // Mais usadas primeiro; uso em trabalho pesa mais que em projeto.
  return [...map.values()].sort(
    (a, b) =>
      b.work * 2 + b.places.length - (a.work * 2 + a.places.length) || a.name.localeCompare(b.name),
  );
}
