import type { NoiseLayer, Recipe, ToneLayer, Wave } from "../render-sound";
import { hz, round, seeded } from "./math";

type Pan = number | undefined;

interface SweepOptions {
  from: number;
  to: number;
  top?: number;
  at?: number;
  gain?: number;
  attack: number;
  hold?: number;
  decay: number;
  q?: number;
  color?: NoiseLayer["color"];
  pan?: Pan;
  rise?: number;
  curve?: number;
}

export const sweep = ({
  from,
  to,
  top,
  at = 0,
  gain = 0,
  attack,
  hold = 0,
  decay,
  q = 0.8,
  color = "pink",
  pan,
  rise = 1.5,
  curve = 4,
}: SweepOptions): NoiseLayer => {
  const total = round(attack + hold + decay);
  return {
    type: "noise",
    color,
    at,
    gain,
    ...(pan === undefined ? {} : { pan }),
    filter: {
      type: "bandpass",
      freq: top
        ? {
            points: [
              [0, from],
              [round(attack + hold * 0.5), top],
              [total, to],
            ],
          }
        : { from, to, time: total, curve: 2 },
      q,
    },
    env: { attack, rise, ...(hold ? { hold } : {}), decay, curve },
  };
};

interface SubOptions {
  at?: number;
  gain?: number;
  time?: number;
  decay?: number;
  attack?: number;
  curve?: number;
}

export const sub = (
  from: number,
  to: number,
  { at = 0, gain = 0, time, decay = 0.6, attack = 0.004, curve = 5 }: SubOptions = {},
): ToneLayer => ({
  type: "tone",
  freq: { from, to, time: time ?? round(decay * 0.6), curve: 3 },
  at,
  gain,
  env: { attack, decay, curve },
});

interface PadOptions {
  at?: number;
  gain?: number;
  attack?: number;
  hold?: number;
  decay?: number;
  wave?: Wave;
  voices?: number;
  detune?: number;
  cutoff?: number;
  step?: number;
  rise?: number;
  curve?: number;
}

export const pad = (
  notes: number[],
  {
    at = 0,
    gain = -6,
    attack = 1,
    hold = 0,
    decay = 2,
    wave = "triangle",
    voices = 3,
    detune = 8,
    cutoff = 1800,
    step = 2,
    rise = 1.6,
    curve = 3,
  }: PadOptions = {},
): ToneLayer[] =>
  notes.map((midi, index) => ({
    type: "tone",
    wave,
    voices,
    detune,
    freq: hz(midi),
    at,
    gain: gain - index * step,
    filter: { type: "lowpass", freq: cutoff, q: 0.6 },
    env: { attack, rise, ...(hold ? { hold } : {}), decay, curve },
  }));

export const scatter = <T>(count: number, seed: number, make: (index: number, next: () => number) => T): T[] => {
  const next = seeded(seed);
  return Array.from({ length: count }, (_, index) => make(index, next));
};

export const room = (
  mix: number,
  decay: number,
  extra: Partial<Omit<NonNullable<Recipe["reverb"]>, "mix" | "decay">> = {},
): { reverb: NonNullable<Recipe["reverb"]> } => ({
  reverb: { mix, decay, predelay: 0.01, damp: 5000, ...extra } as NonNullable<Recipe["reverb"]>,
});

export const shimmer = (): ToneLayer[] => {
  const next = seeded(707);
  return [84, 86, 88, 91, 93, 96].map((midi, index): ToneLayer => ({
    type: "tone",
    freq: hz(midi),
    at: round(index * 0.09 + next() * 0.02),
    gain: round(-8 - index * 1.6),
    pan: round((index % 2 ? 1 : -1) * (0.15 + 0.08 * index)),
    partials: [
      [1, 1, 1],
      [2, 0.06, 0.5],
    ],
    env: { attack: 0.03, decay: round(0.7 + next() * 0.3), curve: 5 },
  }));
};

export const stardust = (): ToneLayer[] => {
  const next = seeded(4242);
  const scale = [81, 84, 86, 88, 91, 93];
  return Array.from({ length: 10 }, (_, index): ToneLayer => {
    const at = round(Math.pow(index / 10, 1.2) * 1.1 + next() * 0.04);
    const midi = scale[Math.floor(next() * scale.length)];
    return {
      type: "tone",
      freq: hz(midi),
      at,
      gain: round(-9 - next() * 6 - index * 0.5),
      pan: round((next() * 2 - 1) * 0.7),
      partials: [
        [1, 1, 1],
        [2.76, 0.05, 0.35],
      ],
      env: { attack: round(0.012 + next() * 0.008), decay: round(0.3 + next() * 0.3), curve: 6 },
    };
  });
};
