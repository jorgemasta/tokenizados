const APPLE_ID = "1895926027";
const LOOKUP_URL = `https://itunes.apple.com/lookup?id=${APPLE_ID}`;

export type ITunesShow = {
  artworkUrl600?: string;
  collectionName?: string;
  artistName?: string;
  trackCount?: number;
};

type ITunesLookup = {
  resultCount: number;
  results: ITunesShow[];
};

export async function loadShow(): Promise<ITunesShow | null> {
  try {
    const res = await fetch(LOOKUP_URL, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as ITunesLookup;
    const show = data?.results?.[0];
    if (!show) throw new Error("empty results");
    return show;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(`[itunes] loadShow failed (${message}); using deterministic fallback`);
    return null;
  }
}
