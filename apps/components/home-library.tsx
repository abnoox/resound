"use client";

import {
  defineCue,
  play,
  unlock,
  type BuiltinCue,
  type Effect,
} from "@resound/resound";
import { echo, reverb, saturate } from "@resound/resound/effects";
import { fm, noise, struck, tone } from "@resound/resound/layers";
import { ArrowUpRight, Check, Copy, Play, Volume2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PillButton } from "@/components/pill-button";
import { playCue, playSound } from "@/lib/play-sound";
import { THEMES, type SoundInfo } from "@/lib/resound";
import { cn } from "@/lib/utils";

interface HomeLibraryProps {
  featured: SoundInfo[];
  themes: string[];
  counts: { sounds: number; themes: number; cues: number };
  className?: string;
}

const DEMOS: { label: string; cue: BuiltinCue; keycap: string; hint: string }[] = [
  { label: "Tap", cue: "tap", keycap: "1", hint: "Button press" },
  { label: "Toggle", cue: "toggle", keycap: "2", hint: "Switch state" },
  { label: "Success", cue: "success", keycap: "3", hint: "Action saved" },
  { label: "Notify", cue: "notify", keycap: "4", hint: "Alert chime" },
  { label: "Open", cue: "open", keycap: "5", hint: "Dialog / menu" },
  { label: "Error", cue: "error", keycap: "6", hint: "Blocked action" },
];

const CORE_THEMES: { name: string; color: string }[] = [
  { name: "glass", color: "#3b82f6" },
  { name: "wood", color: "#b45309" },
  { name: "synth", color: "#8b5cf6" },
  { name: "minimal", color: "#64748b" },
  { name: "soft", color: "#ec4899" },
  { name: "arcade", color: "#ef4444" },
  { name: "mechanical", color: "#475569" },
  { name: "organic", color: "#10b981" },
  { name: "dreamy", color: "#6366f1" },
  { name: "scifi", color: "#06b6d4" },
];

const THEME_TITLES: Record<string, string> = Object.fromEntries(
  THEMES.map((item) => [
    item.name,
    item.name.startsWith("lumen") && !item.title.startsWith("Lumen ")
      ? `Lumen ${item.title}`
      : item.title,
  ]),
);

const THEME_DESC: Record<string, string> = Object.fromEntries(
  THEMES.map((item) => [item.name, item.description]),
);

const FRAMEWORKS = [
  { name: "React", path: "@resound/resound/react", hook: "useSound" },
  { name: "Vue", path: "@resound/resound/vue", hook: "useSound" },
  { name: "Svelte", path: "@resound/resound/svelte", hook: "sound" },
  { name: "Astro", path: "@resound/resound/astro", hook: "bindAstro" },
  { name: "Angular", path: "@resound/resound/angular", hook: "ResoundService" },
] as const;

const LAYER_DEMOS = [
  {
    name: "tone",
    detail: "Sine 520Hz",
    cue: () => defineCue({ layers: [tone({ frequency: 520, decay: 0.14, peak: 0.6 })] }),
  },
  {
    name: "fm",
    detail: "Ratio 2:1",
    cue: () => defineCue({ layers: [fm({ frequency: 380, ratio: 2, index: 3.5, decay: 0.18, peak: 0.55 })] }),
  },
  {
    name: "noise",
    detail: "Pink 2.2kHz",
    cue: () => defineCue({ layers: [noise({ color: "pink", type: "bandpass", frequency: 2200, q: 2, decay: 0.06, peak: 0.35 })] }),
  },
  {
    name: "struck",
    detail: "Glass bar",
    cue: () => defineCue({ layers: [struck({ frequency: 660, material: "glass", decay: 0.24, peak: 0.55 })] }),
  },
] as const;

const EFFECT_DEMOS = [
  {
    name: "reverb",
    detail: "0.5s room",
    effect: (): Effect => reverb({ decay: 0.55, mix: 0.35 }),
  },
  {
    name: "echo",
    detail: "140ms delay",
    effect: (): Effect => echo({ time: 0.14, feedback: 0.35, mix: 0.32 }),
  },
  {
    name: "saturate",
    detail: "Warm drive",
    effect: (): Effect => saturate({ drive: 2.4, tone: 3200 }),
  },
] as const;

export function HomeLibrary({ featured, counts, className }: HomeLibraryProps) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [toggleOn, setToggleOn] = useState(false);
  const [theme, setTheme] = useState("glass");
  const [activeCue, setActiveCue] = useState<BuiltinCue>("success");
  const [pressedCue, setPressedCue] = useState<BuiltinCue | null>(null);
  const [activeFw, setActiveFw] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeLayer, setActiveLayer] = useState<string | null>(null);
  const [enabledEffects, setEnabledEffects] = useState<string[]>(["reverb"]);

  const currentFeatured = featured[featuredIndex % Math.max(featured.length, 1)];
  const selectedDemo = DEMOS.find((d) => d.cue === activeCue) ?? DEMOS[2]!;
  const currentThemeColor = CORE_THEMES.find((t) => t.name === theme)?.color ?? "#3b82f6";

  function playDemo(cue: BuiltinCue) {
    setActiveCue(cue);
    setPressedCue(cue);
    void playCue(cue, { theme });
    setTimeout(() => setPressedCue((c) => (c === cue ? null : c)), 180);
  }

  function pickTheme(name: string) {
    setTheme(name);
    void playCue(activeCue, { theme: name });
  }

  async function previewLayer(item: (typeof LAYER_DEMOS)[number]) {
    setActiveLayer(item.name);
    await unlock();
    play(item.cue());
    setTimeout(() => setActiveLayer((c) => (c === item.name ? null : c)), 250);
  }

  async function toggleEffect(name: string) {
    const next = enabledEffects.includes(name)
      ? enabledEffects.filter((e) => e !== name)
      : [...enabledEffects, name];
    setEnabledEffects(next);
    await unlock();
    const effects = EFFECT_DEMOS.filter((e) => next.includes(e.name)).map((e) => e.effect());
    play(
      defineCue({
        layers: [tone({ frequency: 520, decay: 0.12, peak: 0.5 })],
        effects,
      }),
    );
  }

  // Keyboard shortcuts 1-6 for the tactile cue pad
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      const idx = Number(e.key) - 1;
      const demo = DEMOS[idx];
      if (demo) playDemo(demo.cue);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const doors = [
    { key: "sounds", label: "Sounds", href: "/sounds", note: "Layered cues for every interface", count: counts.sounds },
    { key: "themes", label: "Themes", href: "/themes", note: `${counts.themes} materials, matched by loudness`, count: counts.themes },
    { key: "cues", label: "Cues", href: "/docs/cues", note: "Semantic events every theme carries", count: counts.cues },
  ] as const;

  const fw = FRAMEWORKS[activeFw] ?? FRAMEWORKS[0];
  const importLine = `import { ${fw.hook} } from "${fw.path}";`;

  return (
    <section className={className}>
      <div className="mb-8 flex flex-col gap-6 md:mb-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl leading-[1.05] font-medium tracking-tight md:text-4xl">
            One library, every size.
          </h2>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">
            Synthesized UI sounds, loudness-matched themes, and semantic cues built to work together.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <PillButton size="sm" label="Get started" tone="dark" direction="right" asChild>
            <Link href="/docs" />
          </PillButton>
          <PillButton size="sm" label="Browse the sounds" tone="outline" asChild>
            <Link href="/sounds" />
          </PillButton>
        </div>
      </div>

      {/* Top 3 Catalogue Doors */}
      <nav aria-label="Library" className="mb-5 grid gap-3 sm:grid-cols-3 md:gap-4">
        {doors.map((door) => (
          <Link
            key={door.key}
            href={door.href}
            className="group flex cursor-pointer flex-col justify-between gap-6 rounded-2xl border bg-card p-5 shadow-xs transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:p-6"
          >
            <span className="flex items-center justify-between">
              <span className="text-base font-medium">{door.label}</span>
              <span className="flex size-8 items-center justify-center rounded-full border bg-background transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </span>
            <span className="flex flex-col gap-1.5">
              <span className="text-3xl leading-none font-medium tracking-tighter md:text-4xl">
                {door.count.toLocaleString("en-US")}
              </span>
              <span className="text-sm text-muted-foreground">{door.note}</span>
            </span>
          </Link>
        ))}
      </nav>

      {/* Main Tactile Showcase Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* 1. Featured Interactive Control Console */}
        {currentFeatured && (
          <article className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-xs lg:col-span-7">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: currentThemeColor }}
                />
                <span className="font-mono text-xs font-medium text-muted-foreground uppercase">
                  {currentFeatured.category}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border bg-muted/40 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                <Volume2 className="size-3" aria-hidden="true" />
                {currentFeatured.layers.join(" + ")}
              </span>
            </div>

            {/* Interactive UI Surface */}
            <div className="my-6 flex flex-col justify-between gap-6 rounded-xl border bg-muted/25 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={toggleOn}
                    aria-label={`Toggle ${currentFeatured.label}`}
                    onClick={() => {
                      setToggleOn((v) => !v);
                      void playSound(currentFeatured.name, { theme });
                    }}
                    className={cn(
                      "relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border transition-colors",
                      toggleOn
                        ? "border-foreground bg-foreground"
                        : "border-border bg-background shadow-inner",
                    )}
                  >
                    <span
                      className={cn(
                        "block size-6 rounded-full shadow-sm transition-transform duration-200",
                        toggleOn ? "translate-x-7 bg-background" : "translate-x-1 bg-foreground",
                      )}
                    />
                  </button>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {toggleOn ? "Sound active" : "Interactive preview"}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      theme: {theme} · {currentFeatured.length}s
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void playSound(currentFeatured.name, { theme })}
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-foreground bg-foreground px-4 text-xs font-medium text-background shadow-[0_2px_0_0_rgba(0,0,0,0.2)] transition-all hover:opacity-90 active:translate-y-[1px] active:shadow-none"
                >
                  <Play className="size-3.5 fill-current" aria-hidden="true" />
                  Trigger
                </button>
              </div>

              {/* Sound Selector Strip */}
              <div className="flex flex-wrap gap-1.5 border-t pt-4">
                {featured.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setFeaturedIndex(idx);
                      void playSound(item.name, { theme });
                    }}
                    className={cn(
                      "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                      idx === featuredIndex
                        ? "bg-background text-foreground shadow-xs ring-1 ring-border"
                        : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-xl font-medium tracking-tight">{currentFeatured.label}</h3>
                <p className="mt-1 truncate text-sm text-muted-foreground">
                  {currentFeatured.description}
                </p>
              </div>
              <Link
                href={`/sounds/${currentFeatured.name}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                Open
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        )}

        {/* 2. Markup & Framework Adapters */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex flex-1 flex-col justify-between rounded-2xl border bg-card p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-medium text-muted-foreground uppercase">
                Declarative
              </span>
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(`<button data-resound="success">Save</button>`);
                  setCopiedCode(true);
                  setTimeout(() => setCopiedCode(false), 1400);
                }}
                className="inline-flex cursor-pointer items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
              >
                {copiedCode ? <Check className="size-3" /> : <Copy className="size-3" />}
                {copiedCode ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="mt-3 overflow-x-auto rounded-xl border bg-muted/40 px-4 py-3 font-mono text-xs text-foreground">
              {`<button data-resound="success">Save</button>`}
            </pre>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-2xl border bg-card p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-medium text-muted-foreground uppercase">
                Adapters
              </span>
              <Link href="/docs/frameworks" className="text-xs font-medium text-muted-foreground hover:text-foreground">
                Docs →
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {FRAMEWORKS.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveFw(idx)}
                  className={cn(
                    "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                    activeFw === idx
                      ? "border-foreground bg-foreground text-background"
                      : "bg-background text-foreground hover:bg-muted/60",
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <code className="mt-3 block truncate rounded-lg bg-muted/40 px-3 py-2 font-mono text-[11px] text-muted-foreground">
              {importLine}
            </code>
          </div>
        </div>

        {/* 3. Tactile 6-Key Cue Pad */}
        <article className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-xs lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-medium text-muted-foreground uppercase">
                Cue pad · keys 1–6
              </p>
              <h3 className="mt-1 text-lg font-medium tracking-tight">
                {selectedDemo.label} <span className="text-muted-foreground">· {selectedDemo.hint}</span>
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-muted/40 px-3 py-1 font-mono text-xs">
              <span className="size-2 rounded-full" style={{ backgroundColor: currentThemeColor }} />
              {theme}
            </span>
          </div>

          <div className="my-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {DEMOS.map((item) => {
              const active = item.cue === activeCue;
              const pressed = item.cue === pressedCue;
              return (
                <button
                  key={item.cue}
                  type="button"
                  onClick={() => playDemo(item.cue)}
                  className={cn(
                    "group flex cursor-pointer flex-col justify-between gap-3 rounded-xl border p-3.5 text-left transition-all",
                    active
                      ? "border-foreground bg-foreground text-background shadow-[0_2px_0_0_rgba(0,0,0,0.2)]"
                      : "bg-background text-foreground shadow-[0_2px_0_0_var(--color-border)] hover:bg-muted/40",
                    pressed && "translate-y-[2px] shadow-none",
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        "flex size-5 items-center justify-center rounded border font-mono text-[10px]",
                        active
                          ? "border-background/30 text-background/80"
                          : "border-border bg-muted/50 text-muted-foreground",
                      )}
                    >
                      {item.keycap}
                    </span>
                    <span
                      className={cn(
                        "size-2 rounded-full transition-colors",
                        active ? "bg-emerald-400" : "bg-border",
                      )}
                    />
                  </div>
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Synthesized live in the active theme.</span>
            <Link href="/playground" className="font-medium text-foreground hover:underline">
              Open Sound Designer →
            </Link>
          </div>
        </article>

        {/* 4. Theme Material Swatches */}
        <article className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-xs lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-medium text-muted-foreground uppercase">
                Materials
              </p>
              <h3 className="mt-1 text-lg font-medium tracking-tight">
                {THEME_TITLES[theme] ?? theme}
              </h3>
            </div>
            <Link href="/themes" className="text-xs font-medium text-foreground hover:underline">
              All {counts.themes} themes →
            </Link>
          </div>

          <div className="my-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {CORE_THEMES.map((item) => {
              const active = item.name === theme;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => pickTheme(item.name)}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-medium capitalize transition-all",
                    active
                      ? "border-foreground bg-foreground text-background shadow-xs"
                      : "bg-background text-foreground hover:bg-muted/50",
                  )}
                >
                  <span
                    className="size-2.5 shrink-0 rounded-full ring-1 ring-black/10"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate">{item.name}</span>
                </button>
              );
            })}
          </div>

          <p className="truncate text-xs text-muted-foreground">
            {THEME_DESC[theme] ?? "Loudness-matched material and room space."}
          </p>
        </article>

        {/* 5. Interactive Layers & Effects */}
        <div className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-xs lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs font-medium text-muted-foreground uppercase">
                Synthesis layers
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Click a layer to audition it solo.</p>
            </div>
            <Link href="/docs/layers" className="text-xs font-medium text-muted-foreground hover:text-foreground">
              Docs →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {LAYER_DEMOS.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => void previewLayer(item)}
                className={cn(
                  "flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-all active:scale-[0.98]",
                  activeLayer === item.name
                    ? "border-foreground bg-foreground text-background"
                    : "bg-background hover:bg-muted/50",
                )}
              >
                <span className="font-mono text-xs font-semibold">{item.name}</span>
                <span
                  className={cn(
                    "mt-1 text-[11px]",
                    activeLayer === item.name ? "text-background/75" : "text-muted-foreground",
                  )}
                >
                  {item.detail}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-xs lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs font-medium text-muted-foreground uppercase">
                Effects bus
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Toggle effects to hear the wet chain.</p>
            </div>
            <Link href="/docs/effects" className="text-xs font-medium text-muted-foreground hover:text-foreground">
              Docs →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {EFFECT_DEMOS.map((item) => {
              const on = enabledEffects.includes(item.name);
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => void toggleEffect(item.name)}
                  className={cn(
                    "flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-all active:scale-[0.98]",
                    on
                      ? "border-foreground bg-foreground text-background"
                      : "bg-background hover:bg-muted/50",
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-xs font-semibold">{item.name}</span>
                    <span className={cn("size-2 rounded-full", on ? "bg-emerald-400" : "bg-border")} />
                  </div>
                  <span className={cn("mt-1 text-[11px]", on ? "text-background/75" : "text-muted-foreground")}>
                    {item.detail}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
