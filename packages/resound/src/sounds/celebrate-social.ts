import { cue, softRoom, toneNote, glideNote, fmNote, noiseBurst, sweepNoise, glassNote, marimbaNote, bellNote, click, knock, thud, tick, room } from "./helpers.js";

export const celebrateSocialSounds = {
victory: cue({
    gain: 1.15,
    room: 2.2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      marimbaNote(523, 0.5, 0.1),
      marimbaNote(659, 0.5, 0.09, { offset: 0.08 }),
      marimbaNote(784, 0.55, 0.08, { offset: 0.16 }),
      marimbaNote(1046, 0.9, 0.08, { offset: 0.24 }),
      bellNote(2093, 0.8, 0.03, { offset: 0.24, from: "strong" }),
    ],
  }),
levelUp: cue({
    gain: 1.2,
    room: 1.8,
    layers: [
      fmNote(523, 0.2, 0.06, { ratio: 2, index: 2, indexTo: 0 }),
      fmNote(659, 0.2, 0.06, { ratio: 2, index: 2, indexTo: 0, offset: 0.07 }),
      fmNote(784, 0.22, 0.055, { ratio: 2, index: 2, indexTo: 0, offset: 0.14 }),
      fmNote(1046, 0.5, 0.055, { ratio: 2, index: 1.8, indexTo: 0, offset: 0.21 }),
    ],
  }),
youDidIt: cue({
    gain: 1.2,
    room: 2,
    effects: [softRoom],
    layers: [
      bellNote(784, 0.5, 0.06),
      bellNote(988, 0.55, 0.055, { offset: 0.1 }),
      bellNote(1175, 0.7, 0.05, { offset: 0.2 }),
      toneNote(392, 0.8, 0.025, { attack: 0.04, from: "strong" }),
    ],
  }),
partyPopper: cue({
    gain: 1.15,
    room: 1.8,
    layers: [
      thud(420, { decay: 0.06, peak: 0.3 }),
      noiseBurst(2800, 0.12, 0.14, { q: 0.6 }),
      sweepNoise(1200, 5200, 0.3, 0.08, { offset: 0.02, from: "normal" }),
    ],
  }),
champagne: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      glassNote(1568, 0.4, 0.06, { hardness: 0 }),
      glassNote(2093, 0.5, 0.045, { hardness: 0, offset: 0.03 }),
      noiseBurst(5200, 0.08, 0.06, { q: 0.8, offset: 0.02, from: "normal" }),
    ],
  }),
star: cue({
    gain: 1.3,
    room: 2,
    layers: [
      glassNote(2093, 0.35, 0.045, { hardness: 0 }),
      glassNote(2637, 0.4, 0.035, { offset: 0.06, hardness: 0 }),
      glassNote(3520, 0.5, 0.025, { offset: 0.12, hardness: 0, from: "normal" }),
    ],
  }),
likePop: cue({
    gain: 1.35,
    layers: [
      glideNote(280, 520, 0.08, 0.11),
      knock(240, { decay: 0.02, peak: 0.12 }),
      glassNote(880, 0.14, 0.03, { hardness: 0, offset: 0.04, from: "normal" }),
    ],
  }),
heartFill: cue({
    gain: 1.3,
    room: 1.6,
    layers: [
      glideNote(330, 560, 0.1, 0.1, { attack: 0.004 }),
      bellNote(1046, 0.45, 0.045, { offset: 0.06 }),
    ],
  }),
followPop: cue({
    gain: 1.35,
    layers: [
      click(3000, { peak: 0.14 }),
      glideNote(420, 640, 0.07, 0.09, { attack: 0.002, offset: 0.01 }),
      glassNote(1175, 0.18, 0.03, { hardness: 0, offset: 0.05, from: "normal" }),
    ],
  }),
sharePop: cue({
    gain: 1.35,
    layers: [
      glideNote(520, 780, 0.07, 0.08, { attack: 0.002 }),
      sweepNoise(1800, 3600, 0.1, 0.07, { offset: 0.02 }),
      knock(380, { decay: 0.016, peak: 0.08, offset: 0.07, from: "normal" }),
    ],
  }),
bookmarkTuck: cue({
    gain: 1.35,
    layers: [
      sweepNoise(2200, 900, 0.08, 0.09, { q: 1.2 }),
      knock(260, { decay: 0.03, peak: 0.16, offset: 0.06 }),
      tick(3200, { decay: 0.005, peak: 0.08, offset: 0.06, from: "normal" }),
    ],
  }),
};
