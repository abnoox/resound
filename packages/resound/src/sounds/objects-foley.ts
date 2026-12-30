import { cue, glideNote, noiseBurst, sweepNoise, glassNote, metalNote, click, knock, thud, tick, room } from "./helpers.js";

export const objectsFoleySounds = {
cablePull: cue({
    gain: 1.3,
    layers: [
      sweepNoise(800, 300, 0.16, 0.09, { q: 1.4 }),
      noiseBurst(1400, 0.05, 0.05, { q: 1, offset: 0.12, from: "normal" }),
    ],
  }),
plugIn: cue({
    gain: 1.3,
    layers: [
      thud(300, { decay: 0.04, peak: 0.24 }),
      click(2400, { peak: 0.18, offset: 0.01 }),
      knock(220, { decay: 0.03, peak: 0.14, offset: 0.02, from: "normal" }),
    ],
  }),
allConnected: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      tick(2800, { decay: 0.006, peak: 0.12 }),
      glassNote(880, 0.3, 0.055, { hardness: 0, offset: 0.03 }),
      glassNote(1318, 0.4, 0.045, { hardness: 0, offset: 0.12, from: "normal" }),
    ],
  }),
glassTing: cue({
    gain: 1.35,
    room: 2,
    layers: [
      glassNote(1760, 0.6, 0.055, { hardness: 2200, contact: 0.05 }),
      glassNote(2637, 0.5, 0.03, { hardness: 0, offset: 0.01, from: "normal" }),
    ],
  }),
glassCrack: cue({
    gain: 1.25,
    layers: [
      noiseBurst(4200, 0.04, 0.16, { q: 2 }),
      noiseBurst(2800, 0.08, 0.1, { q: 1.2, offset: 0.03 }),
      glassNote(3136, 0.2, 0.04, { hardness: 0, offset: 0.02 }),
      thud(900, { decay: 0.03, peak: 0.1, offset: 0.03, from: "normal" }),
    ],
  }),
glassCount: cue({
    gain: 1.5,
    layers: [
      tick(3400, { decay: 0.005, peak: 0.14 }),
      glassNote(1661, 0.14, 0.04, { hardness: 0, offset: 0.01 }),
    ],
  }),
cork: cue({
    gain: 1.3,
    layers: [
      glideNote(260, 760, 0.08, 0.12, { attack: 0.002 }),
      thud(360, { decay: 0.03, peak: 0.14, offset: 0.01, from: "normal" }),
    ],
  }),
canOpen: cue({
    gain: 1.25,
    layers: [
      click(2800, { peak: 0.18, q: 4 }),
      noiseBurst(3600, 0.1, 0.08, { q: 1, offset: 0.04, color: "pink" }),
      glassNote(1320, 0.25, 0.035, { hardness: 0, offset: 0.08, from: "normal" }),
    ],
  }),
tapePeel: cue({
    gain: 1.25,
    layers: [
      sweepNoise(2400, 4200, 0.18, 0.08, { q: 1.6, color: "pink", attack: 0.04 }),
      noiseBurst(3000, 0.06, 0.05, {
        q: 1.2,
        offset: 0.16,
        color: "pink",
        from: "normal",
      }),
    ],
  }),
paperTear: cue({
    gain: 1.2,
    layers: [
      noiseBurst(3200, 0.22, 0.1, {
        q: 0.9,
        color: "pink",
        attack: 0.04,
        tremolo: { rate: 28, depth: 0.6 },
      }),
      noiseBurst(5200, 0.16, 0.05, { q: 0.8, offset: 0.04, from: "normal" }),
    ],
  }),
shutter: cue({
    gain: 1.25,
    layers: [
      click(2600, { peak: 0.22, q: 3 }),
      click(2000, { peak: 0.16, offset: 0.05, q: 3 }),
      noiseBurst(3600, 0.03, 0.06, { q: 1, from: "normal" }),
    ],
  }),
trashDrop: cue({
    gain: 1.3,
    layers: [
      thud(240, { decay: 0.07, peak: 0.26 }),
      knock(170, { decay: 0.05, peak: 0.16, offset: 0.03 }),
      noiseBurst(1400, 0.06, 0.06, { q: 0.8, color: "pink", offset: 0.02, from: "normal" }),
    ],
  }),
intoBin: cue({
    gain: 1.3,
    layers: [
      sweepNoise(1200, 500, 0.14, 0.08, { q: 1 }),
      thud(260, { decay: 0.06, peak: 0.22, offset: 0.09 }),
      knock(180, { decay: 0.04, peak: 0.12, offset: 0.1, from: "normal" }),
    ],
  }),
bookOpen: cue({
    gain: 1.3,
    layers: [
      noiseBurst(900, 0.16, 0.08, {
        q: 0.6,
        color: "pink",
        attack: 0.03,
        type: "lowpass",
      }),
      knock(240, { decay: 0.03, peak: 0.1, offset: 0.05, from: "normal" }),
    ],
  }),
envelopeOpen: cue({
    gain: 1.25,
    layers: [
      sweepNoise(1600, 3400, 0.14, 0.08, { q: 1.2, color: "pink" }),
      knock(280, { decay: 0.02, peak: 0.08, offset: 0.05, from: "normal" }),
    ],
  }),
clothTouch: cue({
    gain: 1.35,
    layers: [
      noiseBurst(700, 0.14, 0.09, {
        q: 0.5,
        color: "pink",
        attack: 0.025,
        type: "lowpass",
      }),
      thud(160, { decay: 0.07, peak: 0.09, attack: 0.02, from: "normal" }),
    ],
  }),
ceramicClink: cue({
    gain: 1.35,
    room: 1.6,
    layers: [
      metalNote(1850, 0.14, 0.05),
      metalNote(2980, 0.1, 0.03, { offset: 0.01 }),
      click(4400, { peak: 0.1, from: "normal" }),
    ],
  }),
pebbleDrop: cue({
    gain: 1.4,
    layers: [
      click(3600, { peak: 0.14, q: 2 }),
      click(3300, { peak: 0.1, offset: 0.02, q: 2 }),
      knock(460, { decay: 0.016, peak: 0.1, offset: 0.02, from: "normal" }),
    ],
  }),
};
