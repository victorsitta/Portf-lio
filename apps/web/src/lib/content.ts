import { type CollectionEntry, getCollection } from "astro:content";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { currentVisibility, isVisible, type PublicationStatus } from "./publication";

type Ordered =
  | "timeline"
  | "experiences"
  | "products"
  | "education"
  | "repos"
  | "solutions"
  | "skills"
  | "career"
  | "recognitions"
  | "recommendations"
  | "blog"
  | "softskills"
  | "kits"
  | "duvidas"
  | "faq"
  | "guia";

/** Itens visíveis no ambiente atual (rascunhos só em dev), em ordem. */
export async function visibleCollection<K extends Ordered>(key: K): Promise<CollectionEntry<K>[]> {
  const items = (await getCollection(key)) as CollectionEntry<K>[];
  const meta = (e: CollectionEntry<K>) => e.data as { status: PublicationStatus; order: number };
  return items
    .filter((e) => isVisible(meta(e).status, currentVisibility))
    .sort((a, b) => meta(a).order - meta(b).order);
}

/** Um arquivo em public/ existe? (o botão de certificado só aparece se existir) */
export function publicFileExists(path: string | undefined): boolean {
  if (!path) return false;
  return existsSync(join(process.cwd(), "public", path));
}
