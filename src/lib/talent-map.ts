import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Talent, Affiliation, City } from "../data/talent";

type InitOptions = {
  talents: Talent[];
  containerId: string;
  listId: string;
  detailId: string;
  detailWrapId?: string;
  clearBtnId: string;
  shareBtnId: string;
  defaultId: string;
};

const EMERALD = "#34d399";
const EMERALD_BRIGHT = "#6ee7b7";
const AMBER = "#fbbf24";
const AMBER_BRIGHT = "#fcd34d";
const DIM_OPACITY = 0.25;

const COLOR_FOR_KIND: Record<MarkerKind, { base: string; bright: string }> = {
  birth: { base: AMBER, bright: AMBER_BRIGHT },
  current: { base: EMERALD, bright: EMERALD_BRIGHT },
};

const JITTER_RADIUS_DEG = 0.18;
const TILE_ERROR_THRESHOLD = 3;
const TILE_ERROR_WINDOW_MS = 5000;

const reduceMotion =
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;

type MarkerKind = "birth" | "current";

type MarkerEntry = {
  talent: Talent;
  kind: MarkerKind;
  marker: L.CircleMarker;
  baseStyle: L.CircleMarkerOptions;
};

export function initTalentMap(opts: InitOptions): void {
  const container = document.getElementById(opts.containerId);
  if (!container) return;

  const map = L.map(container, {
    worldCopyJump: true,
    zoomControl: false,
    attributionControl: true,
    minZoom: 2,
    maxZoom: 10,
  }).setView([35, 5], 2);

  L.control.zoom({ position: "bottomleft" }).addTo(map);

  const tileLayer = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    {
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 19,
    }
  ).addTo(map);

  // Tile error toast (after threshold within window)
  let tileErrorTimestamps: number[] = [];
  tileLayer.on("tileerror", () => {
    const now = Date.now();
    tileErrorTimestamps = [...tileErrorTimestamps, now].filter(
      (t) => now - t < TILE_ERROR_WINDOW_MS
    );
    if (tileErrorTimestamps.length === TILE_ERROR_THRESHOLD) {
      showToast("Mapa no disponible — los perfiles siguen visibles abajo.");
    }
  });

  const markerEntries: MarkerEntry[] = [];
  const occupied = new Map<string, number>();

  const placeMarker = (talent: Talent, kind: MarkerKind, city: City) => {
    const key = `${city.lat.toFixed(3)},${city.lon.toFixed(3)}|${kind}`;
    const count = occupied.get(key) ?? 0;
    occupied.set(key, count + 1);
    let [lat, lon] = [city.lat, city.lon];
    if (count > 0) {
      const angle = (count * Math.PI * 2) / 6;
      lat += JITTER_RADIUS_DEG * Math.sin(angle);
      lon += JITTER_RADIUS_DEG * Math.cos(angle);
    }
    const palette = COLOR_FOR_KIND[kind];
    const baseStyle: L.CircleMarkerOptions =
      kind === "current"
        ? {
            radius: 7,
            color: palette.base,
            weight: 2,
            fillColor: palette.base,
            fillOpacity: 0.85,
            opacity: 1,
          }
        : {
            radius: 6,
            color: palette.base,
            weight: 2.5,
            fillColor: "transparent",
            fillOpacity: 0,
            opacity: 1,
          };
    const marker = L.circleMarker([lat, lon], baseStyle).addTo(map);
    marker.on("click", () => selectTalent(talent.id));
    markerEntries.push({ talent, kind, marker, baseStyle });
  };

  for (const t of opts.talents) {
    if (t.birth?.city) placeMarker(t, "birth", t.birth.city);
    placeMarker(t, "current", t.current.city);
  }

  // Selection state
  const selectionLayer = L.layerGroup().addTo(map);
  let selectedId: string | null = null;

  const listEl = document.getElementById(opts.listId);
  const detailEl = document.getElementById(opts.detailId);
  const detailWrapEl = opts.detailWrapId
    ? document.getElementById(opts.detailWrapId)
    : null;
  const clearBtn = document.getElementById(opts.clearBtnId);
  const shareBtn = document.getElementById(opts.shareBtnId);

  // Start hidden — initial selectTalent will reveal it
  if (detailWrapEl) detailWrapEl.classList.add("talent-detail-hidden");

  const talentById = new Map<string, Talent>(
    opts.talents.map((t) => [t.id, t])
  );

  function selectTalent(id: string, opts2: { fromUrl?: boolean } = {}) {
    const talent = talentById.get(id);
    if (!talent) {
      // Unknown id from URL: silently clear param
      if (opts2.fromUrl) syncUrl(null);
      return;
    }
    selectedId = id;

    // Update list items + scroll selected into view (horizontal rail)
    if (listEl) {
      const buttons = listEl.querySelectorAll<HTMLButtonElement>("button[data-talent-id]");
      buttons.forEach((btn) => {
        const isSelected = btn.dataset.talentId === id;
        btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
        btn.classList.toggle("is-selected", isSelected);
        if (isSelected) {
          btn.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "nearest",
            inline: "center",
          });
        }
      });
    }

    // Update marker emphasis
    for (const entry of markerEntries) {
      const isSelected = entry.talent.id === id;
      if (isSelected) {
        const palette = COLOR_FOR_KIND[entry.kind];
        entry.marker.setStyle({
          ...entry.baseStyle,
          radius: (entry.baseStyle.radius ?? 7) + 2,
          color: palette.bright,
          weight: 3,
          opacity: 1,
          fillOpacity:
            entry.kind === "current" ? 1 : (entry.baseStyle.fillOpacity ?? 0),
        });
        entry.marker.bringToFront();
      } else {
        entry.marker.setStyle({
          ...entry.baseStyle,
          opacity: DIM_OPACITY,
          fillOpacity: (entry.baseStyle.fillOpacity ?? 0) * DIM_OPACITY,
        });
      }
    }

    // Draw trajectory
    selectionLayer.clearLayers();
    const waypoints = buildWaypoints(talent);
    if (waypoints.length >= 2) {
      const polyline = L.polyline(waypoints, {
        color: EMERALD,
        weight: 2.5,
        opacity: 0.8,
        dashArray: "6 4",
        lineCap: "round",
      });
      selectionLayer.addLayer(polyline);

      // Endpoint emphasis (last point arrow-ish)
      const last = waypoints[waypoints.length - 1];
      const arrow = L.circleMarker(last, {
        radius: 4,
        color: EMERALD_BRIGHT,
        weight: 2,
        fillColor: EMERALD_BRIGHT,
        fillOpacity: 1,
      });
      selectionLayer.addLayer(arrow);

      const bounds = L.latLngBounds(waypoints).pad(0.4);
      map.fitBounds(bounds, { animate: !reduceMotion, maxZoom: 5 });
    }

    // Update detail panel + reveal card
    if (detailEl) detailEl.innerHTML = renderDetail(talent);
    if (detailWrapEl) detailWrapEl.classList.remove("talent-detail-hidden");

    // Sync URL (skip replaceState if loaded from URL to preserve back history)
    if (!opts2.fromUrl) syncUrl(id);
  }

  function clearSelection() {
    selectedId = null;

    if (listEl) {
      listEl.querySelectorAll<HTMLButtonElement>("button[data-talent-id]").forEach(
        (btn) => {
          btn.setAttribute("aria-pressed", "false");
          btn.classList.remove("is-selected");
        }
      );
    }

    for (const entry of markerEntries) {
      entry.marker.setStyle({
        ...entry.baseStyle,
        opacity: 1,
        fillOpacity: entry.baseStyle.fillOpacity ?? 0,
      });
    }

    selectionLayer.clearLayers();

    if (detailEl) detailEl.innerHTML = renderEmptyDetail();
    if (detailWrapEl) detailWrapEl.classList.add("talent-detail-hidden");

    syncUrl(null);
  }

  function syncUrl(id: string | null) {
    const url = new URL(window.location.href);
    if (id) {
      url.searchParams.set("id", id);
    } else {
      url.searchParams.delete("id");
    }
    window.history.replaceState({}, "", url.toString());
  }

  // Wire list clicks (delegation)
  if (listEl) {
    listEl.addEventListener("click", (ev) => {
      const target = ev.target as HTMLElement;
      const btn = target.closest<HTMLButtonElement>("button[data-talent-id]");
      if (!btn) return;
      const id = btn.dataset.talentId;
      if (id) selectTalent(id);
    });
  }

  // Wire clear button
  if (clearBtn) clearBtn.addEventListener("click", () => clearSelection());

  // Wire share button
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const text = shareBtn.textContent ?? "";
      try {
        await navigator.clipboard.writeText(window.location.href);
        shareBtn.textContent = "Enlace copiado ✓";
      } catch {
        shareBtn.textContent = "No se pudo copiar";
      }
      setTimeout(() => {
        shareBtn.textContent = text;
      }, 1500);
    });
  }

  // Global Escape clears selection
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && selectedId !== null) clearSelection();
  });

  // Initial selection: URL ?id wins; else default
  const urlId = new URLSearchParams(window.location.search).get("id");
  if (urlId && talentById.has(urlId)) {
    selectTalent(urlId, { fromUrl: true });
  } else {
    if (urlId) syncUrl(null); // bad slug: clean URL
    selectTalent(opts.defaultId, { fromUrl: true });
  }
}

function buildWaypoints(talent: Talent): [number, number][] {
  const cities: City[] = [];
  if (talent.birth?.city) cities.push(talent.birth.city);
  for (const aff of talent.previous) cities.push(aff.city);
  cities.push(talent.current.city);

  const dedup: [number, number][] = [];
  let prevKey = "";
  for (const c of cities) {
    const key = `${c.lat.toFixed(3)},${c.lon.toFixed(3)}`;
    if (key !== prevKey) {
      dedup.push([c.lat, c.lon]);
      prevKey = key;
    }
  }
  return dedup;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatYears(a: Affiliation): string {
  if (a.startYear && a.endYear) return `${a.startYear}–${a.endYear}`;
  if (a.startYear) return `${a.startYear}–actualidad`;
  return "";
}

function renderEmptyDetail(): string {
  return `
    <p class="text-sm text-zinc-400">
      Selecciona un perfil para ver su trayectoria. O comparte
      <code class="font-mono text-emerald-300">/radar-ia?id=&lt;slug&gt;</code>
      para enlazar directamente a uno.
    </p>`;
}

function renderDetail(t: Talent): string {
  const birthLine = t.birth?.city
    ? `Nacido${t.birth.year ? ` en ${t.birth.year}` : ""} en ${escapeHtml(t.birth.city.name)}, ${escapeHtml(t.birth.city.country)}.`
    : t.birth?.country
      ? `Nacido${t.birth.year ? ` en ${t.birth.year}` : ""} en ${escapeHtml(t.birth.country)}.`
      : "";

  const trajectory = [
    ...t.previous,
    { ...t.current, _isCurrent: true } as Affiliation & { _isCurrent: true },
  ]
    .map((aff) => {
      const isCurrent = "_isCurrent" in aff && aff._isCurrent;
      const years = formatYears(aff);
      const role = aff.role ? ` — ${escapeHtml(aff.role)}` : "";
      const dot = isCurrent
        ? '<span class="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400"></span>'
        : '<span class="mr-2 inline-block h-2 w-2 rounded-full ring-1 ring-emerald-400"></span>';
      return `
        <li class="flex gap-3 text-sm text-zinc-300">
          <span class="mt-1.5 flex-shrink-0">${dot}</span>
          <span>
            <span class="font-medium text-zinc-100">${escapeHtml(aff.organization)}</span>${role}
            <span class="block font-mono text-xs text-zinc-500">${escapeHtml(aff.city.name)} · ${years}</span>
          </span>
        </li>`;
    })
    .join("");

  const links = t.links
    .map(
      (l) =>
        `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="text-emerald-300 underline-offset-4 hover:underline">${escapeHtml(l.type)}</a>`
    )
    .join(' <span class="text-zinc-600">·</span> ');

  const sources = t.sources
    .map(
      (s) =>
        `<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="text-zinc-400 underline-offset-4 hover:text-emerald-300 hover:underline">${escapeHtml(s.label)} ↗</a></li>`
    )
    .join("");

  return `
    <div class="space-y-5">
      <header>
        <h3 class="font-mono text-xl font-semibold text-zinc-50">${escapeHtml(t.name)}</h3>
        <p class="mt-1 text-sm text-zinc-400">${escapeHtml(t.nationality.join(" · "))}${birthLine ? " · " + birthLine : ""}</p>
      </header>

      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">// Actualidad</p>
        <p class="mt-1 text-sm text-zinc-200">
          <span class="font-medium">${escapeHtml(t.current.organization)}</span>${t.current.role ? " — " + escapeHtml(t.current.role) : ""}
          <span class="block font-mono text-xs text-zinc-500">${escapeHtml(t.current.city.name)}${t.current.startYear ? " · desde " + t.current.startYear : ""}</span>
        </p>
      </div>

      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">// Trayectoria</p>
        <ol class="mt-2 space-y-2">${trajectory}</ol>
      </div>

      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">// Aporte</p>
        <p class="mt-1 text-sm leading-relaxed text-zinc-300">${escapeHtml(t.contributions)}</p>
        <p class="mt-2 text-xs italic text-zinc-500">${escapeHtml(t.justification)}</p>
      </div>

      ${links ? `<div><p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">// Perfiles</p><p class="mt-1 text-sm">${links}</p></div>` : ""}

      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">// Fuentes</p>
        <ul class="mt-1 space-y-1 text-xs">${sources}</ul>
        <p class="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Verificado: ${escapeHtml(t.lastVerified)}</p>
      </div>
    </div>`;
}

function showToast(message: string): void {
  const existing = document.getElementById("talent-map-toast");
  if (existing) existing.remove();
  const el = document.createElement("div");
  el.id = "talent-map-toast";
  el.textContent = message;
  el.className =
    "pointer-events-none fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 rounded-xl bg-zinc-900/95 px-4 py-2 font-mono text-xs text-zinc-200 ring-1 ring-white/10 shadow-glow";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 5000);
}
