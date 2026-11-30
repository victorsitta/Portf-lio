import { describe, expect, it } from "vitest";
import { largestSrc } from "./zoom";

describe("largestSrc", () => {
  it("escolhe a maior largura do srcset", () => {
    expect(largestSrc("/a-480.webp 480w, /a-1200.webp 1200w, /a-800.webp 800w", "/a.webp")).toBe(
      "/a-1200.webp",
    );
  });
  it("sem srcset, usa a imagem atual", () => {
    expect(largestSrc("", "/a.webp")).toBe("/a.webp");
  });
});
