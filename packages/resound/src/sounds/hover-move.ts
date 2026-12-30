import { cue, toneNote, glideNote, noiseBurst, sweepNoise, glassNote, click, knock, thud } from "./helpers.js";

export const hoverMoveSounds = {
hoverTint: cue({
    gain: 1.5,
    layers: [
      noiseBurst(2200, 0.03, 0.05, { q: 0.8, color: "pink" }),
      toneNote(1320, 0.08, 0.02, { attack: 0.01 }),
    ],
  }),
hoverRise: cue({
    gain: 1.4,
    layers: [
      glideNote(420, 680, 0.1, 0.05, { attack: 0.02 }),
      noiseBurst(1800, 0.09, 0.03, { q: 0.8 }),
    ],
  }),
swish: cue({
    gain: 1.2,
    layers: [
      sweepNoise(900, 3200, 0.16, 0.14),
      toneNote(660, 0.1, 0.02, { attack: 0.02, from: "strong" }),
    ],
  }),
whooshUp: cue({
    gain: 1.15,
    layers: [
      sweepNoise(300, 2800, 0.3, 0.16, { q: 1 }),
      noiseBurst(5200, 0.08, 0.05, { from: "normal" }),
    ],
  }),
whooshDown: cue({
    gain: 1.15,
    layers: [sweepNoise(2800, 300, 0.28, 0.15, { q: 1 })],
  }),
slideIn: cue({
    gain: 1.3,
    layers: [
      sweepNoise(600, 1900, 0.14, 0.1),
      knock(260, { decay: 0.03, peak: 0.14, offset: 0.09 }),
      glassNote(990, 0.14, 0.03, { offset: 0.09, hardness: 0, from: "normal" }),
    ],
  }),
slideOut: cue({
    gain: 1.3,
    layers: [
      sweepNoise(1900, 520, 0.15, 0.1),
      knock(200, { decay: 0.04, peak: 0.14, offset: 0.08, from: "normal" }),
    ],
  }),
pageTurn: cue({
    gain: 1.2,
    layers: [
      sweepNoise(1200, 4200, 0.22, 0.13, { q: 0.8 }),
      noiseBurst(2600, 0.05, 0.04, { offset: 0.05, from: "normal" }),
    ],
  }),
dragLift: cue({
    gain: 1.35,
    layers: [
      glideNote(240, 420, 0.09, 0.08, { attack: 0.01 }),
      noiseBurst(1400, 0.06, 0.04, { q: 0.7, from: "normal" }),
    ],
  }),
dragDrop: cue({
    gain: 1.35,
    layers: [
      glideNote(420, 200, 0.08, 0.1),
      thud(300, { decay: 0.05, peak: 0.22, offset: 0.05 }),
      knock(210, { decay: 0.03, peak: 0.1, offset: 0.05, from: "normal" }),
    ],
  }),
snapIn: cue({
    gain: 1.4,
    layers: [
      glideNote(300, 520, 0.05, 0.1),
      click(3000, { peak: 0.16, offset: 0.045 }),
      knock(240, { decay: 0.025, peak: 0.12, offset: 0.045, from: "normal" }),
    ],
  }),
whooshSoft: cue({
    gain: 1.4,
    layers: [sweepNoise(500, 1400, 0.22, 0.08, { q: 0.6, color: "brown" })],
  }),
};
