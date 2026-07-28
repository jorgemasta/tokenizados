// Genera las tarjetas de marca de cada episodio (1200x630) en tiempo de build:
// satori (JSX-like → SVG) + resvg (SVG → PNG). Misma paleta que global.css:
// fondo zinc-950, acento esmeralda, Inter + JetBrains Mono.

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const WIDTH = 1200;
const HEIGHT = 630;

const BG = "#09090b"; // zinc-950
const FG = "#fafafa"; // zinc-50
const MUTED = "#a1a1aa"; // zinc-400
const ACCENT = "#34d399"; // emerald-400, equivalente sRGB del acento oklch

type Fonts = NonNullable<Parameters<typeof satori>[1]["fonts"]>;

let fontsPromise: Promise<Fonts> | null = null;
let coverPromise: Promise<string | null> | null = null;

// satori acepta ttf/otf/woff (no woff2); @fontsource publica .woff de fallback.
async function loadFonts(): Promise<Fonts> {
  const root = process.cwd();
  const read = (pkgPath: string) => readFile(resolve(root, "node_modules", pkgPath));
  const [inter400, inter600, mono400, mono600] = await Promise.all([
    read("@fontsource/inter/files/inter-latin-400-normal.woff"),
    read("@fontsource/inter/files/inter-latin-600-normal.woff"),
    read("@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff"),
    read("@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff"),
  ]);
  return [
    { name: "Inter", data: inter400, weight: 400, style: "normal" },
    { name: "Inter", data: inter600, weight: 600, style: "normal" },
    { name: "JetBrains Mono", data: mono400, weight: 400, style: "normal" },
    { name: "JetBrains Mono", data: mono600, weight: 600, style: "normal" },
  ];
}

async function loadCoverDataUri(): Promise<string | null> {
  try {
    const buf = await readFile(resolve(process.cwd(), "public", "cover.jpg"));
    return `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

function el(type: string, style: Record<string, unknown>, children?: unknown) {
  return { type, props: { style, children } };
}

export async function renderOgCard(opts: {
  number: number;
  title: string;
  subtitle?: string;
}): Promise<Buffer> {
  const subtitle = opts.subtitle ?? "Inteligencia Artificial";
  fontsPromise ??= loadFonts();
  coverPromise ??= loadCoverDataUri();
  const [fonts, cover] = await Promise.all([fontsPromise, coverPromise]);

  const titleSize = opts.title.length > 70 ? 46 : opts.title.length > 45 ? 54 : 62;

  const tree = el(
    "div",
    {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "64px 72px",
      backgroundColor: BG,
      backgroundImage:
        "radial-gradient(circle at 85% 10%, rgba(52,211,153,0.18), transparent 55%), radial-gradient(circle at 0% 100%, rgba(52,211,153,0.08), transparent 45%)",
      color: FG,
      fontFamily: "Inter",
    },
    [
      el(
        "div",
        { display: "flex", alignItems: "center", justifyContent: "space-between" },
        [
          el(
            "div",
            {
              fontFamily: "JetBrains Mono",
              fontSize: 28,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: ACCENT,
            },
            "// Podcast"
          ),
          el(
            "div",
            {
              fontFamily: "JetBrains Mono",
              fontWeight: 600,
              fontSize: 44,
              color: ACCENT,
              padding: "6px 28px",
              borderRadius: 999,
              border: `2px solid rgba(52,211,153,0.4)`,
              backgroundColor: "rgba(52,211,153,0.08)",
            },
            `#${String(opts.number).padStart(2, "0")}`
          ),
        ]
      ),
      el(
        "div",
        {
          display: "flex",
          fontWeight: 600,
          fontSize: titleSize,
          lineHeight: 1.18,
          letterSpacing: "-0.02em",
          maxWidth: 1020,
        },
        opts.title
      ),
      el(
        "div",
        { display: "flex", alignItems: "center", justifyContent: "space-between" },
        [
          el("div", { display: "flex", alignItems: "center", gap: 24 }, [
            ...(cover
              ? [
                  {
                    type: "img",
                    props: {
                      src: cover,
                      width: 88,
                      height: 88,
                      style: { borderRadius: 18 },
                    },
                  },
                ]
              : []),
            el("div", { display: "flex", flexDirection: "column" }, [
              el(
                "div",
                { fontFamily: "JetBrains Mono", fontWeight: 600, fontSize: 34 },
                "Tokenizados"
              ),
              el("div", { fontSize: 24, color: MUTED }, subtitle),
            ]),
          ]),
          el(
            "div",
            { fontFamily: "JetBrains Mono", fontSize: 22, color: MUTED },
            "tokenizadospodcast.com"
          ),
        ]
      ),
    ]
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts,
  });

  const png = new Resvg(svg, { fitTo: { mode: "width", value: WIDTH } }).render().asPng();
  return Buffer.from(png);
}
