import { describe, expect, it } from "vitest";
import { introFor, orderByPosition, readingTime, tourSteps, visibleSteps } from "./tour";

describe("tour do Nexus", () => {
  it("começa na capa e termina no contato", () => {
    expect(tourSteps[0]?.target).toBe("topo");
    expect(tourSteps.at(-1)?.target).toBe("contato");
  });

  it("não repete seções", () => {
    const targets = tourSteps.map((s) => s.target);
    expect(new Set(targets).size).toBe(targets.length);
  });

  it("pula seções escondidas pela lente", () => {
    const onlyRecruiter = new Set(["topo", "origem", "trajetoria", "formacao", "contato"]);
    const steps = visibleSteps((t) => onlyRecruiter.has(t));
    expect(steps.map((s) => s.target)).toEqual([
      "topo",
      "origem",
      "trajetoria",
      "formacao",
      "contato",
    ]);
  });

  it("segue a ordem da página, com capa e contato nas pontas", () => {
    const pos: Record<string, number> = { topo: 0, bancada: 100, codigo: 200, contato: 300 };
    const steps = visibleSteps((t) => t in pos);
    const ordered = orderByPosition(steps, (t) => pos[t] ?? 0);
    expect(ordered.map((s) => s.target)).toEqual(["topo", "bancada", "codigo", "contato"]);
  });

  it("a apresentação muda com a visão", () => {
    const texts = new Set((["all", "r", "e", "d"] as const).map(introFor));
    expect(texts.size).toBe(4);
  });

  it("tempo de leitura fica entre 6 e 16 segundos", () => {
    for (const s of tourSteps) {
      expect(readingTime(s)).toBeGreaterThanOrEqual(6000);
      expect(readingTime(s)).toBeLessThanOrEqual(16000);
    }
  });

  it("toda ação tem pelo menos um clique", () => {
    for (const s of tourSteps) if (s.action) expect(s.action.clicks.length).toBeGreaterThan(0);
  });
});
