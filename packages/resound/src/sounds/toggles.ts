import { cue, glideNote, glassNote, click, knock, thud, tick } from "./helpers.js";

export const togglesSounds = {
toggleOn: cue({
    gain: 1.15,
    layers: [
      tick(1830, { q: 1.6, decay: 0.015, peak: 0.2 }),
      knock(330, { decay: 0.034, peak: 0.24 }),
      glassNote(1320, 0.14, 0.04, { offset: 0.03, hardness: 0, from: "normal" }),
    ],
  }),
toggleOff: cue({
    gain: 1.15,
    layers: [
      tick(1400, { q: 1.6, decay: 0.016, peak: 0.2 }),
      knock(230, { decay: 0.04, peak: 0.24 }),
      thud(160, { decay: 0.04, peak: 0.14, offset: 0.03, from: "normal" }),
    ],
  }),
checkboxTick: cue({
    gain: 1.5,
    layers: [
      tick(3200, { decay: 0.008, peak: 0.2 }),
      knock(400, { decay: 0.02, peak: 0.12 }),
    ],
  }),
sliderNotch: cue({
    gain: 1.6,
    layers: [
      tick(2400, { q: 2.4, decay: 0.007, peak: 0.18 }),
      knock(360, { decay: 0.016, peak: 0.1 }),
    ],
  }),
sliderRelease: cue({
    gain: 1.3,
    layers: [
      glideNote(520, 400, 0.06, 0.08),
      knock(280, { decay: 0.03, peak: 0.14, offset: 0.03 }),
      tick(2600, { decay: 0.006, peak: 0.08, offset: 0.03, from: "normal" }),
    ],
  }),
switchClick: cue({
    gain: 1.3,
    layers: [
      click(2600, { peak: 0.2, q: 4 }),
      knock(250, { decay: 0.03, peak: 0.2 }),
      click(1800, { peak: 0.1, offset: 0.02, from: "normal" }),
    ],
  }),
tabSwitch: cue({
    gain: 1.4,
    layers: [
      tick(2800, { decay: 0.008, peak: 0.14 }),
      knock(420, { decay: 0.02, peak: 0.12 }),
      glassNote(1046, 0.1, 0.025, { hardness: 0, offset: 0.01, from: "normal" }),
    ],
  }),
radioPick: cue({
    gain: 1.5,
    layers: [
      knock(360, { decay: 0.024, peak: 0.18 }),
      glassNote(1175, 0.12, 0.03, { hardness: 0, offset: 0.02 }),
      tick(3400, { decay: 0.006, peak: 0.1, from: "normal" }),
    ],
  }),
lockClick: cue({
    gain: 1.2,
    layers: [
      click(2200, { peak: 0.24, q: 6 }),
      knock(190, { decay: 0.04, peak: 0.2 }),
      tick(1600, { decay: 0.01, peak: 0.08, offset: 0.025, from: "normal" }),
    ],
  }),
keySwitch: cue({
    gain: 1.3,
    layers: [
      knock(290, { decay: 0.022, peak: 0.16 }),
      tick(3800, { decay: 0.005, peak: 0.12 }),
      knock(210, { decay: 0.03, peak: 0.1, offset: 0.03, from: "normal" }),
    ],
  }),
};
