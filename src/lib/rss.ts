import { XMLParser } from "fast-xml-parser";

const FEED_URL = "https://tokenizadospodcast.com/podcast.xml";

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
// cacheamos la promesa para descargar el feed una sola vez por build.
let episodesPromise: Promise<Episode[]> | null = null;

export function loadEpisodes(): Promise<Episode[]> {
  episodesPromise ??= fetchEpisodes();
  return episodesPromise;
}

export async function findEpisodeByNumber(number: number): Promise<Episode | null> {
  const episodes = await loadEpisodes();
  return episodes.find((ep) => ep.number === number) ?? null;
}

async function fetchEpisodes(): Promise<Episode[]> {
  try {
    const res = await fetch(FEED_URL, { signal: AbortSignal.timeout(5000) });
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
    console.warn(`[rss] loadEpisodes failed (${message}); rendering empty episode list`);
    return [];
  }
}

export function formatPubDate(date: Date): string {
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
