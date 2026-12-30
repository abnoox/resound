import { cue, softRoom, toneNote, fmNote, noiseBurst, sweepNoise, glassNote, woodNote, marimbaNote, bellNote, click, knock, tick, room } from "./helpers.js";

export const confirmationSounds = {
successChime: cue({
    gain: 1.1,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      bellNote(1046.5, 0.7, 0.06),
      bellNote(1568, 0.8, 0.05, { offset: 0.075 }),
      bellNote(2093, 0.9, 0.035, { offset: 0.15, from: "strong" }),
      toneNote(523.25, 0.9, 0.025, { attack: 0.04, from: "strong" }),
    ],
  }),
doubleTick: cue({
    gain: 1.5,
    layers: [
      tick(3000, { decay: 0.008, peak: 0.2 }),
      tick(3600, { decay: 0.008, peak: 0.18, offset: 0.07 }),
    ],
  }),
saved: cue({
    gain: 1.25,
    room: 1.6,
    layers: [
      woodNote(659, 0.2, 0.09),
      woodNote(880, 0.28, 0.08, { offset: 0.08 }),
      glassNote(1318, 0.35, 0.03, { offset: 0.08, hardness: 0, from: "normal" }),
    ],
  }),
doneCheck: cue({
    gain: 1.3,
    room: 1.5,
    layers: [
      glassNote(880, 0.3, 0.07),
      glassNote(1175, 0.4, 0.06, { offset: 0.07 }),
      glassNote(1760, 0.5, 0.035, { offset: 0.14, hardness: 0, from: "strong" }),
    ],
  }),
approved: cue({
    gain: 1.2,
    room: 2,
    layers: [
      marimbaNote(659, 0.4, 0.1),
      marimbaNote(880, 0.45, 0.08, { offset: 0.08 }),
      marimbaNote(1318, 0.6, 0.05, { offset: 0.16, hardness: 0, from: "strong" }),
    ],
  }),
copied: cue({
    gain: 1.4,
    layers: [
      tick(3600, { decay: 0.006, peak: 0.16 }),
      knock(480, { decay: 0.018, peak: 0.14 }),
      glassNote(1760, 0.1, 0.03, { offset: 0.02, hardness: 0, from: "normal" }),
    ],
  }),
sent: cue({
    gain: 1.25,
    layers: [
      sweepNoise(1200, 3600, 0.14, 0.1),
      toneNote(880, 0.16, 0.05, { attack: 0.01 }),
      glassNote(1318, 0.2, 0.03, { offset: 0.1, hardness: 0, from: "normal" }),
    ],
  }),
ticked: cue({
    gain: 1.5,
    layers: [
      tick(3400, { decay: 0.006, peak: 0.18 }),
      knock(440, { decay: 0.016, peak: 0.1 }),
      glassNote(1480, 0.08, 0.02, { hardness: 0, offset: 0.015, from: "normal" }),
    ],
  }),
twoBells: cue({
    gain: 1.15,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      bellNote(1318, 0.8, 0.05),
      bellNote(1760, 0.9, 0.045, { offset: 0.12 }),
      toneNote(659, 0.9, 0.02, { attack: 0.03, from: "strong" }),
    ],
  }),
toastClink: cue({
    gain: 1.3,
    room: 1.6,
    layers: [
      glassNote(1568, 0.35, 0.06, { hardness: 0 }),
      glassNote(1568, 0.4, 0.045, { offset: 0.05, hardness: 0, shimmer: 8 }),
      click(4200, { peak: 0.08, from: "normal" }),
    ],
  }),
sparkle: cue({
    gain: 1.3,
    room: 1.8,
    layers: [
      glassNote(2093, 0.4, 0.04, { hardness: 0 }),
      glassNote(2637, 0.45, 0.03, { offset: 0.04, hardness: 0 }),
      glassNote(3136, 0.5, 0.025, { offset: 0.08, hardness: 0 }),
      glassNote(3520, 0.55, 0.02, { offset: 0.12, hardness: 0, from: "strong" }),
    ],
  }),
confetti: cue({
    gain: 1.2,
    room: 1.8,
    retrigger: "stack",
    layers: [
      noiseBurst(3200, 0.06, 0.1, { q: 0.8 }),
      fmNote(1320, 0.18, 0.045, { ratio: 2, index: 1.5 }),
      fmNote(1760, 0.2, 0.04, { ratio: 2, index: 1.2, offset: 0.05 }),
      fmNote(2093, 0.22, 0.03, { ratio: 2, index: 1, offset: 0.1, from: "normal" }),
    ],
  }),
};
