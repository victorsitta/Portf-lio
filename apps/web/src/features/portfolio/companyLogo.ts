import type { ImageMetadata } from "astro";

/** Logo da empresa em src/assets/logos/<id>.(svg|png|webp), se o proprietário tiver enviado. */
const files = import.meta.glob<{ default: ImageMetadata }>(
  "../../assets/logos/*.{svg,png,webp,jpg}",
  {
    eager: true,
  },
);

export function companyLogo(id: string): ImageMetadata | undefined {
  const hit = Object.entries(files).find(
    ([path]) => /\/logos\/([^/]+)\.\w+$/.exec(path)?.[1] === id,
  );
  return hit?.[1].default;
}
