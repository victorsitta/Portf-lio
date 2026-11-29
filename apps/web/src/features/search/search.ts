/** Busca rápida: sem acento, sem diferença de maiúsculas, cada palavra precisa aparecer. */
export type SearchItem = { t: string; d: string; h: string; g: string };

export const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export const search = (items: SearchItem[], query: string, limit = 12): SearchItem[] => {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length)
    return items.filter((i) => i.g === "Páginas" || i.g === "Ferramentas").slice(0, limit);
  const scored: { item: SearchItem; score: number; i: number }[] = [];
  items.forEach((item, i) => {
    const t = fold(item.t);
    const all = `${t} ${fold(item.d)} ${fold(item.g)}`;
    if (!words.every((w) => all.includes(w))) return;
    let score = 0;
    for (const w of words) {
      if (t.startsWith(w)) score += 6;
      else if (t.split(/[\s-]+/).some((p) => p.startsWith(w))) score += 4;
      else if (t.includes(w)) score += 2;
      else score += 1;
    }
    scored.push({ item, score, i });
  });
  return scored
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map((s) => s.item);
};
