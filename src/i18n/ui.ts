// Diccionario de cadenas de interfaz (ES/EN). El español es el idioma por
// defecto y el fallback. El contenido de los episodios vive en los .md por
// idioma; aquí solo está el "chrome" de la web.

export const languages = {
  es: "Español",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "es";

export function isLang(value: unknown): value is Lang {
  return value === "es" || value === "en";
}

export function otherLang(lang: Lang): Lang {
  return lang === "es" ? "en" : "es";
}

/**
 * Ruta pública de una página en un idioma. El español (idioma por defecto) va
 * sin prefijo — la raíz del dominio sirve siempre el español — y el inglés
 * cuelga de /en/. `path` es la ruta sin idioma, empezando por "/".
 */
export function localePath(lang: Lang, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

/**
 * Valor del parámetro de ruta `[...lang]` en getStaticPaths: `undefined` para
 * el español (URL sin prefijo) y el código de idioma para los demás.
 */
export function langParam(lang: Lang): string | undefined {
  return lang === defaultLang ? undefined : lang;
}

/** Locale BCP-47 para Intl (fechas, etc.). */
export const localeTag: Record<Lang, string> = {
  es: "es-ES",
  en: "en-US",
};

/** og:locale para Open Graph. */
export const ogLocale: Record<Lang, string> = {
  es: "es_ES",
  en: "en_US",
};

type Dict = {
  // Home
  "home.podcast": string;
  "home.subtitle": string;
  "home.metaTitle": string;
  "home.heroDescription": string;
  "home.description": string;
  "home.latestEyebrow": string;
  "home.latestHeading": string;
  "home.episode": string;
  "home.readArticle": string;
  "home.loadError": string;
  "home.listenApple": string;
  "home.previousEyebrow": string;
  "home.aboutEyebrow": string;
  "home.aboutHeading": string;
  "home.aboutP1": string;
  "home.aboutP2": string;
  "home.footerSuffix": string;
  "home.coverAlt": string;
  "home.play": string;
  // Article
  "article.back": string;
  "article.episode": string;
  "article.listenHere": string;
  "article.subscribeEyebrow": string;
  "article.subscribeText": string;
  "article.allEpisodes": string;
  // Radar page
  "radar.title": string;
  "radar.description": string;
  // Talent map (server-rendered chrome)
  "talent.mapAria": string;
  "talent.listAria": string;
  "talent.legendOrigin": string;
  "talent.legendCurrent": string;
  "talent.radar": string;
  "talent.copy": string;
  "talent.backToOverview": string;
  "talent.copyLink": string;
  "talent.hidePanel": string;
  "talent.showPanel": string;
  // Subscribe links (aria-labels)
  "subscribe.apple": string;
  "subscribe.spotify": string;
  "subscribe.youtube": string;
  "subscribe.ivoox": string;
  "subscribe.rss": string;
  // Language switch
  "lang.switchTo": string;
};

export const ui: Record<Lang, Dict> = {
  es: {
    "home.podcast": "// Podcast",
    "home.subtitle": "Inteligencia Artificial",
    "home.metaTitle": "Tokenizados - Podcast de Inteligencia Artificial",
    "home.heroDescription":
      "Conversaciones, novedades y análisis sobre inteligencia artificial, grabadas desde el archipiélago canario. Cada semana, lo que importa en IA — en español.",
    "home.description":
      "Podcast en español sobre noticias e ideas de inteligencia artificial, grabado desde las Islas Canarias.",
    "home.latestEyebrow": "// Último episodio",
    "home.latestHeading": "Escucha el más reciente",
    "home.episode": "Episodio",
    "home.readArticle": "Leer el artículo completo →",
    "home.loadError": "No se han podido cargar los episodios en este momento.",
    "home.listenApple": "Escuchar en Apple Podcasts ↗",
    "home.previousEyebrow": "// Episodios anteriores",
    "home.aboutEyebrow": "// Sobre el podcast",
    "home.aboutHeading": "Qué es Tokenizados",
    "home.aboutP1":
      "Tokenizados es un podcast en español sobre inteligencia artificial, producido desde las Islas Canarias. Cada episodio recoge las noticias, herramientas y debates más relevantes de la semana en IA, con una mirada práctica y sin humo.",
    "home.aboutP2":
      "Si trabajas en producto, ingeniería o diseño y quieres mantenerte al día sin tener que leer cien hilos al día, este es tu sitio.",
    "home.footerSuffix": "Tokenizados · Hecho con amor y gofio desde Canarias",
    "home.coverAlt": "Carátula del podcast Tokenizados",
    "home.play": "Reproducir",
    "article.back": "← Tokenizados",
    "article.episode": "Episodio",
    "article.listenHere": "// Escúchalo aquí",
    "article.subscribeEyebrow": "// Suscríbete",
    "article.subscribeText":
      "Cada semana, lo que importa en IA — en español y desde Canarias.",
    "article.allEpisodes": "← Todos los episodios",
    "radar.title": "Radar de Talento IA — Tokenizados",
    "radar.description":
      "Mapa interactivo de figuras clave de la inteligencia artificial: dónde nacieron, por qué empresas pasaron y dónde trabajan ahora. Snapshot verificado en 2026.",
    "talent.mapAria": "Mapa interactivo de talento IA",
    "talent.listAria": "Lista de perfiles de IA",
    "talent.legendOrigin": "Origen",
    "talent.legendCurrent": "Actualidad",
    "talent.radar": "// Radar",
    "talent.copy": "Copiar",
    "talent.backToOverview": "Volver a la vista general",
    "talent.copyLink": "Copiar enlace al perfil",
    "talent.hidePanel": "Ocultar panel",
    "talent.showPanel": "Mostrar panel",
    "subscribe.apple": "Escuchar en Apple Podcasts",
    "subscribe.spotify": "Escuchar en Spotify",
    "subscribe.youtube": "Ver en YouTube",
    "subscribe.ivoox": "Escuchar en iVoox",
    "subscribe.rss": "Suscribirse por RSS",
    "lang.switchTo": "English",
  },
  en: {
    "home.podcast": "// Podcast",
    "home.subtitle": "Artificial Intelligence",
    "home.metaTitle": "Tokenizados - Artificial Intelligence Podcast",
    "home.heroDescription":
      "Conversations, news and analysis about artificial intelligence, recorded from the Canary Islands. Every week, what matters in AI — now also in English.",
    "home.description":
      "Podcast about artificial intelligence news and ideas, recorded from the Canary Islands.",
    "home.latestEyebrow": "// Latest episode",
    "home.latestHeading": "Listen to the latest one",
    "home.episode": "Episode",
    "home.readArticle": "Read the full article →",
    "home.loadError": "Episodes could not be loaded right now.",
    "home.listenApple": "Listen on Apple Podcasts ↗",
    "home.previousEyebrow": "// Previous episodes",
    "home.aboutEyebrow": "// About the podcast",
    "home.aboutHeading": "What is Tokenizados",
    "home.aboutP1":
      "Tokenizados is a podcast about artificial intelligence, produced from the Canary Islands. Every episode covers the week's most relevant AI news, tools and debates, with a practical, no-hype point of view.",
    "home.aboutP2":
      "If you work in product, engineering or design and want to keep up without reading a hundred threads a day, this is your place.",
    "home.footerSuffix": "Tokenizados · Made with love and gofio in the Canary Islands",
    "home.coverAlt": "Tokenizados podcast cover art",
    "home.play": "Play",
    "article.back": "← Tokenizados",
    "article.episode": "Episode",
    "article.listenHere": "// Listen here",
    "article.subscribeEyebrow": "// Subscribe",
    "article.subscribeText":
      "Every week, what matters in AI — from the Canary Islands.",
    "article.allEpisodes": "← All episodes",
    "radar.title": "AI Talent Radar — Tokenizados",
    "radar.description":
      "Interactive map of key figures in artificial intelligence: where they were born, which companies they passed through and where they work now. Snapshot verified in 2026.",
    "talent.mapAria": "Interactive AI talent map",
    "talent.listAria": "List of AI profiles",
    "talent.legendOrigin": "Origin",
    "talent.legendCurrent": "Current",
    "talent.radar": "// Radar",
    "talent.copy": "Copy",
    "talent.backToOverview": "Back to overview",
    "talent.copyLink": "Copy link to profile",
    "talent.hidePanel": "Hide panel",
    "talent.showPanel": "Show panel",
    "subscribe.apple": "Listen on Apple Podcasts",
    "subscribe.spotify": "Listen on Spotify",
    "subscribe.youtube": "Watch on YouTube",
    "subscribe.ivoox": "Listen on iVoox",
    "subscribe.rss": "Subscribe via RSS",
    "lang.switchTo": "Español",
  },
};

export function useTranslations(lang: Lang) {
  return function t(key: keyof Dict): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

// Etiquetas para el mapa de talento renderizado en cliente (talent-map.ts).
// Se serializan y se pasan a initTalentMap; usan plantillas con {x}.
export type TalentLabels = {
  eyebrowRadar: string;
  eyebrowProfile: string;
  introTitle: string;
  introDescription: string;
  introInstructions: string;
  snapshotEyebrow: string;
  legendEyebrow: string;
  legendOrigin: string;
  legendOriginNote: string;
  legendCurrent: string;
  legendCurrentNote: string;
  backToPodcast: string;
  unitProfiles: string;
  unitCountries: string;
  unitOrgs: string;
  verifiedLower: string;
  bornWord: string;
  inWord: string;
  currentEyebrow: string;
  trajectoryEyebrow: string;
  contributionEyebrow: string;
  profilesEyebrow: string;
  sourcesEyebrow: string;
  verifiedLabel: string;
  sinceWord: string;
  presentWord: string;
  toastMapUnavailable: string;
  copied: string;
  copyError: string;
};

const talentLabels: Record<Lang, TalentLabels> = {
  es: {
    eyebrowRadar: "// Radar",
    eyebrowProfile: "// Perfil",
    introTitle: "Radar de Talento IA",
    introDescription:
      "Dónde nace, se forma y se concentra el talento que define la IA moderna.",
    introInstructions:
      "Selecciona un perfil en el rail superior o un marcador en el mapa para ver su trayectoria completa: nacimiento, empresas e instituciones por las que ha pasado, y dónde trabaja hoy.",
    snapshotEyebrow: "// Snapshot",
    legendEyebrow: "// Leyenda",
    legendOrigin: "Origen",
    legendOriginNote: "lugar de nacimiento",
    legendCurrent: "Actualidad",
    legendCurrentNote: "empleador actual",
    backToPodcast: "← Volver al podcast Tokenizados",
    unitProfiles: "perfiles",
    unitCountries: "países",
    unitOrgs: "instituciones",
    verifiedLower: "verificado",
    bornWord: "Nacido",
    inWord: "en",
    currentEyebrow: "// Actualidad",
    trajectoryEyebrow: "// Trayectoria",
    contributionEyebrow: "// Aporte",
    profilesEyebrow: "// Perfiles",
    sourcesEyebrow: "// Fuentes",
    verifiedLabel: "Verificado",
    sinceWord: "desde",
    presentWord: "actualidad",
    toastMapUnavailable: "Mapa no disponible — los perfiles siguen visibles arriba.",
    copied: "Copiado ✓",
    copyError: "Error",
  },
  en: {
    eyebrowRadar: "// Radar",
    eyebrowProfile: "// Profile",
    introTitle: "AI Talent Radar",
    introDescription:
      "Where the talent that defines modern AI is born, trained and concentrated.",
    introInstructions:
      "Select a profile in the top rail or a marker on the map to see its full path: birthplace, the companies and institutions it passed through, and where it works today.",
    snapshotEyebrow: "// Snapshot",
    legendEyebrow: "// Legend",
    legendOrigin: "Origin",
    legendOriginNote: "place of birth",
    legendCurrent: "Current",
    legendCurrentNote: "current employer",
    backToPodcast: "← Back to the Tokenizados podcast",
    unitProfiles: "profiles",
    unitCountries: "countries",
    unitOrgs: "institutions",
    verifiedLower: "verified",
    bornWord: "Born",
    inWord: "in",
    currentEyebrow: "// Current",
    trajectoryEyebrow: "// Career",
    contributionEyebrow: "// Contribution",
    profilesEyebrow: "// Profiles",
    sourcesEyebrow: "// Sources",
    verifiedLabel: "Verified",
    sinceWord: "since",
    presentWord: "present",
    toastMapUnavailable: "Map unavailable — profiles are still visible above.",
    copied: "Copied ✓",
    copyError: "Error",
  },
};

export function getTalentLabels(lang: Lang): TalentLabels {
  return talentLabels[lang];
}
