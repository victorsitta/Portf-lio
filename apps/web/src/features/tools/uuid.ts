/** UUID v7 (RFC 9562) e leitura da versão e do horário embutido no v7. */

const hex = (bytes: Uint8Array) => [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
const format = (h: string) =>
  `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;

export function uuidV7(
  nowMs: number = Date.now(),
  random: Uint8Array = crypto.getRandomValues(new Uint8Array(10)),
): string {
  const b = new Uint8Array(16);
  let t = nowMs;
  for (let i = 5; i >= 0; i--) {
    b[i] = t % 256;
    t = Math.floor(t / 256);
  }
  b.set(random.slice(0, 10), 6);
  b[6] = ((b[6] ?? 0) & 0x0f) | 0x70;
  b[8] = ((b[8] ?? 0) & 0x3f) | 0x80;
  return format(hex(b));
}

export type UuidInfo =
  | { ok: true; version: number; time: Date | null }
  | { ok: false; message: string };

export function inspectUuid(input: string): UuidInfo {
  const v = input.trim().toLowerCase();
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(v)) {
    return { ok: false, message: "Formato esperado: 8-4-4-4-12 caracteres hexadecimais." };
  }
  const version = Number.parseInt(v.charAt(14), 16);
  const time =
    version === 7 ? new Date(Number.parseInt(v.replace(/-/g, "").slice(0, 12), 16)) : null;
  return { ok: true, version, time };
}
