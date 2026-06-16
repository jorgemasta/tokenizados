import type { APIRoute } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { renderOgCard } from "../../lib/og-card";

export async function getStaticPaths() {
  const entries = await getCollection("episodios", ({ data }) => !data.draft);
  return entries.map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}

export const GET: APIRoute<{ entry: CollectionEntry<"episodios"> }> = async ({ props }) => {
  const { data } = props.entry;
  const png = await renderOgCard({ number: data.episode, title: data.title });
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
