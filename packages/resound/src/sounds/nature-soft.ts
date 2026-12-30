import { cue, glideNote, noiseBurst, sweepNoise, glassNote, knock, thud, tick, room } from "./helpers.js";

export const natureSoftSounds = {
droplet: cue({
    gain: 1.35,
    room: 2,
    layers: [
      glideNote(520, 1450, 0.07, 0.1, { attack: 0.002 }),
      glassNote(1900, 0.25, 0.025, { hardness: 0, offset: 0.04 }),
      knock(230, { decay: 0.02, peak: 0.07 }),
    ],
  }),
ripple: cue({
    gain: 1.3,
    room: 2,
    layers: [
      glideNote(420, 840, 0.09, 0.07),
      glideNote(840, 620, 0.12, 0.045, { offset: 0.09 }),
      noiseBurst(1600, 0.16, 0.03, { q: 0.8, color: "pink", offset: 0.03, from: "normal" }),
    ],
  }),
rainDrop: cue({
    gain: 1.4,
    room: 1.8,
    vary: { pitch: 0.1, level: 0.2 },
    layers: [
      glideNote(900, 1700, 0.05, 0.07, { attack: 0.001 }),
      tick(4400, { decay: 0.004, peak: 0.06, from: "normal" }),
    ],
  }),
cloudPuff: cue({
    gain: 1.3,
    layers: [
      noiseBurst(520, 0.22, 0.12, { q: 0.5, color: "brown", attack: 0.03, type: "lowpass" }),
      thud(180, { decay: 0.08, peak: 0.12, attack: 0.02, from: "normal" }),
    ],
  }),
leafFlick: cue({
    gain: 1.35,
    layers: [
      noiseBurst(2600, 0.08, 0.09, { q: 1.6, color: "pink", attack: 0.01 }),
      noiseBurst(1800, 0.05, 0.05, { q: 1.2, color: "pink", offset: 0.04, from: "normal" }),
    ],
  }),
windSoft: cue({
    gain: 1.3,
    layers: [
      sweepNoise(500, 1100, 0.5, 0.07, { q: 0.5, color: "pink", attack: 0.12 }),
      sweepNoise(900, 600, 0.6, 0.05, {
        q: 0.5,
        color: "pink",
        attack: 0.15,
        offset: 0.1,
        from: "normal",
      }),
    ],
  }),
waterDrop: cue({
    gain: 1.35,
    room: 2,
    layers: [
      glideNote(380, 1050, 0.09, 0.09, { attack: 0.002 }),
      glideNote(700, 1500, 0.06, 0.05, { attack: 0.002, offset: 0.07, from: "normal" }),
    ],
  }),
breeze: cue({
    gain: 1.3,
    layers: [
      noiseBurst(900, 0.4, 0.05, {
        q: 0.4,
        color: "pink",
        attack: 0.14,
        type: "lowpass",
      }),
    ],
  }),
};
