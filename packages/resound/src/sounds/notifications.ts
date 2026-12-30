import { cue, softRoom, toneNote, fmNote, glassNote, woodNote, marimbaNote, bellNote, knock, struck, room } from "./helpers.js";

export const notificationsSounds = {
ping: cue({
    gain: 1.25,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      glassNote(1760, 1, 0.05, { hardness: 0, shimmer: 5 }),
      glassNote(2637, 1.1, 0.03, { hardness: 0, offset: 0.08 }),
    ],
  }),
marimbaPing: cue({
    gain: 1.3,
    room: 2,
    layers: [
      marimbaNote(880, 0.6, 0.1),
      marimbaNote(1318, 0.7, 0.07, { offset: 0.09 }),
      marimbaNote(1760, 0.8, 0.04, { offset: 0.18, hardness: 0, from: "strong" }),
    ],
  }),
glassNote: cue({
    gain: 1.35,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      struck({ frequency: 1318, material: "glass", decay: 0.9, peak: 0.055, hardness: 0 }),
      struck({ frequency: 1976, material: "glass", decay: 1, peak: 0.035, hardness: 0, offset: 0.07 }),
      struck({ frequency: 659, material: "glass", decay: 1.1, peak: 0.03, hardness: 0, from: "strong" }),
    ],
  }),
woodNote: cue({
    gain: 1.35,
    room: 1.5,
    layers: [
      struck({ frequency: 520, material: "wood", decay: 0.12, peak: 0.14, hardness: 1400, contact: 0.06 }),
      struck({ frequency: 780, material: "wood", decay: 0.16, peak: 0.09, hardness: 1400, contact: 0.05, offset: 0.09 }),
      struck({ frequency: 520, material: "wood", decay: 0.2, peak: 0.06, hardness: 0, offset: 0.18, from: "normal" }),
    ],
  }),
deskBell: cue({
    gain: 1.2,
    room: 1.8,
    retrigger: "stack",
    layers: [
      bellNote(1568, 0.8, 0.06, { hardness: 2400, contact: 0.05 }),
      bellNote(3136, 0.6, 0.025, { offset: 0.01, from: "normal" }),
      knock(520, { decay: 0.02, peak: 0.07 }),
    ],
  }),
message: cue({
    gain: 1.3,
    room: 1.8,
    layers: [
      fmNote(660, 0.3, 0.06, { ratio: 2, index: 1.5 }),
      fmNote(990, 0.35, 0.05, { ratio: 2, index: 1.5, offset: 0.09 }),
      glassNote(1980, 0.4, 0.025, { hardness: 0, offset: 0.09, from: "normal" }),
    ],
  }),
mention: cue({
    gain: 1.3,
    room: 1.8,
    layers: [
      fmNote(880, 0.24, 0.06, { ratio: 1.5, index: 1.8 }),
      glassNote(1320, 0.3, 0.035, { hardness: 0, offset: 0.07 }),
    ],
  }),
twoNoteHi: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      fmNote(784, 0.3, 0.055, { ratio: 2, index: 1.2, indexTo: 0 }),
      fmNote(1046, 0.45, 0.055, { ratio: 2, index: 1.2, indexTo: 0, offset: 0.1 }),
    ],
  }),
bip: cue({
    gain: 1.5,
    layers: [
      toneNote(1480, 0.07, 0.1, { waveform: "triangle" }),
      knock(520, { decay: 0.014, peak: 0.05 }),
    ],
  }),
chimeUp: cue({
    gain: 1.2,
    room: 2,
    layers: [
      bellNote(659, 0.4, 0.055),
      bellNote(880, 0.45, 0.05, { offset: 0.08 }),
      bellNote(1318, 0.6, 0.04, { offset: 0.16, from: "normal" }),
    ],
  }),
};
