"use client";

import { useEffect, useState } from "react";
import {
  AngularLogo,
  AstroLogo,
  NextjsLogo,
  ReactLogo,
  SvelteLogo,
  VueLogo,
} from "@/components/icons/framework-logos";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

/** A smooth polyline path from a function of t (0..1) into a width x height box. */
function wavePath(fn: (t: number) => number, width: number, height: number, step = 3) {
  const mid = height / 2;
  const amp = height / 2 - 2;
  let d = "";
  for (let x = 0; x <= width; x += step) {
    const t = x / width;
    const y = mid - fn(t) * amp;
    d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(2)} `;
  }
  return d.trim();
}

const THEME_COLORS: Record<string, string> = {
  glass: "#8fb8ff",
  wood: "#d9a066",
  synth: "#c792ea",
  minimal: "#bfc4cc",
  soft: "#f4b99c",
  arcade: "#ff6b9d",
  mechanical: "#98a2b3",
  organic: "#7fc48a",
  dreamy: "#b3a6e5",
  scifi: "#4fd6cf",
};

export function themeColor(name: string) {
  return THEME_COLORS[name] ?? "#9ca3af";
}

const WAVE_ANIM =
  "animate-[dash-flow_1.6s_linear_infinite] motion-reduce:animate-none";

/* ------------------------------------------------------------------ */
/* Frameworks: an orbit of adapter logos around the Resound mark       */
/* ------------------------------------------------------------------ */

const FRAMEWORK_NODES = [
  { name: "React", adapter: "/react", Logo: ReactLogo, color: "#149ECA", left: "17%", top: 15 },
  { name: "Next.js", adapter: "/react", Logo: NextjsLogo, color: "currentColor", left: "50%", top: 14 },
  { name: "Vue", adapter: "/vue", Logo: VueLogo, color: "#41B883", left: "83%", top: 15 },
  { name: "Svelte", adapter: "/svelte", Logo: SvelteLogo, color: "#FF3E00", left: "17%", top: 81 },
  { name: "Astro", adapter: "/astro", Logo: AstroLogo, color: "#BC52EE", left: "50%", top: 82 },
  { name: "Angular", adapter: "/angular", Logo: AngularLogo, color: "#DD0031", left: "83%", top: 81 },
] as const;

export function FrameworkOrbit() {
  const [active, setActive] = useState(0);
  const node = FRAMEWORK_NODES[active] ?? FRAMEWORK_NODES[0];

  return (
    <div className="absolute inset-0 flex flex-col p-5 pb-14">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Frameworks</p>
        <span className="truncate font-mono text-[10px] text-muted-foreground transition-colors">
          {node.name} · {node.adapter}
        </span>
      </div>
      <h3 className="mt-1.5 text-lg font-medium tracking-tight">Works with your stack.</h3>

      <div className="relative mt-2 h-[96px] w-full" aria-label="Framework adapters">
        <svg
          aria-hidden="true"
          viewBox="0 0 216 96"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full text-foreground/25"
        >
          <ellipse
            cx="108"
            cy="48"
            rx="88"
            ry="35"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 5"
            className="animate-[dash-flow_2.8s_linear_infinite] motion-reduce:animate-none"
          />
        </svg>

        {/* Center mark with a slow pulse ring */}
        <span className="pointer-events-none absolute top-1/2 left-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foreground text-background shadow-sm">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-foreground/20 animate-[bento-ring_2.8s_ease-out_infinite] motion-reduce:hidden"
          />
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="relative size-4">
            <path d="M2 8h1.2M5 5.2v5.6M8 2.8v10.4M11 5.2v5.6M14 8h-1.2" />
          </svg>
        </span>

        {FRAMEWORK_NODES.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.name}
              type="button"
              title={`${item.name} adapter: @resound/resound${item.adapter}`}
              aria-label={`${item.name} adapter, @resound/resound${item.adapter}`}
              aria-pressed={isActive}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              style={{ left: item.left, top: item.top, color: item.color }}
              className={cn(
                "absolute flex size-7 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-background shadow-[0_1px_3px_rgba(0,0,0,0.1)] ring-1 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                isActive
                  ? "scale-110 ring-foreground/30 shadow-md"
                  : "ring-border hover:scale-110 hover:ring-foreground/20",
              )}
            >
              <item.Logo className="size-4" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Layers: five moving waveforms; pick one to focus it                 */
/* ------------------------------------------------------------------ */

const LAYERS = [
  {
    name: "tone",
    duration: "1.5s",
    d: wavePath((t) => Math.sin(t * Math.PI * 8), 160, 20, 2),
  },
  {
    name: "fm",
    duration: "2.1s",
    d: wavePath((t) => Math.sin(t * Math.PI * 4 + Math.sin(t * Math.PI * 14) * 2.2), 160, 20, 2),
  },
  {
    name: "noise",
    duration: "0.9s",
    d: wavePath((t) => Math.sin(t * 97) * Math.cos(t * 41) * 0.85, 160, 20, 2),
  },
  {
    name: "struck",
    duration: "1.8s",
    d: wavePath((t) => Math.sin(t * Math.PI * 16) * Math.exp(-t * 4.5), 160, 20, 2),
  },
  {
    name: "kit",
    duration: "1.2s",
    d: wavePath((t) => (Math.floor(t * 18) % 2 === 0 ? 0.8 : -0.2) * (1 - t * 0.7), 160, 20, 2),
  },
];

export function LayerStack() {
  const [active, setActive] = useState("tone");

  return (
    <div className="flex flex-col gap-1" role="group" aria-label="Layer families">
      {LAYERS.map((layer) => {
        const isActive = layer.name === active;
        return (
          <button
            key={layer.name}
            type="button"
            aria-pressed={isActive}
            onMouseEnter={() => setActive(layer.name)}
            onFocus={() => setActive(layer.name)}
            onClick={() => setActive(layer.name)}
            className={cn(
              "flex h-5 w-full cursor-pointer items-center gap-2 rounded-lg px-2 text-left transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              isActive ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground",
              !isActive && active !== "" && "opacity-60 hover:opacity-100",
            )}
          >
            <span className="w-10 shrink-0 font-mono text-[11px]">{layer.name}</span>
            <svg
              viewBox="0 0 160 20"
              preserveAspectRatio="none"
              className={cn("h-3.5 min-w-0 flex-1 overflow-visible", isActive ? "opacity-100" : "opacity-70")}
              aria-hidden="true"
            >
              <path
                d={layer.d}
                fill="none"
                stroke="currentColor"
                strokeWidth={isActive ? 1.7 : 1.3}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="4 4"
                style={{ animationDuration: layer.duration }}
                className={WAVE_ANIM}
              />
            </svg>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Effects: pick an effect and watch the waveform change               */
/* ------------------------------------------------------------------ */

const EFFECTS = [
  {
    name: "reverb",
    blurb: "A short room tail behind the sound.",
    d: wavePath(
      (t) =>
        (Math.sin(t * 38) * 0.5 + Math.sin(t * 91) * 0.35 + Math.sin(t * 17) * 0.15) * Math.exp(-t * 3.2),
      200,
      40,
      2,
    ),
  },
  {
    name: "hall",
    blurb: "A long, wide tail that blooms.",
    d: wavePath(
      (t) => (Math.sin(t * 30) * 0.75 + Math.sin(t * 55) * 0.25) * Math.exp(-t * 1.6),
      200,
      40,
      2,
    ),
  },
  {
    name: "echo",
    blurb: "Repeating copies that fade out.",
    d: wavePath(
      (t) => Math.sin(t * 34) * Math.exp(-((t * 3) % 1) * 4.5) * 0.95,
      200,
      40,
      2,
    ),
  },
  {
    name: "saturate",
    blurb: "Drive that rounds the peaks off.",
    d: wavePath(
      (t) => Math.max(-0.55, Math.min(0.55, Math.sin(t * 24) * 1.9)),
      200,
      40,
      2,
    ),
  },
];

export function EffectScope() {
  const [active, setActive] = useState(0);
  const effect = EFFECTS[active] ?? EFFECTS[0];

  return (
    <div>
      <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Effects">
        {EFFECTS.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.name}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(index)}
              className={cn(
                "cursor-pointer rounded-lg px-2.5 py-1 text-left font-mono text-[11px] transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                isActive
                  ? "bg-foreground text-background"
                  : "bg-background text-muted-foreground hover:-translate-y-0.5 hover:text-foreground",
              )}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <div className="mt-2 flex items-center gap-3">
        <svg
          key={effect.name}
          viewBox="0 0 200 40"
          preserveAspectRatio="none"
          className="h-9 min-w-0 flex-1 overflow-visible text-foreground animate-[hero-rise_0.35s_ease-out_both] motion-reduce:animate-none"
          aria-hidden="true"
        >
          <path
            d={effect.d}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="4 3"
            className={WAVE_ANIM}
          />
        </svg>
      </div>
      <p className="mt-1.5 truncate text-[11px] leading-4 text-muted-foreground">{effect.blurb}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Theme count: ten materials at the same loudness                     */
/* ------------------------------------------------------------------ */

export function ThemeBars({ themes }: { themes: string[] }) {
  return (
    <div className="relative flex h-12 items-end gap-1.5" aria-hidden="true">
      <span className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-foreground/20" />
      {themes.map((name, index) => (
        <span
          key={name}
          style={{ backgroundColor: themeColor(name), animationDelay: `${index * 110}ms` }}
          className="h-full flex-1 origin-bottom rounded-full animate-[bento-bar_2.6s_ease-in-out_infinite] opacity-80 motion-reduce:animate-none"
        />
      ))}
    </div>
  );
}

/** Four tiny bars that keep a steady beat beside a heading. */
export function MiniEqualizer({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex h-4 items-end gap-[3px]", className)}>
      {[0, 1, 2, 3].map((bar) => (
        <span
          key={bar}
          style={{ animationDelay: `${bar * 140}ms` }}
          className="h-full w-[3px] origin-bottom rounded-full bg-foreground/40 animate-[bento-bar_1.6s_ease-in-out_infinite] motion-reduce:animate-none"
        />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Live demo: a waveform that moves while a sound plays                */
/* ------------------------------------------------------------------ */

const LIVE_BARS = [34, 58, 42, 72, 50, 86, 64, 94, 76, 60, 84, 68, 48, 70, 42, 56, 36, 50, 30, 42, 26, 36];

export function LiveWave({ trigger, className }: { trigger: number; className?: string }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (trigger === 0) return;
    setActive(true);
    const id = window.setTimeout(() => setActive(false), 850);
    return () => window.clearTimeout(id);
  }, [trigger]);

  return (
    <div
      aria-hidden="true"
      className={cn("flex h-10 items-end justify-between gap-1", className)}
    >
      {LIVE_BARS.map((height, index) => (
        <span
          key={index}
          style={{ height: `${height}%`, animationDelay: active ? `${index * 32}ms` : undefined }}
          className={cn(
            "w-1.5 shrink-0 origin-bottom rounded-full transition-colors duration-300",
            active
              ? "bg-foreground/60 animate-[bento-bar_0.6s_ease-in-out_infinite] motion-reduce:animate-none"
              : "bg-foreground/15",
          )}
        />
      ))}
    </div>
  );
}
