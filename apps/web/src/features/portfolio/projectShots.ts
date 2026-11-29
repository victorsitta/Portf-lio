import type { ImageMetadata } from "astro";

/** Prints de cada projeto em src/assets/projetos/<id>/, em ordem de nome de arquivo. */
const files = import.meta.glob<{ default: ImageMetadata }>(
  "../../assets/projetos/*/*.{png,jpg,jpeg,webp}",
  { eager: true },
);

export interface ProjectShot {
  file: string;
  image: ImageMetadata;
}

export function projectShots(id: string): ProjectShot[] {
  return Object.entries(files)
    .filter(([path]) => path.includes(`/projetos/${id}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => ({ file: path.split("/").pop() ?? "", image: mod.default }));
}
