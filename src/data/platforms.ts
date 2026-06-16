export const platforms = [
  {
    id: "apple",
    name: "Apple Podcasts",
    url: "https://podcasts.apple.com/es/podcast/tokenizados-noticias-de-ia-desde-canarias/id1895926027",
    label: "Escuchar en Apple Podcasts",
  },
  {
    id: "spotify",
    name: "Spotify",
    url: "https://open.spotify.com/show/3FXdNAmADKiVtEiFCROwID",
    label: "Escuchar en Spotify",
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "https://www.youtube.com/@TokenizadosIA",
    label: "Ver en YouTube",
  },
  {
    id: "rss",
    name: "RSS",
    url: "https://tokenizadospodcast.com/podcast.xml",
    label: "Suscribirse por RSS",
  },
] as const;

export type Platform = (typeof platforms)[number];
export type PlatformId = Platform["id"];
