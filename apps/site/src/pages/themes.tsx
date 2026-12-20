import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Download as DownloadIcon } from "lucide-react";
import linen from "../../../web/src/assets/theme-backdrops/linen.webp";
import nebula from "../../../web/src/assets/theme-backdrops/nebula.webp";
import risoPaper from "../../../web/src/assets/theme-backdrops/riso-paper.webp";
import synthSun from "../../../web/src/assets/theme-backdrops/synth-sun.webp";
import { THEMES_GUIDE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

interface Tokens {
  canvas: string;
  card: string;
  ink: string;
  accent: string;
  accentInk?: string;
  onAccent?: string;
  muted?: string;
  line?: string;
  glow?: string;
}

interface ThemeFile {
  id: string;
  name: string;
  description?: string;
  tags?: string[];
  light?: Tokens;
  dark?: Tokens;
  font?: { body?: string; display?: string };
  radius?: "none" | "small" | "default" | "large" | "pill";
  border?: string;
  shadow?: string;
  effects?: string[];
  backdrop?: keyof typeof BACKDROPS;
}

const FILES = import.meta.glob<ThemeFile>("../../public/themes/*.hayzen-theme.json", {
  eager: true,
  import: "default",
});
const THEMES: ReadonlyArray<ThemeFile> = Object.keys(FILES)
  .sort()
  .map((k) => FILES[k]!);

const BACKDROPS = {
  linen: { url: linen, keep: 65, blend: "multiply" },
  "riso-paper": { url: risoPaper, keep: 40, blend: "multiply" },
  "synth-sun": { url: synthSun, keep: 86, blend: "normal" },
  nebula: { url: nebula, keep: 20, blend: "normal" },
} as const;

const STACKS: Record<string, string> = {
  system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  inter: '"Inter Variable", system-ui, sans-serif',
  mono: 'ui-monospace, "Cascadia Code", "SF Mono", Menlo, Consolas, monospace',
  serif: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif',
  rounded:
    'ui-rounded, "SF Pro Rounded", Nunito, "Segoe UI Variable Display", system-ui, sans-serif',
  slab: 'Rockwell, "Rockwell Nova", "Roboto Slab", Georgia, serif',
  "retro-ui": 'Tahoma, "MS Sans Serif", Verdana, "Segoe UI", sans-serif',
  condensed:
    '"Bahnschrift SemiCondensed", "Arial Narrow", "Roboto Condensed", "Helvetica Neue", sans-serif',
  typewriter: '"American Typewriter", "Courier Prime", "Courier New", Courier, monospace',
  handwritten: '"Segoe Print", "Bradley Hand", "Comic Neue", "Patrick Hand", cursive',
  comic: '"Comic Sans MS", "Comic Neue", "Chalkboard SE", "Segoe Print", cursive',
};

const RADIUS = { none: 0, small: 4, default: 8, large: 14, pill: 16 } as const;

const BUILTIN_PALETTES = [
  { name: "Hayzen", light: "#ffffff", dark: "#000000", accent: "#f2f2f2" },
  { name: "Paper", light: "#f6f2e9", dark: "#221e19", accent: "#4537b3" },
  { name: "Grove", light: "#f5faf7", dark: "#16211d", accent: "#398a6f" },
  { name: "Ocean", light: "#f5f9fc", dark: "#151e29", accent: "#2d6ec2" },
  { name: "Ember", light: "#faf7f2", dark: "#231c17", accent: "#c76128" },
  { name: "Iris", light: "#f8f6fc", dark: "#1c1826", accent: "#6d4cc2" },
  { name: "Rosé", light: "#fcf5f7", dark: "#25181d", accent: "#b84369" },
] as const;

type ModeFilter = "all" | "dark" | "light" | "both";

function Preview({ theme }: { theme: ThemeFile }) {
  const t = (theme.dark ?? theme.light)!;
  const mode = theme.dark ? "dark" : "light";
  const muted =
    t.muted ?? `color-mix(in oklab, ${t.ink} ${mode === "dark" ? 64 : 62}%, ${t.canvas})`;
  const line = t.line ?? `color-mix(in oklab, ${t.ink} 14%, ${t.canvas})`;
  const glow = t.glow ?? t.accent;
  const r = RADIUS[theme.radius ?? "default"];
  const fx = new Set(theme.effects ?? []);
  const shadow =
    theme.shadow === "hard" || fx.has("sticker-shadow")
      ? `4px 4px 0 ${t.ink}`
      : theme.shadow === "glow"
        ? `0 0 22px -6px ${glow}`
        : theme.shadow === "soft"
          ? `0 10px 24px -14px color-mix(in srgb, ${t.ink} 45%, transparent)`
          : theme.shadow === "bevel"
            ? `inset 1px 1px 0 #fff, inset -1px -1px 0 color-mix(in srgb, ${t.ink} 45%, ${t.card})`
            : "none";
  const border =
    theme.border === "thick"
      ? `2px solid ${t.line ?? t.ink}`
      : theme.border === "dashed"
        ? `1px dashed ${line}`
        : `1px solid ${line}`;
  const b = theme.backdrop ? BACKDROPS[theme.backdrop] : null;
  const texture = fx.has("scanlines")
    ? "repeating-linear-gradient(to bottom, transparent 0 2px, rgb(0 0 0 / 0.08) 2px 3px)"
    : fx.has("ruled-paper")
      ? `repeating-linear-gradient(to bottom, transparent 0 15px, color-mix(in srgb, ${glow} 10%, transparent) 15px 16px)`
      : fx.has("blueprint-grid") || fx.has("lcd-grid")
        ? `linear-gradient(color-mix(in srgb, ${glow} 9%, transparent) 1px, transparent 1px) 0 0 / 12px 12px, linear-gradient(90deg, color-mix(in srgb, ${glow} 9%, transparent) 1px, transparent 1px) 0 0 / 12px 12px`
        : fx.has("halftone") || fx.has("dot-grid")
          ? `radial-gradient(circle, color-mix(in srgb, ${glow} 12%, transparent) 1.2px, transparent 1.6px) 0 0 / 9px 9px`
          : undefined;
  const canvas: CSSProperties = {
    backgroundColor: t.canvas,
    color: t.ink,
    fontFamily: STACKS[theme.font?.body ?? "system"],
    ...(b
      ? {
          backgroundImage: `linear-gradient(color-mix(in srgb, ${t.canvas} ${b.keep}%, transparent), color-mix(in srgb, ${t.canvas} ${b.keep}%, transparent)), url("${b.url}")`,
          backgroundSize: "auto, cover",
          backgroundBlendMode: `normal, ${b.blend}`,
        }
      : {}),
  };

  return (
    <div aria-hidden className="relative flex h-44 gap-3 overflow-hidden p-4" style={canvas}>
      {texture && (
        <span className="pointer-events-none absolute inset-0" style={{ background: texture }} />
      )}
      <span
        className="relative flex w-10 flex-col gap-1.5 p-1.5"
        style={{
          borderRadius: Math.min(r, 8),
          background: `color-mix(in oklab, ${t.ink} 6%, transparent)`,
        }}
      >
        <span className="h-1.5 rounded-full" style={{ background: t.accent }} />
        <span className="h-1.5 rounded-full opacity-50" style={{ background: muted }} />
        <span className="h-1.5 rounded-full opacity-50" style={{ background: muted }} />
        <span className="h-1.5 rounded-full opacity-50" style={{ background: muted }} />
      </span>
      <span
        className="relative flex min-w-0 flex-1 flex-col justify-between p-3"
        style={{ background: t.card, border, borderRadius: r, boxShadow: shadow }}
      >
        <span>
          <span
            className="block truncate text-[17px] font-semibold leading-tight"
            style={{
              fontFamily: STACKS[theme.font?.display ?? theme.font?.body ?? "system"],
              textShadow: fx.has("crt-glow") || fx.has("neon-glow") ? `0 0 8px ${glow}` : undefined,
            }}
          >
            Assignment 3
          </span>
          <span className="mt-1 block truncate text-[12px]" style={{ color: muted }}>
            COMP 2402 · due Fri 11:59 PM
          </span>
        </span>
        <span className="flex items-center justify-between gap-2">
          <span className="truncate text-[12px]" style={{ color: t.accentInk ?? t.accent }}>
            Worth 12%
          </span>
          <span
            className="px-2.5 py-1 text-[11.5px] font-semibold"
            style={{
              background: t.accent,
              color: t.onAccent ?? "#fff",
              borderRadius: Math.min(r, 999),
            }}
          >
            Open
          </span>
        </span>
      </span>
    </div>
  );
}

export function ThemesPage() {
  const [filter, setFilter] = useState<ModeFilter>("all");

  const filtered = THEMES.filter((t) => {
    if (filter === "both") return Boolean(t.light && t.dark);
    if (filter === "dark") return Boolean(t.dark);
    if (filter === "light") return Boolean(t.light);
    return true;
  });

  return (
    <div className="pb-20">
      <section className="pt-14 sm:pt-20">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">Themes &amp; Palettes</p>
              <h1 className="poster mt-3 text-[clamp(2.9rem,1.4rem+5.2vw,5.6rem)]">
                Same semester. <span className="text-muted-foreground">Different mood.</span>
              </h1>
              <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-muted-foreground">
                Every pack below ships inside Hayzen under{" "}
                <strong className="text-foreground">Settings → Appearance</strong> so it works
                offline. Download any{" "}
                <code className="font-mono text-[14px]">.hayzen-theme.json</code> file to share,
                tweak, or drop onto the app window. Every pack is contrast-checked automatically.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <a href={THEMES_GUIDE_URL} target="_blank" rel="noreferrer" className="btn-ghost">
                Make your own theme
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border-[1.5px] border-border bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="eyebrow">7 built-in palettes</p>
                <p className="mt-1 text-[14px] text-muted-foreground">
                  Available in both Light and Dark with Calm mode and More contrast.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {BUILTIN_PALETTES.map((p) => (
                  <li
                    key={p.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-black px-3 py-1.5 text-[13px]"
                  >
                    <span className="flex items-center">
                      <span
                        className="size-3 rounded-full border border-white/20"
                        style={{ backgroundColor: p.light }}
                      />
                      <span
                        className="-ml-1 size-3 rounded-full border border-white/20"
                        style={{ backgroundColor: p.dark }}
                      />
                      <span
                        className="-ml-1 size-3 rounded-full border border-white/20"
                        style={{ backgroundColor: p.accent }}
                      />
                    </span>
                    <span className="text-foreground/90">{p.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow">{filtered.length} downloadable theme packs</p>
            <div
              className="inline-flex rounded-xl border-[1.5px] border-border bg-surface p-1"
              role="tablist"
              aria-label="Filter themes by appearance"
            >
              {(
                [
                  { id: "all", label: "All" },
                  { id: "dark", label: "Dark" },
                  { id: "light", label: "Light" },
                  { id: "both", label: "Light + Dark" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition-colors",
                    filter === tab.id
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((theme) => (
              <li key={theme.id} className="card flex flex-col overflow-hidden">
                <Preview theme={theme} />
                <div className="flex flex-1 flex-col gap-2 border-t border-border p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-[18px] font-bold tracking-[-0.02em]">
                      {theme.name}
                    </h2>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {theme.light && theme.dark ? "light + dark" : theme.dark ? "dark" : "light"}
                    </span>
                  </div>
                  {theme.description && (
                    <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                      {theme.description}
                    </p>
                  )}
                  <div className="mt-auto pt-3">
                    <a
                      href={`/themes/${theme.id}.hayzen-theme.json`}
                      download
                      className="btn-ghost h-9 px-3.5 text-[13.5px]"
                    >
                      <DownloadIcon className="size-3.5" aria-hidden />
                      Download JSON
                      <span className="sr-only"> {theme.name}</span>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
