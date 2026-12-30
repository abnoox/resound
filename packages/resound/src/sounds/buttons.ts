import { cue, glideNote, noiseBurst, glassNote, woodNote, metalNote, click, knock, thud, tick } from "./helpers.js";

export const buttonsSounds = {
softTap: cue({
    gain: 1.1,
    vary: { pitch: 0.015, level: 0.12 },
    layers: [
      tick(4200, { peak: 0.1, from: "normal" }),
      knock(310, { decay: 0.028, peak: 0.18 }),
      glassNote(880, 0.14, 0.045, { hardness: 0 }),
    ],
  }),
crispClick: cue({
    gain: 1.2,
    vary: { pitch: 0.02, level: 0.15 },
    layers: [
      click(2800, { peak: 0.22, decay: 0.006 }),
      knock(240, { decay: 0.02, peak: 0.16 }),
      noiseBurst(5200, 0.004, 0.06, { q: 2, from: "normal" }),
    ],
  }),
woodTap: cue({
    gain: 1.15,
    layers: [
      woodNote(520, 0.08, 0.12, { hardness: 1400, contact: 0.06 }),
      knock(230, { decay: 0.03, peak: 0.14 }),
      woodNote(260, 0.12, 0.08, { hardness: 0, from: "strong" }),
    ],
  }),
glassTap: cue({
    gain: 1.2,
    layers: [
      click(3600, { peak: 0.14 }),
      glassNote(1175, 0.2, 0.06, { shimmer: 6 }),
      knock(280, { decay: 0.025, peak: 0.12, from: "normal" }),
    ],
  }),
feltTap: cue({
    gain: 1.25,
    layers: [
      thud(420, { decay: 0.05, peak: 0.26 }),
      knock(180, { decay: 0.04, peak: 0.14, from: "normal" }),
    ],
  }),
bubbleTap: cue({
    gain: 1.25,
    layers: [
      glideNote(360, 720, 0.1, 0.14),
      knock(220, { decay: 0.02, peak: 0.08, from: "normal" }),
    ],
  }),
deepKnock: cue({
    gain: 1.3,
    layers: [
      knock(130, { decay: 0.09, peak: 0.3 }),
      thud(180, { decay: 0.07, peak: 0.2, from: "normal" }),
      tick(1800, { decay: 0.006, peak: 0.06, from: "strong" }),
    ],
  }),
plasticClick: cue({
    gain: 1.25,
    layers: [
      click(3400, { peak: 0.2, q: 5 }),
      knock(360, { decay: 0.02, peak: 0.14 }),
      noiseBurst(1600, 0.03, 0.08, { q: 2, from: "normal" }),
    ],
  }),
ceramicTap: cue({
    gain: 1.3,
    layers: [
      metalNote(1850, 0.16, 0.045),
      click(4400, { peak: 0.15 }),
      knock(300, { decay: 0.02, peak: 0.1, from: "normal" }),
    ],
  }),
tinyTick: cue({
    gain: 1.6,
    layers: [
      tick(5200, { decay: 0.004, peak: 0.2 }),
      knock(420, { decay: 0.014, peak: 0.08, from: "normal" }),
    ],
  }),
};
