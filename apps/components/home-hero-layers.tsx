"use client";

import { Check, Copy, Play } from "lucide-react";
import type * as React from "react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/*
 * The hero centerpiece: one small Resound page taken apart into its layers, the
 * artwork, the type and the controls, floating above a ground sheet. Drawn here
 * rather than photographed, so it follows the theme tokens in light, dark and paper.
 */

interface LayeredPage {
  brand: string;
  nav?: string[];
  action?: string;
  card?: { title: string; detail: string };
  heading: string;
  description?: string;
  buttons?: string[];
}

const PAGE: LayeredPage = {
  brand: "resound",
  nav: ["Sounds", "Themes"],
  action: "Install",
  card: { title: "Success", detail: "0.42s · glass" },
  heading: "Give every click a sound.",
  description: "Layered, live and weightless, synthesized in the browser.",
  buttons: ["Play success", "Browse sounds"],
};

// Distance between two layers, how far each floats, and the page's lean and turn.
// The fan stays small so text and controls never cover each other at rest.
const GAP = 16;
const DRIFT = 4;
// Part of the gap each layer keeps once the page scrolls and the card settles flat.
const SETTLE = 0.28;
const TILT = 54;
const TURN = -34;

// "all" paints every part at once, for a card shown whole.
type Layer = "all" | "none" | "photo" | "text" | "controls";
const preserve: CSSProperties = { transformStyle: "preserve-3d" };
const sheetEdge = "color-mix(in oklab, var(--card) 78%, var(--foreground))";
const artEdge = "rgb(86 84 120)";
const WAVEFORM = [10, 18, 28, 14, 36, 24, 44, 30, 52, 38, 60, 44, 32, 48, 26, 40, 20, 30, 14, 22, 10];

/** One page, laid out once: each layer paints only its own parts, so the layers always register. */
function Page({ page, layer, shade = false }: { page: LayeredPage; layer: Layer; shade?: boolean }) {
  const on = (own: Layer) => (own === layer ? undefined : "invisible");
  const ink = shade ? "text-black" : undefined;
  const quiet = shade ? "text-black" : "text-muted-foreground";

  return (
    <div style={preserve} className="flex flex-col p-7 text-left">
      <div className="flex h-9 items-center justify-between gap-4">
        <span className={cn("text-lg font-medium tracking-tight", ink, on("text"))}>{page.brand}</span>
        <span className="flex items-center gap-5">
          {page.nav?.map((item) => (
            <span key={item} className={cn("text-sm", quiet, on("text"))}>
              {item}
            </span>
          ))}
          {page.action && (
            <span
              className={cn(
                "inline-flex h-9 items-center rounded-full px-4 text-sm",
                shade ? "bg-black text-transparent" : "bg-primary text-primary-foreground",
                on("controls"),
              )}
            >
              {page.action}
            </span>
          )}
        </span>
      </div>

      <div style={preserve} className="relative mt-4 h-55">
        {layer === "photo" && shade && <div className="absolute inset-0 rounded-2xl bg-black" />}
        {layer === "photo" && !shade && (
          <>
            <div style={{ transform: "translateZ(-4px)", background: artEdge }} className="absolute inset-0 rounded-2xl" />
            <div style={{ transform: "translateZ(-2px)", background: artEdge }} className="absolute inset-0 rounded-2xl" />
            <div className="absolute inset-0 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#7aa6e8_0%,#b3a6e5_48%,#f7cbb4_100%)] ring-1 ring-black/5">
              <div className="absolute -top-16 -right-16 size-60 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.3),transparent)]" />
              <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 items-end justify-center gap-1.5">
                {WAVEFORM.map((height, index) => (
                  <span
                    key={index}
                    style={{ height }}
                    className={cn(
                      "w-1.5 rounded-full",
                      index > 5 && index < 15 ? "bg-white" : "bg-white/55",
                    )}
                  />
                ))}
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-11 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-lg">
                  <Play className="size-4 fill-current" />
                </span>
              </div>
            </div>
          </>
        )}

        {layer === "controls" && page.card && (
          <div
            className={cn(
              "absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl py-2.5 pr-4 pl-2.5",
              shade
                ? "bg-black text-transparent"
                : "bg-card text-card-foreground shadow-[0_1px_2px_rgb(0_0_0/0.08),0_8px_20px_-6px_rgb(0_0_0/0.2)] ring-1 ring-foreground/10",
            )}
          >
            <span className={cn("grid size-9 place-items-center rounded-xl", !shade && "bg-muted")}>
              <span className={cn("size-2 rounded-full", !shade && "bg-primary")} />
            </span>
            <span className="flex flex-col">
              <span className="text-sm leading-tight font-medium">{page.card.title}</span>
              <span className={cn("text-sm leading-tight", !shade && "text-muted-foreground")}>
                {page.card.detail}
              </span>
            </span>
          </div>
        )}
      </div>

      <p className={cn("mt-10 text-3xl leading-[1.1] font-medium tracking-tight text-balance", ink, on("text"))}>
        {page.heading}
      </p>
      {page.description && (
        <p className={cn("mt-3 text-base leading-relaxed", quiet, on("text"))}>{page.description}</p>
      )}
      {page.buttons && page.buttons.length > 0 && (
        <div className={cn("mt-6 flex gap-2", on("controls"))}>
          {page.buttons.map((label, index) => (
            <span
              key={label}
              className={cn(
                "inline-flex h-11 items-center rounded-full px-5 text-base whitespace-nowrap",
                shade
                  ? "bg-black text-transparent"
                  : index === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-card-foreground ring-1 ring-inset ring-border",
              )}
            >
              {label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

type Render = (layer: Layer, shade: boolean) => React.ReactNode;

/**
 * The shell every scene shares: a ground sheet with the whole layout on it, three
 * layers floating above with their shadows, and a pane of glass over the top.
 */
function LayerStack({
  render,
  tint,
  gap = GAP,
  width = "w-110",
  scale,
  className,
}: {
  render: Render;
  tint?: string;
  gap?: number;
  width?: string;
  scale: string;
  className?: string;
}) {
  // The angles live in CSS vars so the scroll-driven settle can reuse them; the pose is static until the page scrolls.
  const pose = {
    "--hero-tilt": `${TILT}deg`,
    "--hero-turn": `${TURN}deg`,
    transformStyle: "preserve-3d",
    transform: `rotateX(${TILT}deg) rotateZ(${TURN}deg)`,
  } as CSSProperties;
  // Outer layer: the layer's height above the sheet, which shrinks as the page scrolls.
  const depth = (level: number): CSSProperties =>
    ({
      "--hero-z": `${gap * level}px`,
      "--hero-z-in": `${gap * SETTLE * level}px`,
      transform: `translateZ(${gap * level}px)`,
      transformStyle: "preserve-3d",
    }) as CSSProperties;
  // Inner layer: a small float on its own transform, so the motion stays on the compositor.
  const float = (level: number): CSSProperties =>
    ({
      "--hero-drift": `${DRIFT}px`,
      transform: "translateZ(0px)",
      animation: `hero-layer-float ${4 + level * 0.5}s ease-in-out ${-level * 1.1}s infinite alternate`,
      transformStyle: "preserve-3d",
    }) as CSSProperties;
  const levels: Layer[] = ["photo", "text", "controls"];

  return (
    <div aria-hidden="true" className={cn("relative select-none", className)}>
      <div className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2", width, scale)}>
        <div style={{ perspective: "2600px" }}>
          <div style={pose} className="hero-stage-scroll relative">
            {/* Ground sheet with a cut edge under it, and its soft shadow. */}
            <div
              style={{ transform: "translateZ(-9px)", background: sheetEdge, boxShadow: "14px 46px 46px 4px rgb(0 0 0 / 0.24)" }}
              className="absolute inset-0 rounded-3xl"
            />
            <div style={{ transform: "translateZ(-6px)", background: sheetEdge }} className="absolute inset-0 rounded-3xl" />
            <div style={{ transform: "translateZ(-3px)", background: sheetEdge }} className="absolute inset-0 rounded-3xl" />
            <div className="relative overflow-hidden rounded-3xl bg-card ring-1 ring-foreground/10">
              {tint && (
                <div
                  style={{ background: `linear-gradient(180deg, color-mix(in oklab, ${tint} 60%, transparent), transparent 52%)` }}
                  className="absolute inset-0"
                />
              )}
              {render("none", false)}
            </div>
            {levels.map((layer, index) => (
              <div key={layer} style={depth(index + 1)} className="hero-layer-settle absolute inset-0 text-card-foreground">
                <div style={float(index + 1)} className="hero-layer-float absolute inset-0">
                  {render(layer, false)}
                </div>
              </div>
            ))}
            {/* A pane of glass on top of the stack, settling with the layers. */}
            <div style={depth(levels.length + 1)} className="hero-layer-settle absolute inset-0">
              <div
                style={{
                  background: "linear-gradient(125deg, rgb(255 255 255 / 0.3), rgb(255 255 255 / 0.05) 36%, rgb(255 255 255 / 0) 62%)",
                }}
                className="absolute inset-0 rounded-3xl border border-white/70 shadow-[0_0_0_1px_rgb(20_24_40/0.07)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The class helpers a small scene paints with: each part names the layer it belongs to. */
function painter(layer: Layer, shade: boolean) {
  const hide = (own: Layer) => layer !== "all" && own !== layer && "invisible";
  return {
    shade,
    fill: (own: Layer, shape: string, colors: string) =>
      cn(shape, hide(own), shade ? "bg-black text-transparent" : colors),
    ink: (own: Layer, shape: string, colors = "") =>
      cn(shape, hide(own), shade ? "text-black" : colors),
  };
}

/** A sound card: the waveform panel, its title and category, then the duration and play button. */
const renderSound: Render = (layer, shade) => {
  const p = painter(layer, shade);
  const bars = [20, 34, 48, 30, 62, 44, 74, 52, 88, 60, 42, 56, 36, 48, 24, 32, 18];
  return (
    <div className="flex flex-col p-5 text-left">
      <div className="flex items-center justify-between gap-3">
        <p className={p.ink("text", "text-base font-medium tracking-tight")}>Success</p>
        <span className={p.fill("controls", "inline-flex h-7 items-center rounded-full px-3 text-sm", "bg-card text-card-foreground shadow-md")}>
          Confirmation
        </span>
      </div>
      <div className="relative mt-4 h-32">
        <div className={p.fill("photo", "absolute inset-0 rounded-2xl", "bg-muted")} />
        <div className="relative flex h-full items-center justify-center gap-1.5 px-4">
          {bars.map((height, index) => (
            <span
              key={index}
              style={{ height }}
              className={p.fill("photo", "w-1.5 rounded-full", index > 4 && index < 12 ? "bg-primary" : "bg-foreground/20")}
            />
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className={p.ink("text", "font-mono text-sm", "text-muted-foreground")}>0.42s · glass</span>
        <span className={p.fill("controls", "flex size-10 items-center justify-center rounded-full", "bg-primary text-primary-foreground")}>
          <Play className="size-4 fill-current" />
        </span>
      </div>
    </div>
  );
};

/** A theme picker: the list panel, the theme names, then the selected dot. */
const renderTheme: Render = (layer, shade) => {
  const p = painter(layer, shade);
  const rows = [
    { name: "glass", hint: "Default", active: true },
    { name: "wood", hint: "Marimba", active: false },
    { name: "synth", hint: "FM bells", active: false },
    { name: "dreamy", hint: "Long hall", active: false },
  ];
  return (
    <div className="flex flex-col p-5 text-left">
      <div className="flex items-center justify-between gap-3">
        <p className={p.ink("text", "text-lg font-medium tracking-tight")}>Themes</p>
        <span className={p.fill("controls", "inline-flex h-7 items-center rounded-full px-3 text-sm", "bg-foreground text-background")}>
          10 built in
        </span>
      </div>
      <div className="relative mt-4 flex flex-col gap-1.5 p-2">
        <div className={p.fill("photo", "absolute inset-0 rounded-2xl", "bg-muted")} />
        {rows.map((row) => (
          <div key={row.name} className="relative flex h-9 items-center justify-between gap-3 px-2.5">
            <span className={p.fill("photo", "absolute inset-0 rounded-xl", row.active ? "bg-card shadow-sm" : "")} />
            <span className="relative flex items-center gap-2.5">
              <span className={p.fill("controls", "size-3 rounded-full", row.active ? "bg-primary" : "bg-foreground/25")} />
              <span className={p.ink("text", "text-sm font-medium capitalize")}>{row.name}</span>
            </span>
            <span className={p.ink("text", "relative text-sm", "text-muted-foreground")}>{row.hint}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/** A code card: the panel, the markup, then the copied chip. */
const renderCode: Render = (layer, shade) => {
  const p = painter(layer, shade);
  return (
    <div className="flex flex-col p-5 text-left">
      <div className="flex items-center justify-between gap-3">
        <p className={p.ink("text", "text-base font-medium tracking-tight")}>One attribute</p>
        <span className={p.fill("controls", "inline-flex h-7 items-center gap-1 rounded-full px-3 text-sm", "bg-emerald-500/15 text-emerald-700")}>
          <Check className="size-3.5" />
          Copied
        </span>
      </div>
      <div className="relative mt-4 rounded-2xl p-4 font-mono text-xs leading-6">
        <div className={p.fill("photo", "absolute inset-0 rounded-2xl", "bg-muted")} />
        <p className={p.ink("text", "relative", "text-muted-foreground")}>{"<button"}</p>
        <p className={p.ink("text", "relative pl-4", "text-primary")}>data-resound="success"</p>
        <p className={p.ink("text", "relative pl-4", "text-primary")}>data-resound-theme="wood"</p>
        <p className={p.ink("text", "relative", "text-muted-foreground")}>{">"}</p>
        <p className={p.ink("text", "relative pl-4 text-foreground")}>Save</p>
        <p className={p.ink("text", "relative", "text-muted-foreground")}>{"</button>"}</p>
      </div>
    </div>
  );
};

/** A stats card: the bars, then the figure and its label, then the change chip. */
const renderStats: Render = (layer, shade) => {
  const p = painter(layer, shade);
  const bars = [34, 52, 44, 68, 58, 82, 96];
  return (
    <div className="flex flex-col p-5 text-left">
      <div className="flex items-center justify-between gap-3">
        <p className={p.ink("text", "text-sm", "text-muted-foreground")}>Semantic cues</p>
        <span className={p.fill("controls", "inline-flex h-7 items-center rounded-full px-3 text-sm", "bg-muted text-foreground")}>
          11 cues
        </span>
      </div>
      <div className="mt-2 flex items-center gap-2.5">
        <p className={p.ink("text", "text-4xl leading-none font-medium tracking-tighter")}>11</p>
        <span className={p.fill("controls", "inline-flex h-6 items-center rounded-full px-2 text-sm", "bg-emerald-500/15 text-emerald-700")}>
          All themes
        </span>
      </div>
      <div className="mt-5 flex h-32 items-end gap-2">
        {bars.map((height, index) => (
          <span
            key={index}
            style={{ height: `${height}%` }}
            className={p.fill("photo", "flex-1 rounded-lg", index === bars.length - 1 ? "bg-primary" : "bg-foreground/15")}
          />
        ))}
      </div>
      <div className="mt-3 flex justify-between">
        {["tap", "toggle", "open", "error"].map((label) => (
          <span key={label} className={p.ink("text", "text-sm", "text-muted-foreground")}>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
};

/** A layers card: the rows, the layer names, then their level meters. */
const renderLayers: Render = (layer, shade) => {
  const p = painter(layer, shade);
  const rows = [
    { name: "tone", width: "88%" },
    { name: "fm", width: "64%" },
    { name: "noise", width: "72%" },
    { name: "struck", width: "48%" },
  ];
  return (
    <div className="flex flex-col p-5 text-left">
      <div className="flex items-center justify-between gap-3">
        <p className={p.ink("text", "text-lg font-medium tracking-tight")}>Layers</p>
        <span className={p.fill("controls", "inline-flex h-7 items-center rounded-full px-3 text-sm", "bg-foreground text-background")}>
          Built to mix
        </span>
      </div>
      <div className="relative mt-4 flex flex-col gap-3 p-3.5">
        <div className={p.fill("photo", "absolute inset-0 rounded-2xl", "bg-muted")} />
        {rows.map((row) => (
          <div key={row.name} className="relative flex items-center gap-3">
            <span className={p.ink("text", "w-12 text-sm font-medium capitalize")}>{row.name}</span>
            <span className={p.fill("photo", "relative h-2 flex-1 rounded-full", "bg-background")}>
              <span style={{ width: row.width }} className={p.fill("controls", "absolute inset-y-0 left-0 rounded-full", "bg-primary")} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/** An install card: the title, the command panel, the copy pill and the note. */
const renderInstall: Render = (layer, shade) => {
  const p = painter(layer, shade);
  return (
    <div className="flex flex-col p-5 text-left">
      <div className="flex items-center justify-between gap-3">
        <p className={p.ink("text", "text-lg font-medium tracking-tight")}>Install</p>
        <span className={p.fill("controls", "inline-flex h-7 items-center rounded-full px-3 text-sm", "bg-foreground text-background")}>
          MIT
        </span>
      </div>
      <div className="relative mt-4 rounded-2xl p-4 font-mono text-sm leading-7">
        <div className={p.fill("photo", "absolute inset-0 rounded-2xl", "bg-muted")} />
        <p className={p.ink("text", "relative", "text-muted-foreground")}>
          $ <span className="text-foreground">bun add</span>
        </p>
        <p className={p.ink("text", "relative", "text-foreground")}>@resound/resound</p>
      </div>
      <span className={p.fill("controls", "mt-4 inline-flex h-9 w-fit items-center gap-2 rounded-full px-4 text-sm", "bg-primary text-primary-foreground")}>
        <Copy className="size-3.5" />
        Copy command
      </span>
      <p className={p.ink("text", "mt-4 text-sm", "text-muted-foreground")}>Zero audio files. Zero runtime dependencies.</p>
    </div>
  );
};

const SMALL_SCENES = {
  sound: { render: renderSound, tint: "#f9dbc5" },
  theme: { render: renderTheme, tint: "#d9dcf5" },
  code: { render: renderCode, tint: "#cfe3e0" },
  stats: { render: renderStats, tint: "#dfe7d4" },
  layers: { render: renderLayers, tint: "#f6e3bd" },
  install: { render: renderInstall, tint: "#f4d9e4" },
};

export type HomeHeroScene = keyof typeof SMALL_SCENES;
export const HOME_HERO_SCENES = Object.keys(SMALL_SCENES) as HomeHeroScene[];

/** The home hero's centerpiece: one page taken apart into its layers. */
export function HomeHeroLayers({ className }: { className?: string }) {
  return (
    <LayerStack
      render={(layer, shade) => <Page page={PAGE} layer={layer} shade={shade} />}
      scale="scale-[0.5] min-[26rem]:scale-[0.58] sm:scale-[0.68] md:scale-[0.8] lg:scale-[0.88]"
      className={className}
    />
  );
}

/** A small card shown whole and flat, drawn smaller and quieter so the layered page keeps the eye. */
export function HomeHeroFlatCard({
  scene,
  zoom = 0.72,
  className,
}: {
  scene: HomeHeroScene;
  /** Drawn size, 1 being the card's own. */
  zoom?: number;
  className?: string;
}) {
  const { render, tint } = SMALL_SCENES[scene];
  return (
    <div
      aria-hidden="true"
      style={{ zoom }}
      className={cn(
        "w-75 shrink-0 rounded-[1.375rem] border border-card/70 bg-card/85 p-1.5 shadow-xl shadow-foreground/5 select-none",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-2xl bg-card text-card-foreground">
        <div
          style={{ background: `linear-gradient(180deg, color-mix(in oklab, ${tint} 60%, transparent), transparent 52%)` }}
          className="absolute inset-0"
        />
        <div className="relative">{render("all", false)}</div>
      </div>
    </div>
  );
}
