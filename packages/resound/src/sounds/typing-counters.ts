import { cue, glideNote, noiseBurst, click, knock, thud, tick } from "./helpers.js";

export const typingCountersSounds = {
keyClick: cue({
    gain: 1.7,
    minInterval: 0.035,
    vary: { pitch: 0.07, level: 0.2 },
    layers: [
      noiseBurst(3900, 0.005, 0.08, { q: 1.4 }),
      noiseBurst(1550, 0.014, 0.3, { q: 3.5 }),
      knock(300, { decay: 0.022, peak: 0.22 }),
      noiseBurst(220, 0.03, 0.12, { q: 1.8, from: "normal" }),
    ],
  }),
keySoft: cue({
    gain: 1.7,
    minInterval: 0.035,
    vary: { pitch: 0.06, level: 0.18 },
    layers: [
      noiseBurst(2600, 0.005, 0.05, { q: 1.2 }),
      noiseBurst(1100, 0.016, 0.22, { q: 2.5 }),
      knock(240, { decay: 0.024, peak: 0.14 }),
      thud(260, { decay: 0.035, peak: 0.2, from: "strong" }),
    ],
  }),
enterKey: cue({
    gain: 1.4,
    layers: [
      knock(210, { decay: 0.04, peak: 0.24 }),
      tick(2400, { decay: 0.008, peak: 0.1 }),
      thud(320, { decay: 0.05, peak: 0.2, from: "normal" }),
    ],
  }),
backspace: cue({
    gain: 1.5,
    minInterval: 0.04,
    vary: { pitch: 0.05, level: 0.15 },
    layers: [
      tick(2000, { decay: 0.01, peak: 0.14 }),
      knock(280, { decay: 0.024, peak: 0.14 }),
      thud(240, { decay: 0.03, peak: 0.12, from: "normal" }),
    ],
  }),
typewriter: cue({
    gain: 1.3,
    minInterval: 0.05,
    vary: { pitch: 0.04, level: 0.18 },
    layers: [
      click(3000, { peak: 0.18, q: 3 }),
      knock(220, { decay: 0.03, peak: 0.2 }),
      noiseBurst(800, 0.03, 0.1, { q: 1, color: "pink", from: "normal" }),
    ],
  }),
penClick: cue({
    gain: 1.5,
    layers: [
      tick(3600, { decay: 0.005, peak: 0.2 }),
      knock(480, { decay: 0.014, peak: 0.12 }),
      tick(2200, { decay: 0.01, peak: 0.1, offset: 0.012, from: "normal" }),
    ],
  }),
penWrite: cue({
    gain: 1.4,
    minInterval: 0.06,
    vary: { pitch: 0.1, level: 0.25, time: 0.2 },
    layers: [
      noiseBurst(3200, 0.05, 0.06, { q: 0.7, color: "pink" }),
      noiseBurst(1400, 0.07, 0.035, { q: 0.8, color: "pink", offset: 0.02, from: "normal" }),
    ],
  }),
digitRoll: cue({
    gain: 1.5,
    minInterval: 0.03,
    vary: { pitch: 0.04, level: 0.15 },
    layers: [
      tick(2800, { decay: 0.006, peak: 0.14 }),
      knock(380, { decay: 0.016, peak: 0.1 }),
    ],
  }),
countTick: cue({
    gain: 1.6,
    minInterval: 0.03,
    layers: [
      tick(3600, { decay: 0.004, peak: 0.16 }),
      knock(520, { decay: 0.012, peak: 0.08 }),
    ],
  }),
counterUp: cue({
    gain: 1.4,
    layers: [
      glideNote(620, 900, 0.07, 0.08, { attack: 0.002 }),
      tick(3200, { decay: 0.006, peak: 0.08, offset: 0.02, from: "normal" }),
    ],
  }),
counterDown: cue({
    gain: 1.4,
    layers: [
      glideNote(900, 600, 0.08, 0.08, { attack: 0.002 }),
      tick(2600, { decay: 0.006, peak: 0.08, offset: 0.02, from: "normal" }),
    ],
  }),
};
