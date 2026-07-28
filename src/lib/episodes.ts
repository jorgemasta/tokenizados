import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "../i18n/ui";

// Los artículos viven en src/content/episodios/<lang>/<slug>.md, así que el
// `id` de cada entrada es `<lang>/<slug>`. Aquí los filtramos por idioma y
// exponemos un `slug` limpio (sin el prefijo de idioma) para construir las URLs
// /<lang>/episodios/<slug>/.

export type Article = {
  entry: CollectionEntry<"episodios">;
  lang: Lang;
  slug: string;
};

function splitId(id: string): { lang: string; slug: string } {
  const idx = id.indexOf("/");
  if (idx === -1) return { lang: "", slug: id };
  return { lang: id.slice(0, idx), slug: id.slice(idx + 1) };
}

/** Artículos publicados (no draft) del idioma indicado, con slug limpio. */
export async function getArticles(lang: Lang): Promise<Article[]> {
  const entries = await getCollection("episodios", ({ data }) => !data.draft);
  return entries
    .map((entry) => {
      const { lang: entryLang, slug } = splitId(entry.id);
      return { entry, lang: entryLang as Lang, slug };
    })
    .filter((a) => a.lang === lang);
}

/** Mapa número de episodio → slug limpio, para enlazar desde la home. */
export async function articleSlugByEpisode(
  lang: Lang
): Promise<Map<number, string>> {
  const articles = await getArticles(lang);
  return new Map(articles.map((a) => [a.entry.data.episode, a.slug]));
}
