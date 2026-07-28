// Las etiquetas accesibles (aria-label) viven traducidas en i18n/ui.ts bajo
// las claves subscribe.<id>; aquí solo el id, nombre visible y la URL.
export const platforms = [
  {
    id: "apple",
    name: "Apple Podcasts",
    url: "https://podcasts.apple.com/es/podcast/tokenizados-noticias-de-ia-desde-canarias/id1895926027",
  },
  {
    id: "spotify",
    name: "Spotify",
    url: "https://open.spotify.com/show/3FXdNAmADKiVtEiFCROwID",
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "https://www.youtube.com/@TokenizadosIA",
  },
  {
    id: "ivoox",
    name: "iVoox",
    url: "https://www.ivoox.com/podcast-tokenizados-noticias-ia-desde-canarias_sq_f13190681_1.html",
  },
  {
    id: "rss",
    name: "RSS",
    url: "https://tokenizadospodcast.com/podcast.xml",
  },
] as const;

export type Platform = (typeof platforms)[number];
export type PlatformId = Platform["id"];
