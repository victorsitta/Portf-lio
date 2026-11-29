import type { ImageMetadata } from "astro";

/** Retrato opcional: existe se houver src/assets/retrato.(jpg|jpeg|png|webp). */
const files = import.meta.glob<{ default: ImageMetadata }>(
  "../../../assets/retrato.{jpg,jpeg,png,webp}",
  { eager: true },
);

export const portraitImage: ImageMetadata | undefined = Object.values(files)[0]?.default;
