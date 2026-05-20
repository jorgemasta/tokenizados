// Downloads the podcast cover from the iTunes Lookup API into public/cover.jpg.
// Idempotent: leaves the existing file in place on any failure so builds stay
// deterministic even when iTunes is unreachable.

import { writeFile, mkdir, access } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const APPLE_ID = "1895926027";
const LOOKUP_URL = `https://itunes.apple.com/lookup?id=${APPLE_ID}`;
const ROOT = resolve(fileURLToPath(import.meta.url), "..", "..");
const OUT_PATH = resolve(ROOT, "public", "cover.jpg");

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  try {
    const res = await fetch(LOOKUP_URL, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`iTunes lookup HTTP ${res.status}`);
    const data = await res.json();
    const show = data?.results?.[0];
    const artworkUrl = show?.artworkUrl600?.replace("600x600bb", "1200x1200bb");
    if (!artworkUrl) throw new Error("no artworkUrl in lookup response");

    const img = await fetch(artworkUrl, { signal: AbortSignal.timeout(10000) });
    if (!img.ok) throw new Error(`artwork fetch HTTP ${img.status}`);
    const buf = Buffer.from(await img.arrayBuffer());

    await mkdir(dirname(OUT_PATH), { recursive: true });
    await writeFile(OUT_PATH, buf);
    console.log(`[fetch-cover] saved ${buf.length} bytes to ${OUT_PATH}`);
  } catch (err) {
    if (await exists(OUT_PATH)) {
      console.warn(`[fetch-cover] lookup failed (${err.message}); keeping existing public/cover.jpg`);
    } else {
      console.warn(`[fetch-cover] lookup failed (${err.message}); no fallback present, page will use favicon`);
    }
  }
}

main();
