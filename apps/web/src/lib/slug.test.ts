import { describe, expect, it } from "vitest";
import { matchesFilter } from "../features/portfolio/filter";
import { slugify } from "./slug";

describe("slugify", () => {
  it("remove acentos e espaços", () => {
    expect(slugify("Comércio e varejo")).toBe("comercio-e-varejo");
    expect(slugify("Educação e ONGs")).toBe("educacao-e-ongs");
  });
});

describe("matchesFilter", () => {
  it("aceita vários valores por item", () => {
    expect(matchesFilter("A|B", "B")).toBe(true);
    expect(matchesFilter("A|B", "C")).toBe(false);
    expect(matchesFilter(undefined, "*")).toBe(true);
  });
});
