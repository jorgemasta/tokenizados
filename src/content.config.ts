import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Un artículo por episodio. El feed RSS sigue siendo la fuente de verdad para
// la URL del audio, la duración y la fecha canónica; aquí solo vive el texto.
const episodios = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/episodios" }),
  schema: z.object({
    title: z.string(),
    episode: z.number().int().positive(),
    description: z.string().max(200),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { episodios };
