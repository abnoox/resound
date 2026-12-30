import type { NoiseLayer, ToneLayer } from "../render-sound";
import { panned, round } from "./math";
import { bell } from "./tones";

type Pan = number | undefined;

interface KnockOptions {
  at?: number;
  gain?: number;
  decay?: number;
  attack?: number;
  q?: number;
}

export const knock = (
  freq: number,
  { at = 0, gain = -14, decay = 0.008, attack = 0.001, q = 0.8 }: KnockOptions = {},
): NoiseLayer => ({
  type: "noise",
  color: "pink",
  at,
  gain,
  punch: true,
  filter: [
    { type: "bandpass", freq, q },
    { type: "lowpass", freq: Math.min(9000, freq * 2.6), q: 0.5 },
  ],
  env: { attack, decay, curve: 6 },
});

interface WoodOptions {
  at?: number;
  gain?: number;
  decay?: number;
  attack?: number;
  pan?: Pan;
}

export const wood = (
  freq: number,
  { at = 0, gain = 0, decay = 0.4, attack = 0.002, pan }: WoodOptions = {},
): ToneLayer => ({
  type: "tone",
  freq,
  at,
  gain,
  ...panned(pan),
  partials: [
    [1, 1, 1],
    [3.93, 0.16, 0.25],
    [9.2, 0.025, 0.1],
  ],
  env: { attack, decay, curve: 6 },
});

interface TineOptions {
  at?: number;
  gain?: number;
  decay?: number;
  attack?: number;
  bright?: number;
  pan?: Pan;
}

export const tine = (
  freq: number,
  { at = 0, gain = 0, decay = 0.7, attack = 0.002, bright = 1, pan }: TineOptions = {},
): ToneLayer => ({
  type: "tone",
  freq,
  at,
  gain,
  ...panned(pan),
  partials: [
    [1, 1, 1],
    [5.95, round(0.14 * bright), 0.1],
    [11.6, round(0.03 * bright), 0.05],
  ],
  env: { attack, decay, curve: 6 },
});

interface VibeOptions {
  at?: number;
  gain?: number;
  decay?: number;
  attack?: number;
  pan?: Pan;
}

export const vibe = (
  freq: number,
  { at = 0, gain = 0, decay = 1.1, attack = 0.003, pan }: VibeOptions = {},
): ToneLayer => ({
  type: "tone",
  freq,
  at,
  gain,
  ...panned(pan),
  partials: [
    [1, 1, 1],
    [4, 0.09, 0.35],
    [10, 0.012, 0.12],
  ],
  tremolo: { rate: 5.5, depth: 0.28 },
  env: { attack, decay, curve: 5 },
});

interface BubbleOptions {
  at?: number;
  gain?: number;
  decay?: number;
  rise?: number;
  attack?: number;
  pan?: Pan;
}

export const bubble = (
  freq: number,
  { at = 0, gain = 0, decay = 0.05, rise = 2.1, attack = 0.002, pan }: BubbleOptions = {},
): ToneLayer => ({
  type: "tone",
  freq: { from: freq, to: round(freq * rise), time: round(decay * 0.9), curve: 1.6 },
  at,
  gain,
  ...panned(pan),
  env: { attack, decay, curve: 5 },
});

interface ChordOptions {
  at?: number;
  gain?: number;
  decay?: number;
  bright?: number;
}

export const chord = (
  notes: number[],
  { at = 0, gain = -6, decay = 2, bright = 0.5 }: ChordOptions = {},
): ToneLayer[] =>
  notes.map((midi, index) =>
    bell(Number((440 * Math.pow(2, (midi - 69) / 12)).toFixed(2)), {
      at: round(at + index * 0.012),
      decay: decay + index * 0.05,
      gain: gain - index * 1.5,
      bright,
    }),
  );
