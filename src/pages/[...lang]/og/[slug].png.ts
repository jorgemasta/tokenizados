import type { APIRoute } from "astro";
import type { CollectionEntry } from "astro:content";
import { renderOgCard } from "../../../lib/og-card";
import { getArticles } from "../../../lib/episodes";
import { languages, langParam, useTranslations, type Lang } from "../../../i18n/ui";

export async function getStaticPaths() {
  const paths = [];
  for (const lang of Object.keys(languages) as Lang[]) {
    const articles = await getArticles(lang);
    for (const a of articles) {
      paths.push({
        params: { lang: langParam(lang), slug: a.slug },
        props: { entry: a.entry, lang },
      });
    }
  }
  return paths;
}

type Props = { entry: CollectionEntry<"episodios">; lang: Lang };

export const GET: APIRoute<Props> = async ({ props }) => {
  const { entry, lang } = props;
  const t = useTranslations(lang);
  const png = await renderOgCard({
    number: entry.data.episode,
    title: entry.data.title,
    subtitle: t("home.subtitle"),
  });
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
