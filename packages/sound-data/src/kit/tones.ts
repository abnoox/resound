import type { ToneLayer, Wave } from "../render-sound";
import { panned, round } from "./math";

type Pan = number | undefined;

interface BlipOptions {
  at?: number;
  gain?: number;
  attack?: number;
  decay?: number;
  glide?: number;
  curve?: number;
  wave?: Wave;
}

export const blip = (
  from: number,
  to: number,
  { at = 0, gain = 0, attack = 0.0015, decay = 0.07, glide = 0.025, curve = 6, wave }: BlipOptions = {},
): ToneLayer => ({
  type: "tone",
  ...(wave ? { wave } : {}),
  freq: from === to ? from : { from, to, time: glide, curve: 3 },
  at,
  gain,
  env: { attack, decay, curve },
});

interface BellOptions {
  at?: number;
  gain?: number;
  decay?: number;
  attack?: number;
  bright?: number;
  pan?: Pan;
}

export const bell = (
  freq: number,
  { at = 0, gain = 0, decay = 0.6, attack = 0.004, bright = 1, pan }: BellOptions = {},
): ToneLayer => ({
  type: "tone",
  freq,
  at,
  gain,
  ...panned(pan),
  partials: [
    [1, 1, 1],
    [2, round(0.16 * bright), 0.55],
    [3, round(0.04 * bright), 0.35],
  ],
  env: { attack, decay, curve: 6 },
});

interface GlassOptions {
  at?: number;
  gain?: number;
  decay?: number;
  attack?: number;
  bright?: number;
  pan?: Pan;
}

export const glass = (
  freq: number,
  { at = 0, gain = 0, decay = 0.4, attack = 0.0025, bright = 1, pan }: GlassOptions = {},
): ToneLayer => ({
  type: "tone",
  freq,
  at,
  gain,
  ...panned(pan),
  partials: [
    [1, 1, 1],
    [2.76, round(0.12 * bright), 0.4],
    [5.4, round(0.03 * bright), 0.22],
  ],
  env: { attack, decay, curve: 6 },
});

interface PluckOptions {
  at?: number;
  gain?: number;
  decay?: number;
  attack?: number;
  bright?: number;
  pan?: Pan;
}

export const pluck = (
  freq: number,
  { at = 0, gain = 0, decay = 0.35, attack = 0.0015, bright = 1, pan }: PluckOptions = {},
): ToneLayer => ({
  type: "tone",
  freq,
  at,
  gain,
  ...panned(pan),
  partials: [
    [1, 1, 1],
    [2, round(0.4 * bright), 0.55],
    [3, round(0.16 * bright), 0.35],
    [4, round(0.07 * bright), 0.22],
    [5, round(0.03 * bright), 0.15],
  ],
  env: { attack, decay, curve: 6 },
});

interface KeysOptions {
  at?: number;
  gain?: number;
  decay?: number;
  attack?: number;
  bright?: number;
  pan?: Pan;
}

export const keys = (
  freq: number,
  { at = 0, gain = 0, decay = 0.9, attack = 0.003, bright = 1, pan }: KeysOptions = {},
): ToneLayer => ({
  type: "tone",
  freq,
  at,
  gain,
  ...panned(pan),
  fm: { ratio: 1, index: { from: round(1.4 * bright), to: 0.15, time: round(decay * 0.5) } },
  partials: [
    [1, 1, 1],
    [2, 0.12, 0.5],
  ],
  env: { attack, decay, curve: 5 },
});

interface FmBellOptions {
  at?: number;
  gain?: number;
  decay?: number;
  attack?: number;
  ratio?: number;
  index?: number;
  pan?: Pan;
}

export const fmbell = (
  freq: number,
  { at = 0, gain = 0, decay = 0.6, attack = 0.002, ratio = 3.5, index = 1.6, pan }: FmBellOptions = {},
): ToneLayer => ({
  type: "tone",
  freq,
  at,
  gain,
  ...panned(pan),
  fm: { ratio, index: { from: index, to: 0, time: round(decay * 0.6) } },
  env: { attack, decay, curve: 6 },
});
