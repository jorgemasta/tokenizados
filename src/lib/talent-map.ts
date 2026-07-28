import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Talent, Affiliation, City } from "../data/talent";
import type { TalentLabels } from "../i18n/ui";

type InitOptions = {
  talents: Talent[];
  labels: TalentLabels;
  homeHref: string;
  containerId: string;
  listId: string;
  detailId: string;
  eyebrowId: string;
  backBtnId: string;
  shareBtnId: string;
  collapseBtnId: string;
  expandBtnId: string;
  sidebarId: string;
};

type MarkerKind = "birth" | "current";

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

type MarkerEntry = {
  talent: Talent;
  kind: MarkerKind;
  marker: L.CircleMarker;
  baseStyle: L.CircleMarkerOptions;
};

export function initTalentMap(opts: InitOptions): void {
  const container = document.getElementById(opts.containerId);
  if (!container) return;

  const labels = opts.labels;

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

  let tileErrorTimestamps: number[] = [];
  tileLayer.on("tileerror", () => {
    const now = Date.now();
    tileErrorTimestamps = [...tileErrorTimestamps, now].filter(
      (t) => now - t < TILE_ERROR_WINDOW_MS
    );
    if (tileErrorTimestamps.length === TILE_ERROR_THRESHOLD) {
      showToast(labels.toastMapUnavailable);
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

  const selectionLayer = L.layerGroup().addTo(map);
  let selectedId: string | null = null;

  const listEl = document.getElementById(opts.listId);
  const detailEl = document.getElementById(opts.detailId);
  const eyebrowEl = document.getElementById(opts.eyebrowId);
  const backBtn = document.getElementById(opts.backBtnId);
  const shareBtn = document.getElementById(opts.shareBtnId);
  const collapseBtn = document.getElementById(opts.collapseBtnId);
  const expandBtn = document.getElementById(opts.expandBtnId);
  const sidebarEl = document.getElementById(opts.sidebarId);

  const stats = computeStats(opts.talents);
  const introHtml = renderIntro(stats, labels, opts.homeHref);

  const talentById = new Map<string, Talent>(
    opts.talents.map((t) => [t.id, t])
  );

  function showIntro() {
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

    if (detailEl) detailEl.innerHTML = introHtml;
    if (eyebrowEl) eyebrowEl.textContent = labels.eyebrowRadar;
    if (backBtn) backBtn.classList.add("hidden");
    if (shareBtn) shareBtn.classList.add("hidden");

    syncUrl(null);
  }

  function selectTalent(id: string, opts2: { fromUrl?: boolean } = {}) {
    const talent = talentById.get(id);
    if (!talent) {
      if (opts2.fromUrl) syncUrl(null);
      return;
    }
    selectedId = id;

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

    if (detailEl) {
      detailEl.innerHTML = renderDetail(talent, labels);
      detailEl.scrollTop = 0;
    }
    if (eyebrowEl) eyebrowEl.textContent = labels.eyebrowProfile;
    if (backBtn) backBtn.classList.remove("hidden");
    if (shareBtn) shareBtn.classList.remove("hidden");

    if (sidebarEl) sidebarEl.classList.remove("sidebar-collapsed");

    if (!opts2.fromUrl) syncUrl(id);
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

  // List clicks (delegation)
  if (listEl) {
    listEl.addEventListener("click", (ev) => {
      const target = ev.target as HTMLElement;
      const btn = target.closest<HTMLButtonElement>("button[data-talent-id]");
      if (!btn) return;
      const id = btn.dataset.talentId;
      if (id) selectTalent(id);
    });
  }

  // Back button → intro view
  if (backBtn) backBtn.addEventListener("click", () => showIntro());

  // Share button
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const original = shareBtn.textContent ?? "";
      try {
        await navigator.clipboard.writeText(window.location.href);
        shareBtn.textContent = labels.copied;
      } catch {
        shareBtn.textContent = labels.copyError;
      }
      setTimeout(() => {
        shareBtn.textContent = original;
      }, 1500);
    });
  }

  // Sidebar collapse / expand
  if (collapseBtn && sidebarEl) {
    collapseBtn.addEventListener("click", () => {
      sidebarEl.classList.add("sidebar-collapsed");
    });
  }
  if (expandBtn && sidebarEl) {
    expandBtn.addEventListener("click", () => {
      sidebarEl.classList.remove("sidebar-collapsed");
    });
  }

  // Global Escape → back to intro (only if a profile is selected)
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && selectedId !== null) showIntro();
  });

  // Initial state: URL ?id selects that talent, else intro view (no auto-select)
  showIntro();
  const urlId = new URLSearchParams(window.location.search).get("id");
  if (urlId) {
    if (talentById.has(urlId)) {
      selectTalent(urlId, { fromUrl: true });
    } else {
      syncUrl(null);
    }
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

type Stats = {
  profiles: number;
  countries: number;
  orgs: number;
  verified: string;
};

function computeStats(talents: Talent[]): Stats {
  const countries = new Set<string>();
  const orgs = new Set<string>();
  let verified = "";
  for (const t of talents) {
    if (t.birth?.city) countries.add(t.birth.city.country);
    else if (t.birth?.country) countries.add(t.birth.country);
    countries.add(t.current.city.country);
    orgs.add(t.current.organization);
    for (const p of t.previous) orgs.add(p.organization);
    if (t.lastVerified > verified) verified = t.lastVerified;
  }
  return {
    profiles: talents.length,
    countries: countries.size,
    orgs: orgs.size,
    verified,
  };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatYears(a: Affiliation, labels: TalentLabels): string {
  if (a.startYear && a.endYear) return `${a.startYear}–${a.endYear}`;
  if (a.startYear) return `${a.startYear}–${labels.presentWord}`;
  return "";
}

function renderIntro(stats: Stats, labels: TalentLabels, homeHref: string): string {
  return `
    <div class="space-y-5">
      <header>
        <h1 class="font-mono text-2xl font-semibold tracking-tight text-zinc-50">
          ${escapeHtml(labels.introTitle)}
        </h1>
        <p class="mt-2 text-sm leading-relaxed text-zinc-300">
          ${escapeHtml(labels.introDescription)}
        </p>
      </header>

      <p class="text-sm leading-relaxed text-zinc-400">
        ${escapeHtml(labels.introInstructions)}
      </p>

      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">${escapeHtml(labels.snapshotEyebrow)}</p>
        <p class="mt-1 font-mono text-xs text-zinc-400">
          ${stats.profiles} ${escapeHtml(labels.unitProfiles)} · ${stats.countries} ${escapeHtml(labels.unitCountries)} · ${stats.orgs} ${escapeHtml(labels.unitOrgs)} · ${escapeHtml(labels.verifiedLower)} ${escapeHtml(stats.verified)}
        </p>
      </div>

      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">${escapeHtml(labels.legendEyebrow)}</p>
        <ul class="mt-2 space-y-2">
          <li class="flex items-center gap-3 text-sm text-zinc-300">
            <span class="inline-block h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-amber-400" aria-hidden="true"></span>
            <span><span class="font-medium text-amber-300">${escapeHtml(labels.legendOrigin)}</span> · ${escapeHtml(labels.legendOriginNote)}</span>
          </li>
          <li class="flex items-center gap-3 text-sm text-zinc-300">
            <span class="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true"></span>
            <span><span class="font-medium text-emerald-300">${escapeHtml(labels.legendCurrent)}</span> · ${escapeHtml(labels.legendCurrentNote)}</span>
          </li>
        </ul>
      </div>

      <div class="border-t border-white/5 pt-4">
        <p class="font-mono text-[10px] leading-relaxed text-zinc-500">
          © OpenStreetMap contributors · Tiles © CARTO
        </p>
        <p class="mt-1 font-mono text-[10px]">
          <a href="${escapeHtml(homeHref)}" class="text-emerald-300 underline-offset-4 hover:underline">${escapeHtml(labels.backToPodcast)}</a>
        </p>
      </div>
    </div>`;
}

function renderDetail(t: Talent, labels: TalentLabels): string {
  const birthCity = t.birth?.city;
  const birthLine = birthCity
    ? `${labels.bornWord}${t.birth?.year ? ` ${labels.inWord} ${t.birth.year}` : ""} ${labels.inWord} ${escapeHtml(birthCity.name)}, ${escapeHtml(birthCity.country)}.`
    : t.birth?.country
      ? `${labels.bornWord}${t.birth?.year ? ` ${labels.inWord} ${t.birth.year}` : ""} ${labels.inWord} ${escapeHtml(t.birth.country)}.`
      : "";

  const trajectory = [
    ...t.previous,
    { ...t.current, _isCurrent: true } as Affiliation & { _isCurrent: true },
  ]
    .map((aff) => {
      const isCurrent = "_isCurrent" in aff && aff._isCurrent;
      const years = formatYears(aff, labels);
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
        <h2 class="font-mono text-xl font-semibold text-zinc-50">${escapeHtml(t.name)}</h2>
        <p class="mt-1 text-sm text-zinc-400">${escapeHtml(t.nationality.join(" · "))}${birthLine ? " · " + birthLine : ""}</p>
      </header>

      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">${escapeHtml(labels.currentEyebrow)}</p>
        <p class="mt-1 text-sm text-zinc-200">
          <span class="font-medium">${escapeHtml(t.current.organization)}</span>${t.current.role ? " — " + escapeHtml(t.current.role) : ""}
          <span class="block font-mono text-xs text-zinc-500">${escapeHtml(t.current.city.name)}${t.current.startYear ? " · " + labels.sinceWord + " " + t.current.startYear : ""}</span>
        </p>
      </div>

      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">${escapeHtml(labels.trajectoryEyebrow)}</p>
        <ol class="mt-2 space-y-2">${trajectory}</ol>
      </div>

      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">${escapeHtml(labels.contributionEyebrow)}</p>
        <p class="mt-1 text-sm leading-relaxed text-zinc-300">${escapeHtml(t.contributions)}</p>
        <p class="mt-2 text-xs italic text-zinc-500">${escapeHtml(t.justification)}</p>
      </div>

      ${links ? `<div><p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">${escapeHtml(labels.profilesEyebrow)}</p><p class="mt-1 text-sm">${links}</p></div>` : ""}

      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">${escapeHtml(labels.sourcesEyebrow)}</p>
        <ul class="mt-1 space-y-1 text-xs">${sources}</ul>
        <p class="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">${escapeHtml(labels.verifiedLabel)}: ${escapeHtml(t.lastVerified)}</p>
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
