// 42 themes adapted from MIT-licensed interaction sound presets.
// Every preset is named `lumen<Preset>` so it never replaces an existing Resound
// theme. Each theme carries all eleven Resound cues.
import { defineTheme } from "../core/cue.js";
import { echo } from "../effects/echo.js";
import { hall, reverb } from "../effects/reverb.js";
import { saturate } from "../effects/saturate.js";
import { fm } from "../layers/fm.js";
import { air, knock, thud, tick } from "../layers/kit.js";
import { noise } from "../layers/noise.js";
import { struck, type MaterialName } from "../layers/struck.js";
import { tone } from "../layers/tone.js";
import type { Theme } from "../core/types.js";

export type LumenThemeBase = "glass" | "wood" | "synth" | "minimal" | "soft" | "arcade" | "mechanical" | "organic" | "dreamy" | "scifi";

export function lumenThemeName(id: string): string {
  return `lumen${id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")}`;
}

export interface LumenThemeInfo {
  name: string;
  title: string;
  description: string;
  base: LumenThemeBase;
}

interface LumenThemeSpec {
  id: string;
  title: string;
  description: string;
  base: LumenThemeBase;
  material: MaterialName | "fm" | "air";
  pitch: number;
  decay: number;
  click: number;
  clickTone: number;
  room: number;
  wave?: "sine" | "triangle" | "square" | "sawtooth";
}

const specs: readonly LumenThemeSpec[] = [
  { id: "halo", title: "Halo", description: "Soft tones with a glint and some air. Modern and clean.", base: "dreamy", material: "glass", pitch: 1046, decay: 0.55, click: 0.08, clickTone: 6400, room: 1.5 },
  { id: "marimba", title: "Marimba", description: "Soft mallets on wooden bars. Friendly and musical.", base: "wood", material: "marimba", pitch: 523, decay: 0.4, click: 0.1, clickTone: 2200, room: 1.2 },
  { id: "kalimba", title: "Kalimba", description: "Thumb plucks on metal tines, warm and small.", base: "organic", material: "metal", pitch: 659, decay: 0.5, click: 0.08, clickTone: 3600, room: 1.15 },
  { id: "music-box", title: "Music Box", description: "A tiny comb of bright, pinched notes.", base: "soft", material: "metal", pitch: 1318, decay: 0.45, click: 0.06, clickTone: 7200, room: 1.2 },
  { id: "nylon", title: "Nylon", description: "Soft plucked strings with a warm body.", base: "organic", material: "wood", pitch: 330, decay: 0.5, click: 0.12, clickTone: 1600, room: 1.15 },
  { id: "tabla", title: "Tabla", description: "Hand drums with a deep, lively voice.", base: "organic", material: "metal", pitch: 196, decay: 0.35, click: 0.16, clickTone: 1400, room: 1.1 },
  { id: "bronze", title: "Bronze", description: "Deep bell metal that rings with a calm shimmer.", base: "dreamy", material: "bell", pitch: 392, decay: 0.8, click: 0.05, clickTone: 2600, room: 1.45 },
  { id: "camera", title: "Camera", description: "A crisp shutter and small mechanical clicks.", base: "mechanical", material: "fm", pitch: 520, decay: 0.12, click: 0.45, clickTone: 3600, room: 0.8, wave: "triangle" },
  { id: "paper", title: "Paper", description: "Quiet paper, pencil and tabletop touches.", base: "soft", material: "wood", pitch: 420, decay: 0.12, click: 0.38, clickTone: 2400, room: 0.75 },
  { id: "porcelain", title: "Porcelain", description: "Small, clean ceramic taps with a light ring.", base: "glass", material: "glass", pitch: 1180, decay: 0.28, click: 0.12, clickTone: 5600, room: 1.1 },
  { id: "latch", title: "Latch", description: "Firm metal catches and precise clicks.", base: "mechanical", material: "metal", pitch: 340, decay: 0.22, click: 0.35, clickTone: 2400, room: 0.9 },
  { id: "denim", title: "Denim", description: "Soft cloth and warm everyday thumps.", base: "soft", material: "wood", pitch: 220, decay: 0.18, click: 0.24, clickTone: 1300, room: 0.8 },
  { id: "water", title: "Water", description: "Drops, bubbles and a still pool. Round and fresh.", base: "organic", material: "fm", pitch: 784, decay: 0.34, click: 0.16, clickTone: 4200, room: 1.2, wave: "sine" },
  { id: "wren", title: "Wren", description: "A bright little bird call with natural air.", base: "organic", material: "fm", pitch: 1480, decay: 0.26, click: 0.06, clickTone: 6400, room: 1.25, wave: "sine" },
  { id: "grove", title: "Grove", description: "Quiet wood, leaves and a soft forest floor.", base: "organic", material: "wood", pitch: 392, decay: 0.24, click: 0.2, clickTone: 1800, room: 1.2 },
  { id: "frost", title: "Frost", description: "Clean, bright ice with a delicate glass edge.", base: "glass", material: "glass", pitch: 1568, decay: 0.42, click: 0.08, clickTone: 7000, room: 1.3 },
  { id: "ember", title: "Ember", description: "Warm low crackle, like a fading fire.", base: "organic", material: "wood", pitch: 174, decay: 0.32, click: 0.3, clickTone: 900, room: 1.05 },
  { id: "pebble", title: "Pebble", description: "Small stones touching, quiet and tactile.", base: "organic", material: "wood", pitch: 620, decay: 0.16, click: 0.3, clickTone: 2600, room: 0.9 },
  { id: "bamboo", title: "Bamboo", description: "Hollow wooden knocks with a calm, natural tone.", base: "organic", material: "wood", pitch: 294, decay: 0.28, click: 0.22, clickTone: 1500, room: 1.1 },
  { id: "vault", title: "Vault", description: "Heavy bolts and deep, precise metal.", base: "mechanical", material: "metal", pitch: 130, decay: 0.38, click: 0.4, clickTone: 1100, room: 1.05 },
  { id: "cassette", title: "Cassette", description: "Warm tape clicks and retro plastic buttons.", base: "arcade", material: "fm", pitch: 440, decay: 0.2, click: 0.38, clickTone: 2200, room: 0.85, wave: "triangle" },
  { id: "reel", title: "Reel", description: "Wide cinematic hits with a deep tail.", base: "synth", material: "fm", pitch: 220, decay: 0.6, click: 0.28, clickTone: 1800, room: 1.6, wave: "sine" },
  { id: "quest", title: "Quest", description: "Bright game notes, lively and bold.", base: "arcade", material: "fm", pitch: 659, decay: 0.24, click: 0.1, clickTone: 4200, room: 1.1, wave: "square" },
  { id: "upright", title: "Upright", description: "A felt piano with quiet wooden warmth.", base: "soft", material: "wood", pitch: 440, decay: 0.45, click: 0.14, clickTone: 1700, room: 1.2 },
  { id: "typewriter", title: "Typewriter", description: "Mechanical keys, bell and carriage return.", base: "mechanical", material: "fm", pitch: 620, decay: 0.1, click: 0.55, clickTone: 2900, room: 0.75, wave: "triangle" },
  { id: "lounge", title: "Lounge", description: "Warm, elegant notes with a relaxed room.", base: "soft", material: "fm", pitch: 392, decay: 0.5, click: 0.06, clickTone: 2400, room: 1.35, wave: "sine" },
  { id: "cafe", title: "Café", description: "Cups, spoons and a bright, lively room.", base: "organic", material: "glass", pitch: 880, decay: 0.22, click: 0.32, clickTone: 4200, room: 1.25 },
  { id: "baroque", title: "Baroque", description: "Fine plucked strings with an elegant shimmer.", base: "dreamy", material: "metal", pitch: 523, decay: 0.42, click: 0.14, clickTone: 3200, room: 1.35 },
  { id: "watchmaker", title: "Watchmaker", description: "Tiny precise ticks from a quiet bench.", base: "mechanical", material: "metal", pitch: 1480, decay: 0.08, click: 0.34, clickTone: 5200, room: 0.7 },
  { id: "teahouse", title: "Teahouse", description: "Calm ceramic and wood with natural air.", base: "organic", material: "glass", pitch: 587, decay: 0.36, click: 0.14, clickTone: 2600, room: 1.25 },
  { id: "storybook", title: "Storybook", description: "Playful music-box notes for little tales.", base: "soft", material: "fm", pitch: 784, decay: 0.4, click: 0.08, clickTone: 5200, room: 1.3, wave: "triangle" },
  { id: "workshop", title: "Workshop", description: "Bold wooden taps and small tool knocks.", base: "wood", material: "wood", pitch: 300, decay: 0.22, click: 0.4, clickTone: 1700, room: 1.0 },
  { id: "carnival", title: "Carnival", description: "Lively bright hits with a playful snap.", base: "arcade", material: "fm", pitch: 523, decay: 0.28, click: 0.2, clickTone: 3600, room: 1.25, wave: "square" },
  { id: "wood", title: "Lumen Wood", description: "A hard stick on a small block. Dry and plain.", base: "wood", material: "wood", pitch: 520, decay: 0.1, click: 0.5, clickTone: 1400, room: 0.75 },
  { id: "glass", title: "Lumen Glass", description: "A fingernail on a wine glass. High and clear.", base: "glass", material: "glass", pitch: 1400, decay: 0.5, click: 0.06, clickTone: 7600, room: 1.2 },
  { id: "bubble", title: "Bubble", description: "Small pops that rise as they go. Light and friendly.", base: "organic", material: "fm", pitch: 900, decay: 0.18, click: 0.05, clickTone: 4200, room: 1.0, wave: "sine" },
  { id: "soft", title: "Lumen Soft", description: "A felt mallet on something low. Round and gentle.", base: "soft", material: "wood", pitch: 300, decay: 0.32, click: 0.04, clickTone: 1100, room: 1.25 },
  { id: "bell", title: "Bell", description: "A handbell, held soon after. Bright and clear.", base: "glass", material: "bell", pitch: 620, decay: 0.85, click: 0.08, clickTone: 4200, room: 1.5 },
  { id: "arcade", title: "Lumen Arcade", description: "An old console, two notes at a time. Quick and fun.", base: "arcade", material: "fm", pitch: 520, decay: 0.16, click: 0.1, clickTone: 5200, room: 0.85, wave: "square" },
  { id: "switch", title: "Switch", description: "A key that lands on a plate. Crisp and exact.", base: "mechanical", material: "fm", pitch: 420, decay: 0.1, click: 0.6, clickTone: 3300, room: 0.7, wave: "triangle" },
  { id: "air", title: "Air", description: "Something passing by. No notes at all.", base: "dreamy", material: "air", pitch: 440, decay: 0.28, click: 0.5, clickTone: 1200, room: 1.3 },
  { id: "keys", title: "Keys", description: "A keyboard, one key at a time. Close and real.", base: "mechanical", material: "fm", pitch: 480, decay: 0.1, click: 0.48, clickTone: 2400, room: 0.7, wave: "triangle" },
];

function mainLayer(spec: LumenThemeSpec, frequency: number, options: { decay?: number; peak?: number; offset?: number; from?: "normal" | "strong" } = {}) {
  const decay = options.decay ?? spec.decay;
  const peak = options.peak ?? 0.08;
  const shared = { ...(options.offset !== undefined ? { offset: options.offset } : {}), ...(options.from ? { from: options.from } : {}) };
  if (spec.material === "air") {
    return air(frequency, frequency * 3, { attack: 0.02, decay, peak, ...shared, color: "pink" });
  }
  if (spec.material === "fm") {
    return fm({ frequency, ratio: 2, index: 2.2, indexTo: 0.1, indexTime: decay * 0.6, attack: 0.002, decay, peak, ...shared });
  }
  if (spec.material === "bell") {
    return fm({ frequency, ratio: 3.5, index: 2.8, indexTo: 0.15, indexTime: decay * 0.7, attack: 0.002, decay, peak, ...shared });
  }
  return struck({ frequency, material: spec.material, decay, peak, hardness: 1800, contact: 0.05, ...shared });
}

function makeTheme(spec: LumenThemeSpec): Theme {
  const p = spec.pitch;
  const d = spec.decay;
  const clickPeak = Math.min(0.24, Math.max(0.04, spec.click * 0.24));
  const roomSpace =
    spec.base === "dreamy"
      ? hall({ mix: 0.24, decay: 1.8 })
      : spec.base === "synth" || spec.base === "scifi"
        ? reverb({ decay: 1.0, mix: 0.18, tone: 5200 })
        : spec.base === "arcade" || spec.base === "mechanical"
          ? reverb({ decay: 0.22, mix: 0.07, tone: 3600 })
          : reverb({ decay: 0.55 + spec.room * 0.25, mix: 0.12, tone: 4600 });
  const tapLayers = [
    mainLayer(spec, p, { decay: d * 0.55, peak: 0.11 }),
    tick(spec.clickTone, { peak: clickPeak, decay: 0.005, from: "normal" }),
    mainLayer(spec, p * 0.5, { decay: d * 0.8, peak: 0.07, from: "strong" }),
    knock(p * 0.55, { peak: 0.12, decay: 0.03, from: "strong" }),
  ];
  const successNote = (frequency: number, offset: number, peak = 0.085) => [
    mainLayer(spec, frequency, { decay: d * 1.4, peak, offset }),
    tick(spec.clickTone, { peak: clickPeak * 0.5, decay: 0.004, offset, from: "normal" }),
  ];
  const colorEffects =
    spec.base === "synth" || spec.base === "scifi"
      ? [echo({ time: 0.1, feedback: 0.3, tone: 4200, mix: 0.18 })]
      : spec.base === "arcade" || spec.base === "mechanical"
        ? [saturate({ drive: 2.2, tone: 3600 })]
        : [];
  return defineTheme({
    name: lumenThemeName(spec.id),
    room: spec.room,
    space: roomSpace,
    cues: {
      tap: {
        gain: 1.5,
        vary: { pitch: 0.012, level: 0.1 },
        layers: tapLayers,
      },
      type: {
        gain: 1.25,
        minInterval: 0.035,
        vary: { pitch: 0.06, level: 0.18 },
        layers: [
          noise({ type: "bandpass", frequency: spec.clickTone, q: 1.6, attack: 0.001, decay: 0.005, peak: clickPeak }),
          noise({ type: "bandpass", frequency: Math.max(240, p * 0.45), q: 3, attack: 0.0015, decay: Math.min(0.03, d * 0.2), peak: 0.15 }),
          knock(Math.max(120, p * 0.35), { decay: 0.022, peak: 0.16, from: "normal" }),
          thud(Math.max(90, p * 0.2), { decay: 0.03, peak: 0.2, from: "strong" }),
        ],
      },
      select: {
        gain: 1.65,
        vary: { pitch: 0.01, level: 0.08 },
        layers: [
          mainLayer(spec, p * 1.5, { decay: d * 0.45, peak: 0.09 }),
          tick(spec.clickTone, { peak: clickPeak * 0.8, decay: 0.006, from: "normal" }),
          knock(Math.max(160, p * 0.4), { decay: 0.026, peak: 0.13, from: "strong" }),
        ],
      },
      toggle: {
        gain: 1.35,
        layers: [
          knock(Math.max(180, p * 0.6), { decay: 0.03, peak: 0.2 }),
          tick(spec.clickTone * 0.75, { q: 2, decay: 0.012, peak: clickPeak }),
          mainLayer(spec, p * 1.25, { decay: d * 0.3, peak: 0.06, offset: 0.025, from: "normal" }),
          thud(Math.max(100, p * 0.3), { decay: 0.045, peak: 0.22, from: "strong" }),
        ],
      },
      open: {
        gain: 1.7,
        room: Math.max(1, spec.room * 0.9),
        layers: [
          air(p * 1.2, p * 3.5, { attack: 0.025, decay: 0.18, peak: 0.12, color: "pink" }),
          tone({ frequency: p * 0.75, glideTo: p * 1.5, glideTime: 0.15, waveform: spec.wave ?? "triangle", attack: 0.02, decay: d * 0.7, peak: 0.055, offset: 0.05 }),
          mainLayer(spec, p * 2, { decay: d * 0.8, peak: 0.06, offset: 0.1, from: "normal" }),
          tone({ frequency: p * 0.5, attack: 0.03, decay: d * 0.8, peak: 0.05, from: "strong" }),
        ],
      },
      close: {
        gain: 1.7,
        layers: [
          air(p * 3.5, p * 1.1, { attack: 0.01, decay: 0.14, peak: 0.11, color: "pink" }),
          mainLayer(spec, p * 0.85, { decay: d * 0.5, peak: 0.075, offset: 0.02 }),
          thud(Math.max(100, p * 0.35), { decay: 0.06, peak: 0.25, offset: 0.03, from: "strong" }),
        ],
      },
      success: {
        gain: 1.8,
        room: Math.max(1, spec.room * 1.1),
        retrigger: "stack",
        ...(colorEffects.length ? { effects: colorEffects } : {}),
        layers: [
          ...successNote(p, 0),
          ...successNote(p * 1.25, 0.08),
          ...successNote(p * 1.5, 0.16),
          ...successNote(p * 2, 0.24, 0.055),
        ],
      },
      warning: {
        gain: 1.7,
        room: Math.max(1, spec.room),
        layers: [
          mainLayer(spec, p * 1.2, { decay: d * 0.8, peak: 0.09 }),
          mainLayer(spec, p * 1.2, { decay: d * 0.85, peak: 0.075, offset: 0.15 }),
          mainLayer(spec, p * 0.6, { decay: d * 0.9, peak: 0.06, from: "strong" }),
        ],
      },
      error: {
        gain: 1.55,
        layers: [
          mainLayer(spec, p * 0.5, { decay: d * 0.45, peak: 0.11 }),
          mainLayer(spec, p * 0.38, { decay: d * 0.6, peak: 0.11, offset: 0.09 }),
          thud(Math.max(100, p * 0.35), { decay: 0.055, peak: 0.22, from: "normal" }),
          mainLayer(spec, p * 0.25, { decay: d * 0.7, peak: 0.1, offset: 0.09, from: "strong" }),
        ],
      },
      notify: {
        gain: 1.85,
        room: Math.max(1.1, spec.room * 1.25),
        retrigger: "stack",
        ...(colorEffects.length ? { effects: colorEffects } : {}),
        layers: [
          mainLayer(spec, p * 2, { decay: d * 1.5, peak: 0.075 }),
          mainLayer(spec, p * 2.5, { decay: d * 1.6, peak: 0.065, offset: 0.09 }),
          mainLayer(spec, p * 1, { decay: d * 1.7, peak: 0.055, offset: 0.09, from: "strong" }),
        ],
      },
      loading: {
        gain: 1.25,
        room: Math.max(1, spec.room * 0.9),
        minInterval: 0,
        layers: [
          tone({ frequency: Math.max(70, p * 0.3), waveform: spec.wave ?? "triangle", attack: 0.3, decay: 0.4, sustain: 0.65, release: 0.5, hold: 1.2, peak: 0.055, tremolo: { rate: 3.2, depth: 0.32 }, filter: { frequency: Math.min(2600, spec.clickTone * 0.5), q: 0.8 } }),
          tone({ frequency: Math.max(90, p * 0.45), detune: 5, attack: 0.4, decay: 0.4, sustain: 0.6, release: 0.6, hold: 1.2, peak: 0.035, tremolo: { rate: 2.4, depth: 0.35 } }),
          noise({ color: "pink", type: "bandpass", frequency: Math.min(1800, p * 1.5), q: 0.9, attack: 0.4, decay: 0.3, sustain: 0.75, release: 0.5, hold: 1.2, peak: 0.025, from: "normal" }),
          tone({ frequency: Math.max(55, p * 0.22), attack: 0.5, decay: 0.5, sustain: 0.65, release: 0.7, hold: 1.2, peak: 0.04, from: "strong" }),
        ],
      },
    },
  });
}

export const lumenThemes: readonly Theme[] = specs.map(makeTheme);

export const LUMEN_THEME_INFO: readonly LumenThemeInfo[] = specs.map((spec) => ({
  name: lumenThemeName(spec.id),
  title: spec.id === "wood" || spec.id === "glass" || spec.id === "soft" || spec.id === "arcade" ? spec.title : `Lumen ${spec.title}`,
  description: spec.description,
  base: spec.base,
}));

export const LUMEN_THEME_BASE: Readonly<Record<string, LumenThemeBase>> = Object.fromEntries(
  LUMEN_THEME_INFO.map((info) => [info.name, info.base]),
);
