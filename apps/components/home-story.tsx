"use client";

import { defineCue, play, unlock } from "@resound/resound";
import { hall } from "@resound/resound/effects";
import { fm, noise, struck } from "@resound/resound/layers";
import { ArrowUpRight, Play } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { PillButton } from "@/components/pill-button";
import { playCue } from "@/lib/play-sound";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Shared bits for the dark code panels                                */
/* ------------------------------------------------------------------ */

function K({ children }: { children: ReactNode }) {
  return <span className="text-[#c792ea]">{children}</span>;
}
function F({ children }: { children: ReactNode }) {
  return <span className="text-[#82aaff]">{children}</span>;
}
function S({ children }: { children: ReactNode }) {
  return <span className="text-[#c3e88d]">{children}</span>;
}
function N({ children }: { children: ReactNode }) {
  return <span className="text-[#f78c6c]">{children}</span>;
}
function A({ children }: { children: ReactNode }) {
  return <span className="text-[#ffcb6b]">{children}</span>;
}
function D({ children }: { children: ReactNode }) {
  return <span className="text-white/35">{children}</span>;
}
function W({ children }: { children: ReactNode }) {
  return <span className="text-white/55">{children}</span>;
}

function CodePanel({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10] text-white shadow-[0_24px_60px_-38px_rgba(0,0,0,0.65)]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-[11px] text-white/40">{label}</span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-white/15" />
          <span className="size-1.5 rounded-full bg-white/15" />
          <span className="size-1.5 rounded-full bg-white/25" />
        </span>
      </div>
      <pre className="min-h-[9.5rem] overflow-x-auto p-5 font-mono text-[12.5px] leading-6">{children}</pre>
    </div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-foreground" />
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* 1. How it works: three connected steps                              */
/* ------------------------------------------------------------------ */

const STEPS: { title: string; copy: string; label: string; code: ReactNode }[] = [
  {
    title: "Install once",
    copy: "One small package. No audio files and no runtime dependencies.",
    label: "terminal",
    code: (
      <>
        <span className="block">
          <D>$</D> <span className="text-white/90">bun add @resound/resound</span>
        </span>
        <span className="block">
          <D># or npm install, pnpm add, yarn add</D>
        </span>
        <span className="block pt-3">
          <span
            aria-hidden="true"
            className="inline-block h-4 w-1.5 translate-y-[3px] animate-pulse rounded-[1px] bg-white/70"
          />
        </span>
      </>
    ),
  },
  {
    title: "Add one attribute",
    copy: "Put data-resound on the buttons, inputs and selects you already have.",
    label: "index.html",
    code: (
      <>
        <span className="block">
          <W>{"<"}</W>
          <F>button</F> <A>data-resound</A>
          <W>=</W>
          <S>{'"success"'}</S>
          <W>{">"}</W>Save
          <W>{"</"}</W>
          <F>button</F>
          <W>{">"}</W>
        </span>
        <span className="block">
          <W>{"<"}</W>
          <F>input</F> <A>data-resound</A> <A>placeholder</A>
          <W>=</W>
          <S>{'"Search"'}</S> <W>{"/>"}</W>
        </span>
        <span className="block pt-3">
          <K>import</K> <W>{"{ "}</W>
          <F>bind</F>
          <W>{" }"}</W> <K>from</K> <S>{'"@resound/resound"'}</S>
          <W>;</W>
        </span>
        <span className="block">
          <F>bind</F>
          <W>();</W>
        </span>
      </>
    ),
  },
  {
    title: "Or call it from code",
    copy: "Play any cue or library sound with options for theme, emphasis and pitch.",
    label: "app.tsx",
    code: (
      <>
        <span className="block">
          <K>import</K> <W>{"{ "}</W>
          <F>play</F>
          <W>{" }"}</W> <K>from</K> <S>{'"@resound/resound"'}</S>
          <W>;</W>
        </span>
        <span className="block">{""}</span>
        <span className="block">
          <F>play</F>
          <W>(</W>
          <S>{'"success"'}</S>
          <W>, {"{"}</W>
        </span>
        <span className="block pl-4">
          <A>theme</A>
          <W>: </W>
          <S>{'"wood"'}</S>
          <W>,</W>
        </span>
        <span className="block pl-4">
          <A>emphasis</A>
          <W>: </W>
          <S>{'"strong"'}</S>
          <W>,</W>
        </span>
        <span className="block">
          <W>{"});"}</W>
        </span>
      </>
    ),
  },
];

export function HomeFlow() {
  return (
    <section className="border-t py-16 md:py-24" aria-labelledby="home-flow-heading">
      <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <Eyebrow>How it works</Eyebrow>
          <h2
            id="home-flow-heading"
            className="mt-3 text-3xl leading-[1.05] font-medium tracking-tight text-balance md:text-4xl"
          >
            Sound in three steps.
          </h2>
        </div>
        <p className="max-w-sm text-base leading-7 text-muted-foreground md:text-lg">
          One package, one attribute, one call. Start with the markup you already have.
        </p>
      </div>

      <ol className="relative grid gap-10 lg:grid-cols-3 lg:gap-6">
        <span
          aria-hidden="true"
          className="absolute top-[7px] right-0 left-0 hidden h-px bg-gradient-to-r from-border via-border to-transparent lg:block"
        />
        {STEPS.map((step, index) => (
          <li key={step.title} className="relative flex min-w-0 flex-col">
            <div className="flex items-center gap-3">
              <span className="flex size-3.5 items-center justify-center rounded-full border border-foreground/30 bg-background">
                <span className="size-1.5 rounded-full bg-foreground" />
              </span>
              <span className="font-mono text-xs tracking-widest text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 text-xl font-medium tracking-tight md:text-2xl">{step.title}</h3>
            <p className="mt-2 min-h-12 max-w-sm text-sm leading-6 text-muted-foreground md:text-base">
              {step.copy}
            </p>
            <CodePanel label={step.label} className="mt-6 flex-1">
              {step.code}
            </CodePanel>
          </li>
        ))}
      </ol>

      <div className="mt-10 md:mt-12">
        <PillButton size="sm" tone="outline" asChild label="Read the quick start">
          <Link href="/docs" />
        </PillButton>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Anatomy: cue and theme picker with a live voice board            */
/* ------------------------------------------------------------------ */

type DemoCue = "tap" | "toggle" | "open" | "success" | "notify" | "error" | "loading";

interface CueAnatomy {
  name: DemoCue;
  label: string;
  use: string;
  layers: { kind: string; role: string }[];
}

const ANATOMY: CueAnatomy[] = [
  {
    name: "tap",
    label: "Tap",
    use: "Buttons, links and presses",
    layers: [
      { kind: "noise", role: "Air as the finger lands" },
      { kind: "struck", role: "The knock of the contact" },
      { kind: "tone", role: "A short body that gives it pitch" },
    ],
  },
  {
    name: "toggle",
    label: "Toggle",
    use: "Switches and checkboxes",
    layers: [
      { kind: "struck", role: "A firm detent at the flip" },
      { kind: "tone", role: "Clean on and off state" },
    ],
  },
  {
    name: "open",
    label: "Open",
    use: "Panels, menus and dialogs",
    layers: [
      { kind: "noise", role: "A soft whoosh of the reveal" },
      { kind: "fm", role: "Shine that lifts the mood" },
      { kind: "tone", role: "A rising sweep" },
    ],
  },
  {
    name: "success",
    label: "Success",
    use: "Saved and completed actions",
    layers: [
      { kind: "tone", role: "A bright, settled chord" },
      { kind: "fm", role: "A bell on top" },
      { kind: "struck", role: "A sparkle that rings out" },
      { kind: "noise", role: "A bright tail into the room" },
    ],
  },
  {
    name: "notify",
    label: "Notify",
    use: "Messages and alerts",
    layers: [
      { kind: "fm", role: "A two-note bell ping" },
      { kind: "tone", role: "A warm body under it" },
      { kind: "struck", role: "A small glint" },
    ],
  },
  {
    name: "error",
    label: "Error",
    use: "Blocked and failed actions",
    layers: [
      { kind: "tone", role: "A low, dry pulse" },
      { kind: "fm", role: "A slight edge that reads as a no" },
      { kind: "struck", role: "A dull knock with no ring" },
    ],
  },
  {
    name: "loading",
    label: "Loading",
    use: "Held while work runs",
    layers: [
      { kind: "tone", role: "A held hum that can ring" },
      { kind: "fm", role: "A slow drift on top" },
      { kind: "noise", role: "Soft air underneath" },
    ],
  },
];

const DEMO_THEMES = ["glass", "wood", "synth", "dreamy"] as const;
type DemoTheme = (typeof DEMO_THEMES)[number];

/** A steady, repeatable waveform for the voice board (same on server and client). */
function wave(seed: number, count = 46) {
  return Array.from({ length: count }, (_, index) => {
    const a = Math.sin(index * 0.52 + seed * 1.3);
    const b = Math.cos(index * 0.23 + seed * 0.7);
    const envelope = Math.sin((Math.PI * (index + 1)) / (count + 1));
    return Math.round(16 + 80 * envelope * Math.abs(a * 0.65 + b * 0.35));
  });
}

export function HomeAnatomy() {
  const [cue, setCue] = useState<CueAnatomy>(ANATOMY[3]!);
  const [theme, setTheme] = useState<DemoTheme>("glass");
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const listen = () => {
    setPlaying(true);
    void playCue(cue.name, { theme }).catch(() => setPlaying(false));
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPlaying(false), 800);
  };

  const cueIndex = ANATOMY.findIndex((item) => item.name === cue.name);
  const themeIndex = DEMO_THEMES.indexOf(theme);
  const bars = wave(cueIndex * 7 + themeIndex * 3 + 1);

  return (
    <section className="border-t py-16 md:py-24" aria-labelledby="home-anatomy-heading">
      <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <Eyebrow>Anatomy</Eyebrow>
          <h2
            id="home-anatomy-heading"
            className="mt-3 text-3xl leading-[1.05] font-medium tracking-tight text-balance md:text-4xl"
          >
            Inside every sound.
          </h2>
        </div>
        <p className="max-w-sm text-base leading-7 text-muted-foreground md:text-lg">
          A cue is not one recording. Each theme builds the same cue from its own layers, so the
          material changes while the loudness stays the same.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-muted/40 p-2 md:p-2.5">
        <div className="grid overflow-hidden rounded-[1.15rem] bg-background lg:grid-cols-[1.02fr_0.98fr]">
          <div className="flex flex-col gap-7 p-6 md:p-9">
            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {cue.use}
              </p>
              <h3 className="mt-2 text-2xl font-medium tracking-tight md:text-3xl">
                Built from layers, not samples.
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground md:text-base">
                Tones, FM voices, filtered noise and struck objects stack into one cue. Pick a cue
                and a theme, then press play.
              </p>
            </div>

            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Cue
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {ANATOMY.map((item) => {
                  const active = item.name === cue.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCue(item)}
                      className={cn(
                        "cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium capitalize transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                        active
                          ? "bg-foreground text-background"
                          : "bg-muted text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Theme
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {DEMO_THEMES.map((name) => {
                  const active = name === theme;
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTheme(name)}
                      className={cn(
                        "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium capitalize transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                        active
                          ? "border-foreground bg-foreground/5 text-foreground"
                          : "border-border text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={listen}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition hover:bg-foreground/90 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <Play className={cn("size-3.5 fill-current", playing && "animate-pulse")} aria-hidden="true" />
                {playing ? "Playing…" : "Play this sound"}
              </button>
              <Link
                href="/docs/cues"
                className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                All eleven cues
                <ArrowUpRight
                  className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="relative isolate m-2 flex flex-col overflow-hidden rounded-2xl bg-[#0b0c10] p-6 text-white md:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_80%_at_15%_0%,rgba(122,166,232,0.24),transparent_70%),radial-gradient(60%_70%_at_100%_100%,rgba(247,203,180,0.16),transparent_70%)]"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
                Voice board
              </span>
              <span className="font-mono text-[11px] text-white/45">
                {cue.name} · {theme}
              </span>
            </div>

            <div key={`${cue.name}-${theme}`} className="animate-[hero-rise_0.5s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none">
              {/* Waveform */}
              <div className="mt-6 flex h-24 items-center gap-[3px]" aria-hidden="true">
                {bars.map((height, index) => (
                  <span
                    key={index}
                    style={{
                      height: `${height}%`,
                      animationDelay: playing ? `${index * 14}ms` : undefined,
                    }}
                    className={cn(
                      "flex-1 origin-center rounded-full bg-gradient-to-t from-white/35 to-white/90",
                      playing && "animate-[wave-pulse_0.55s_ease-in-out_infinite] motion-reduce:animate-none",
                    )}
                  />
                ))}
              </div>

              {/* Layer rows */}
              <div className="mt-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs font-medium text-white/70">
                    {cue.layers.length} layers in this cue
                  </span>
                  <span className="font-mono text-[11px] text-white/35">role</span>
                </div>
                <ul>
                  {cue.layers.map((layer, index) => (
                    <li
                      key={layer.kind}
                      className="flex items-center justify-between gap-4 border-b border-white/10 py-3.5 last:border-b-0"
                    >
                      <span className="flex min-w-0 items-baseline gap-3">
                        <span className="w-12 shrink-0 font-mono text-xs text-white/45">
                          {layer.kind}
                        </span>
                        <span className="text-sm text-white/80">{layer.role}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1 w-16 shrink-0 overflow-hidden rounded-full bg-white/10"
                      >
                        <span
                          className="block h-full rounded-full bg-white/70"
                          style={{ width: `${Math.max(30, 90 - index * 16)}%` }}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-auto pt-7 font-mono text-[11px] text-white/35">
              11 cues · built-in themes · measured loudness
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Customize: open API with a playable custom bell                  */
/* ------------------------------------------------------------------ */

const CRAFT = [
  { index: "01", name: "defineCue", text: "Stack layers and effects into a sound of your own." },
  { index: "02", name: "defineTheme", text: "Start from glass and replace only the cues you want." },
  { index: "03", name: "defineLayer", text: "Write a new voice or effect with the same API the library uses." },
];

// The same bell shown in the panel, defined once so the Play button can play it.
const bell = defineCue({
  effects: [hall({ mix: 0.3 })],
  layers: [
    fm({ frequency: 660, ratio: 3.5, index: 3.5, decay: 1.6, peak: 0.06 }),
    struck({ frequency: 1320, material: "bell", decay: 1.4, peak: 0.04 }),
    noise({ type: "highpass", frequency: 6000, decay: 0.01, peak: 0.08 }),
  ],
});

export function HomeCustomize() {
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const listen = () => {
    setPlaying(true);
    void unlock()
      .then(() => play(bell))
      .catch(() => setPlaying(false));
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPlaying(false), 900);
  };

  return (
    <section className="border-t pt-16 md:pt-24" aria-labelledby="home-customize-heading">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="min-w-0">
          <Eyebrow>Make it yours</Eyebrow>
          <h2
            id="home-customize-heading"
            className="mt-3 text-3xl leading-[1.05] font-medium tracking-tight text-balance md:text-4xl"
          >
            Take it apart. Make it yours.
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground md:text-lg">
            The built-in sounds use the same open API you get. Change a layer, build a cue, or
            start a theme from glass.
          </p>

          <ul className="mt-8">
            {CRAFT.map((item) => (
              <li
                key={item.name}
                className="flex items-baseline gap-4 border-t py-4 last:border-b md:gap-6"
              >
                <span className="font-mono text-xs text-muted-foreground">{item.index}</span>
                <span className="min-w-0">
                  <span className="block font-mono text-sm font-medium text-foreground">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                    {item.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/docs/layers"
              className="group inline-flex items-center gap-1 text-sm font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
            >
              Layers guide
              <ArrowUpRight
                className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/themes"
              className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Browse themes
              <ArrowUpRight
                className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="relative isolate min-w-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_20%_10%,rgba(122,166,232,0.22),transparent_70%),radial-gradient(50%_50%_at_90%_90%,rgba(247,203,180,0.18),transparent_70%)] blur-2xl"
          />
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10] text-white shadow-[0_32px_80px_-40px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
              <span className="flex items-center gap-2 font-mono text-[11px] text-white/50">
                <span aria-hidden="true" className="size-2 rounded-full bg-[#c3e88d]/80" />
                bell.ts
              </span>
              <button
                type="button"
                onClick={listen}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/10 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
              >
                <Play className={cn("size-3 fill-current", playing && "animate-pulse")} aria-hidden="true" />
                {playing ? "Playing" : "Play the bell"}
              </button>
            </div>

            <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6 md:p-6">
              <span className="block">
                <K>import</K> <W>{"{ "}</W>
                <F>defineCue</F>
                <W>, </W>
                <F>defineTheme</F>
                <W>, </W>
                <F>glass</F>
                <W>, </W>
                <F>play</F>
                <W>{" }"}</W> <K>from</K> <S>{'"@resound/resound"'}</S>
                <W>;</W>
              </span>
              <span className="block">
                <K>import</K> <W>{"{ "}</W>
                <F>fm</F>
                <W>, </W>
                <F>noise</F>
                <W>, </W>
                <F>struck</F>
                <W>{" }"}</W> <K>from</K> <S>{'"@resound/resound/layers"'}</S>
                <W>;</W>
              </span>
              <span className="block">
                <K>import</K> <W>{"{ "}</W>
                <F>hall</F>
                <W>{" }"}</W> <K>from</K> <S>{'"@resound/resound/effects"'}</S>
                <W>;</W>
              </span>
              <span className="block">{""}</span>
              <span className="block">
                <K>const</K> bell <W>=</W> <F>defineCue</F>
                <W>{"({"}</W>
              </span>
              <span className="block pl-4">
                <A>effects</A>
                <W>: [</W>
                <F>hall</F>
                <W>{"({ "}</W>
                <A>mix</A>
                <W>: </W>
                <N>0.3</N>
                <W>{" })"}</W>
                <W>],</W>
              </span>
              <span className="block pl-4">
                <A>layers</A>
                <W>: [</W>
              </span>
              <span className="block pl-8">
                <F>fm</F>
                <W>{"({ "}</W>
                <A>frequency</A>
                <W>: </W>
                <N>660</N>
                <W>, </W>
                <A>ratio</A>
                <W>: </W>
                <N>3.5</N>
                <W>, </W>
                <A>index</A>
                <W>: </W>
                <N>3.5</N>
                <W>, </W>
                <A>decay</A>
                <W>: </W>
                <N>1.6</N>
                <W>, </W>
                <A>peak</A>
                <W>: </W>
                <N>0.06</N>
                <W>{" })"}</W>
                <W>,</W>
              </span>
              <span className="block pl-8">
                <F>struck</F>
                <W>{"({ "}</W>
                <A>frequency</A>
                <W>: </W>
                <N>1320</N>
                <W>, </W>
                <A>material</A>
                <W>: </W>
                <S>{'"bell"'}</S>
                <W>, </W>
                <A>decay</A>
                <W>: </W>
                <N>1.4</N>
                <W>, </W>
                <A>peak</A>
                <W>: </W>
                <N>0.04</N>
                <W>{" })"}</W>
                <W>,</W>
              </span>
              <span className="block pl-8">
                <F>noise</F>
                <W>{"({ "}</W>
                <A>type</A>
                <W>: </W>
                <S>{'"highpass"'}</S>
                <W>, </W>
                <A>frequency</A>
                <W>: </W>
                <N>6000</N>
                <W>, </W>
                <A>decay</A>
                <W>: </W>
                <N>0.01</N>
                <W>, </W>
                <A>peak</A>
                <W>: </W>
                <N>0.08</N>
                <W>{" })"}</W>
                <W>,</W>
              </span>
              <span className="block pl-4">
                <W>],</W>
              </span>
              <span className="block">
                <W>{"});"}</W>
              </span>
              <span className="block">{""}</span>
              <span className="block">
                <F>play</F>
                <W>(</W>
                bell
                <W>);</W>
              </span>
              <span className="block">{""}</span>
              <span className="block">
                <F>defineTheme</F>
                <W>{"({ "}</W>
                <A>name</A>
                <W>: </W>
                <S>{'"mine"'}</S>
                <W>, </W>
                <A>extends</A>
                <W>: </W>
                glass
                <W>, </W>
                <A>cues</A>
                <W>{": { "}</W>
                <A>notify</A>
                <W>: </W>
                bell
                <W>{" }"}</W>
                <W>{" })"}</W>
                <W>;</W>
              </span>
            </pre>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-2.5 font-mono text-[11px] text-white/35">
              <span>resound · custom cue</span>
              <span>MIT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
