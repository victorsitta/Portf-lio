import type { ImageMetadata } from "astro";

/** Fotos em src/assets/blog/<id-do-texto>(-2, -3...).(jpg|png|webp). */
const files = import.meta.glob<{ default: ImageMetadata }>(
  "../../assets/blog/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
  },
);

export function blogPhotos(id: string): ImageMetadata[] {
  return Object.entries(files)
    .filter(([path]) => {
      const name =
        path
          .split("/")
          .pop()
          ?.replace(/\.\w+$/, "") ?? "";
      return name === id || (name.startsWith(`${id}-`) && /-\d+$/.test(name.slice(id.length)));
    })
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod]) => mod.default);
}
