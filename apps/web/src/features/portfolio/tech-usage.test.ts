import { describe, expect, it } from "vitest";
import { techKey, techUsage } from "./tech-usage";

describe("onde usei cada tecnologia", () => {
  const sources = [
    {
      label: "Entende.ai",
      href: "/experience/entende-ai",
      kind: "trabalho" as const,
      stack: ["TypeScript", "Supabase Edge Functions"],
    },
    {
      label: "VIDA+",
      href: "/projetos/vida",
      kind: "projeto" as const,
      stack: ["React 19", "TypeScript", "Supabase"],
    },
    {
      label: "StudyQuest",
      href: "/projetos/sq",
      kind: "projeto" as const,
      stack: ["React", "E-commerce"],
    },
  ];

  it("junta variações do mesmo nome", () => {
    expect(techKey("React 19")).toBe("react");
    expect(techKey("Supabase Edge Functions")).toBe("supabase");
  });

  it("lista os lugares de cada tecnologia, trabalho primeiro", () => {
    const u = techUsage(sources);
    expect(
      u
        .slice(0, 2)
        .map((t) => t.name)
        .sort(),
    ).toEqual(["Supabase", "TypeScript"]);
    expect(u.find((t) => techKey(t.name) === "react")?.places).toHaveLength(2);
    expect(u.find((t) => techKey(t.name) === "supabase")?.work).toBe(1);
  });

  it("ignora termos genéricos", () => {
    expect(techUsage(sources).some((t) => t.name === "E-commerce")).toBe(false);
  });
});
