import { describe, expect, it } from "vitest";
import { safeEqual, sign, verify } from "./hmac";

// Exemplo da documentação oficial do GitHub ("Validating webhook deliveries").
const SECRET = "It's a Secret to Everybody";
const BODY = "Hello, World!";
const GITHUB = "sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17";

describe("assinatura de webhook", () => {
  it("bate com o exemplo oficial do GitHub", async () => {
    expect(await sign("github", SECRET, BODY)).toBe(GITHUB);
    expect((await verify("github", SECRET, BODY, GITHUB)).ok).toBe(true);
    expect((await verify("github", SECRET, `${BODY} `, GITHUB)).ok).toBe(false);
  });

  it("Stripe: confere timestamp + corpo e recusa assinatura velha", async () => {
    const t = 1_800_000_000;
    const header = await sign("stripe", "whsec_teste", '{"id":1}', t);
    expect(header).toMatch(/^t=1800000000,v1=[0-9a-f]{64}$/);
    expect((await verify("stripe", "whsec_teste", '{"id":1}', header, t + 10)).ok).toBe(true);
    const old = await verify("stripe", "whsec_teste", '{"id":1}', header, t + 3600);
    expect(old.ok).toBe(false);
    expect(old.message).toMatch(/5 minutos/);
  });

  it("Shopify usa base64; comparação em tempo constante", async () => {
    expect(await sign("shopify", SECRET, BODY)).toMatch(/^[A-Za-z0-9+/]+=*$/);
    expect(safeEqual("abc", "abc")).toBe(true);
    expect(safeEqual("abc", "abd")).toBe(false);
    expect(safeEqual("abc", "abcd")).toBe(false);
  });
});
