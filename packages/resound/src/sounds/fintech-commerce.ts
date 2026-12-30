import { cue, softRoom, toneNote, glideNote, fmNote, sweepNoise, glassNote, woodNote, bellNote, metalNote, knock, thud, tick, room } from "./helpers.js";

export const fintechCommerceSounds = {
coinSpin: cue({
    gain: 1.3,
    room: 1.6,
    layers: [
      metalNote(1320, 0.12, 0.05),
      metalNote(1320, 0.1, 0.035, { offset: 0.07, shimmer: 10 }),
      metalNote(1980, 0.14, 0.03, { offset: 0.13, from: "normal" }),
    ],
  }),
transferComplete: cue({
    gain: 1.2,
    room: 2,
    layers: [
      fmNote(660, 0.25, 0.055, { ratio: 2, index: 1.5, indexTo: 0 }),
      fmNote(880, 0.3, 0.05, { ratio: 2, index: 1.5, indexTo: 0, offset: 0.09 }),
      bellNote(1320, 0.6, 0.045, { offset: 0.18 }),
    ],
  }),
salaryCredited: cue({
    gain: 1.15,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      bellNote(784, 0.6, 0.06),
      bellNote(1046, 0.65, 0.055, { offset: 0.09 }),
      bellNote(1568, 0.8, 0.045, { offset: 0.18 }),
      glassNote(2637, 0.5, 0.02, { offset: 0.27, hardness: 0, from: "strong" }),
    ],
  }),
kycVerified: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      glassNote(880, 0.25, 0.06),
      glassNote(1318, 0.35, 0.055, { offset: 0.09 }),
      glassNote(1760, 0.5, 0.04, { offset: 0.18, hardness: 0, from: "normal" }),
    ],
  }),
balanceUpdated: cue({
    gain: 1.3,
    room: 1.8,
    layers: [
      glideNote(620, 880, 0.08, 0.075, { attack: 0.002 }),
      glassNote(1318, 0.2, 0.03, { hardness: 0, offset: 0.07 }),
      tick(3000, { decay: 0.006, peak: 0.06, offset: 0.07, from: "normal" }),
    ],
  }),
moneyIn: cue({
    gain: 1.3,
    room: 1.6,
    layers: [
      glassNote(1568, 0.18, 0.055, { hardness: 0 }),
      glassNote(1880, 0.2, 0.05, { hardness: 0, offset: 0.05 }),
      glassNote(2349, 0.25, 0.04, { hardness: 0, offset: 0.1, from: "normal" }),
    ],
  }),
cardTap: cue({
    gain: 1.4,
    layers: [
      tick(3200, { decay: 0.006, peak: 0.14 }),
      knock(300, { decay: 0.022, peak: 0.16 }),
      glassNote(1480, 0.1, 0.025, { hardness: 0, offset: 0.02, from: "normal" }),
    ],
  }),
nfcBeep: cue({
    gain: 1.3,
    layers: [
      toneNote(1240, 0.1, 0.07, { waveform: "triangle" }),
      toneNote(1560, 0.12, 0.06, { waveform: "triangle", offset: 0.1 }),
      knock(420, { decay: 0.014, peak: 0.05, from: "normal" }),
    ],
  }),
orderPlaced: cue({
    gain: 1.2,
    room: 1.8,
    layers: [
      woodNote(587, 0.14, 0.1),
      woodNote(784, 0.16, 0.085, { offset: 0.08 }),
      woodNote(1175, 0.3, 0.06, { offset: 0.16, hardness: 0 }),
    ],
  }),
intoCart: cue({
    gain: 1.35,
    layers: [
      glideNote(340, 620, 0.09, 0.1),
      knock(250, { decay: 0.03, peak: 0.16, offset: 0.07 }),
      glassNote(1046, 0.16, 0.03, { hardness: 0, offset: 0.07, from: "normal" }),
    ],
  }),
quantityUp: cue({
    gain: 1.4,
    layers: [
      glideNote(660, 920, 0.06, 0.075, { attack: 0.002 }),
      tick(3200, { decay: 0.005, peak: 0.07, offset: 0.02, from: "normal" }),
    ],
  }),
quantityDown: cue({
    gain: 1.4,
    layers: [
      glideNote(920, 640, 0.07, 0.075, { attack: 0.002 }),
      tick(2600, { decay: 0.005, peak: 0.07, offset: 0.02, from: "normal" }),
    ],
  }),
checkout: cue({
    gain: 1.2,
    room: 1.8,
    layers: [
      tick(2600, { decay: 0.007, peak: 0.14 }),
      woodNote(659, 0.14, 0.09, { offset: 0.03 }),
      woodNote(880, 0.2, 0.08, { offset: 0.11 }),
      glassNote(1318, 0.35, 0.04, { offset: 0.19, hardness: 0, from: "normal" }),
    ],
  }),
couponApplied: cue({
    gain: 1.3,
    room: 1.8,
    layers: [
      glideNote(440, 700, 0.08, 0.085),
      fmNote(1320, 0.22, 0.045, { ratio: 2, index: 1.4, indexTo: 0, offset: 0.07 }),
      glassNote(1760, 0.3, 0.03, { hardness: 0, offset: 0.12, from: "normal" }),
    ],
  }),
outOfStock: cue({
    gain: 1.3,
    layers: [
      toneNote(392, 0.16, 0.075, { waveform: "triangle" }),
      toneNote(311, 0.24, 0.075, { waveform: "triangle", offset: 0.11 }),
      thud(280, { decay: 0.05, peak: 0.1, from: "normal" }),
    ],
  }),
removeItem: cue({
    gain: 1.35,
    layers: [
      sweepNoise(2000, 700, 0.1, 0.09, { q: 1.1 }),
      knock(240, { decay: 0.03, peak: 0.16, offset: 0.07 }),
      thud(320, { decay: 0.04, peak: 0.1, offset: 0.07, from: "normal" }),
    ],
  }),
};
