import { XMLParser } from "fast-xml-parser";
import type { Lang } from "../i18n/ui";

const FEED_URL = "https://tokenizadospodcast.com/podcast.xml";
// Feed con el audio doblado al inglés. Solo contiene los episodios que ya
// tienen doblaje; el resto cae al audio español (ver loadEpisodes).
const FEED_URL_EN = "https://tokenizadospodcast.com/podcast-en.xml";

export type Episode = {
  id: string;
  number: number | null;
  title: string;
  descriptionHtml: string;
  descriptionText: string;
  pubDate: Date;
  audioUrl: string;
  audioType: string;
  durationSeconds: number | null;
  durationLabel: string | null;
};

type RawItem = {
  title?: string;
  description?: string;
  guid?: string | { "#text": string };
  pubDate?: string;
  enclosure?: { "@_url"?: string; "@_type"?: string };
  "itunes:duration"?: string;
  "itunes:episode"?: string | number;
};

function unwrap(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) return value.map(unwrap).join("");
  if (typeof value === "object" && "#text" in value) {
    return unwrap((value as { "#text": unknown })["#text"]);
  }
  return "";
}

function parseDuration(raw: string | undefined): { seconds: number | null; label: string | null } {
  if (!raw) return { seconds: null, label: null };
  const parts = raw.split(":").map((p) => parseInt(p, 10));
  if (parts.some((n) => Number.isNaN(n))) return { seconds: null, label: null };

  let seconds: number;
  if (parts.length === 3) {
    seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
  } else if (parts.length === 2) {
    seconds = parts[0] * 60 + parts[1];
  } else if (parts.length === 1) {
    seconds = parts[0];
  } else {
    return { seconds: null, label: null };
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const label = hours > 0 ? `${hours} h ${minutes} min` : `${minutes} min`;
  return { seconds, label };
}

function stripHtml(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeItem(raw: RawItem): Episode | null {
  const audioUrl = raw.enclosure?.["@_url"];
  if (!audioUrl) return null;

  const title = unwrap(raw.title).trim();
  const descriptionHtml = unwrap(raw.description);
  const descriptionText = stripHtml(descriptionHtml);
  const pubDateStr = unwrap(raw.pubDate);
  const pubDate = pubDateStr ? new Date(pubDateStr) : new Date(NaN);
  const guid = typeof raw.guid === "string" ? raw.guid : (raw.guid?.["#text"] ?? audioUrl);
  const { seconds, label } = parseDuration(raw["itunes:duration"]);
  const epNum =
    typeof raw["itunes:episode"] === "number"
      ? raw["itunes:episode"]
      : parseInt(String(raw["itunes:episode"] ?? ""), 10);

  return {
    id: guid,
    number: Number.isFinite(epNum) ? epNum : null,
    title,
    descriptionHtml,
    descriptionText,
    pubDate,
    audioUrl,
    audioType: raw.enclosure?.["@_type"] ?? "audio/mpeg",
    durationSeconds: seconds,
    durationLabel: label,
  };
}

// El build estático llama a loadEpisodes desde cada página de episodio;
// cacheamos la promesa por feed para descargar cada uno una sola vez por build.
const feedCache = new Map<string, Promise<Episode[]>>();

function loadFeed(url: string): Promise<Episode[]> {
  let p = feedCache.get(url);
  if (!p) {
    p = fetchEpisodes(url);
    feedCache.set(url, p);
  }
  return p;
}

/**
 * Episodios para el idioma indicado. El feed español es la fuente de verdad de
 * qué episodios existen y de sus metadatos; para inglés superponemos el audio
 * doblado (URL, tipo y duración) cuando el episodio ya está en podcast-en.xml,
 * cayendo al audio español si todavía no tiene doblaje.
 */
export async function loadEpisodes(lang: Lang = "es"): Promise<Episode[]> {
  const base = await loadFeed(FEED_URL);
  if (lang !== "en") return base;
  const en = await loadFeed(FEED_URL_EN);
  const enByNumber = new Map(en.filter((e) => e.number != null).map((e) => [e.number, e]));
  return base.map((ep) => {
    const dub = ep.number != null ? enByNumber.get(ep.number) : undefined;
    return dub
      ? {
          ...ep,
          audioUrl: dub.audioUrl,
          audioType: dub.audioType,
          durationSeconds: dub.durationSeconds,
          durationLabel: dub.durationLabel,
        }
      : ep;
  });
}

export async function findEpisodeByNumber(
  number: number,
  lang: Lang = "es"
): Promise<Episode | null> {
  const episodes = await loadEpisodes(lang);
  return episodes.find((ep) => ep.number === number) ?? null;
}

async function fetchEpisodes(feedUrl: string): Promise<Episode[]> {
  try {
    const res = await fetch(feedUrl, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();

    const parser = new XMLParser({
      ignoreAttributes: false,
      cdataPropName: "#text",
      trimValues: true,
    });
    const parsed = parser.parse(xml);
    const items = parsed?.rss?.channel?.item;
    const rawList: RawItem[] = Array.isArray(items) ? items : items ? [items] : [];

    return rawList
      .map(normalizeItem)
      .filter((ep): ep is Episode => ep !== null)
      .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(`[rss] fetch failed for ${feedUrl} (${message}); rendering empty episode list`);
    return [];
  }
}

export function formatPubDate(date: Date, locale = "es-ES"): string {
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
