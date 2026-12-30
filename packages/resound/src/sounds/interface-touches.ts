import { cue, toneNote, glideNote, noiseBurst, sweepNoise, glassNote, woodNote, marimbaNote, metalNote, click, knock, thud, tick, noise, room } from "./helpers.js";

export const interfaceTouchesSounds = {
pressGlass: cue({
    gain: 1.2,
    vary: { pitch: 0.015, level: 0.1 },
    layers: [
      click(4800, { peak: 0.14, q: 3 }),
      glassNote(1318, 0.18, 0.055, { hardness: 600, shimmer: 3 }),
      knock(300, { decay: 0.022, peak: 0.1, from: "normal" }),
    ],
  }),
chipSelect: cue({
    gain: 1.25,
    layers: [
      tick(3200, { peak: 0.12, from: "normal" }),
      glideNote(660, 990, 0.08, 0.08, { waveform: "triangle" }),
    ],
  }),
tabFlip: cue({
    gain: 1.25,
    layers: [
      noiseBurst(1700, 0.03, 0.11, { attack: 0.02, color: "pink" }),
      knock(260, { decay: 0.03, peak: 0.14 }),
      tick(2800, { offset: 0.035, peak: 0.08, from: "normal" }),
    ],
  }),
modalRise: cue({
    gain: 1.2,
    room: 1.5,
    layers: [
      glideNote(330, 495, 0.18, 0.06, { attack: 0.04, waveform: "triangle" }),
      glassNote(990, 0.3, 0.035, { offset: 0.08, shimmer: 3 }),
    ],
  }),
toastDrop: cue({
    gain: 1.3,
    room: 1.4,
    layers: [
      glideNote(520, 310, 0.12, 0.07, { waveform: "sine" }),
      thud(220, { decay: 0.06, peak: 0.14, offset: 0.08, from: "normal" }),
      marimbaNote(620, 0.25, 0.055, { offset: 0.1 }),
    ],
  }),
sliderGlide: cue({
    gain: 1.2,
    layers: [
      toneNote(440, 0.07, 0.045, { attack: 0.015, waveform: "triangle" }),
      tick(2400, { peak: 0.06, offset: 0.02, from: "normal" }),
    ],
  }),
loaderTick: cue({
    gain: 1.25,
    layers: [
      tick(3000, { peak: 0.11, from: "normal" }),
      toneNote(880, 0.06, 0.035, { waveform: "sine" }),
      knock(420, { decay: 0.016, peak: 0.07, from: "normal" }),
    ],
  }),
markDone: cue({
    gain: 1.25,
    room: 1.6,
    layers: [
      marimbaNote(784, 0.3, 0.1),
      glassNote(1175, 0.35, 0.045, { offset: 0.09, shimmer: 4 }),
      tick(3600, { peak: 0.07, offset: 0.09, from: "normal" }),
    ],
  }),
pillPress: cue({
    gain: 1.2,
    vary: { pitch: 0.015, level: 0.1 },
    layers: [
      click(3800, { peak: 0.14, q: 3 }),
      knock(280, { decay: 0.024, peak: 0.13 }),
      glassNote(740, 0.12, 0.04, { hardness: 0 }),
    ],
  }),
dotBounce: cue({
    gain: 1.25,
    layers: [
      marimbaNote(560, 0.1, 0.09),
      marimbaNote(700, 0.12, 0.06, { offset: 0.055 }),
      tick(2600, { peak: 0.07, offset: 0.01, from: "normal" }),
    ],
  }),
ringFocus: cue({
    gain: 1.2,
    room: 1.5,
    layers: [
      toneNote(660, 0.22, 0.055, { attack: 0.02, waveform: "sine" }),
      glassNote(1320, 0.28, 0.035, { offset: 0.03, shimmer: 3, hardness: 600 }),
    ],
  }),
swipeNext: cue({
    gain: 1.2,
    room: 1.2,
    layers: [
      sweepNoise(1100, 2600, 0.16, 0.1, { attack: 0.03, q: 1.4 }),
      tick(3000, { peak: 0.08, offset: 0.12, from: "normal" }),
    ],
  }),
swipeBack: cue({
    gain: 1.2,
    room: 1.2,
    layers: [
      sweepNoise(2600, 800, 0.16, 0.1, { attack: 0.03, q: 1.4 }),
      knock(320, { decay: 0.02, peak: 0.09, offset: 0.11, from: "normal" }),
    ],
  }),
popoverUp: cue({
    gain: 1.2,
    room: 1.4,
    layers: [
      glideNote(420, 700, 0.14, 0.07, { attack: 0.025, waveform: "triangle" }),
      marimbaNote(1050, 0.2, 0.05, { offset: 0.07 }),
    ],
  }),
popoverDown: cue({
    gain: 1.25,
    layers: [
      glideNote(600, 300, 0.14, 0.07, { waveform: "triangle" }),
      thud(250, { decay: 0.05, peak: 0.12, offset: 0.09, from: "normal" }),
    ],
  }),
badgeUnlock: cue({
    gain: 1.25,
    room: 1.5,
    layers: [
      metalNote(1320, 0.25, 0.05, { hardness: 0 }),
      marimbaNote(880, 0.25, 0.08, { offset: 0.05 }),
      tick(4200, { peak: 0.06, offset: 0.01, from: "normal" }),
    ],
  }),
checkboxInk: cue({
    gain: 1.2,
    layers: [
      tick(3100, { peak: 0.12, from: "normal" }),
      knock(360, { decay: 0.028, peak: 0.12, offset: 0.01 }),
      noiseBurst(2300, 0.014, 0.05, { q: 2, color: "pink" }),
    ],
  }),
radioDot: cue({
    gain: 1.2,
    layers: [
      glassNote(1480, 0.16, 0.05, { hardness: 500, shimmer: 2 }),
      tick(3600, { peak: 0.07, offset: 0.01, from: "normal" }),
      knock(420, { decay: 0.016, peak: 0.06, offset: 0.004, from: "normal" }),
    ],
  }),
sliderDetent: cue({
    gain: 1.2,
    layers: [
      woodNote(700, 0.05, 0.1, { contact: 0.03, hardness: 2200 }),
      tick(2800, { peak: 0.08, offset: 0.008, from: "normal" }),
    ],
  }),
menuOpen: cue({
    gain: 1.2,
    room: 1.4,
    layers: [
      glideNote(380, 560, 0.16, 0.055, { attack: 0.03, waveform: "triangle" }),
      marimbaNote(760, 0.18, 0.06, { offset: 0.08 }),
      tick(2200, { peak: 0.05, offset: 0.02, from: "normal" }),
    ],
  }),
menuClose: cue({
    gain: 1.25,
    layers: [
      knock(300, { decay: 0.035, peak: 0.15 }),
      glideNote(480, 260, 0.12, 0.055, { waveform: "triangle" }),
      tick(1900, { peak: 0.05, offset: 0.06, from: "normal" }),
    ],
  }),
tooltipIn: cue({
    gain: 1.2,
    layers: [
      tick(4200, { peak: 0.09, from: "normal" }),
      glassNote(1680, 0.14, 0.035, { hardness: 0, offset: 0.02 }),
    ],
  }),
drawerSlide: cue({
    gain: 1.25,
    room: 1.3,
    layers: [
      noise({
        type: "lowpass",
        color: "pink",
        frequency: 900,
        glideTo: 500,
        glideTime: 0.18,
        attack: 0.04,
        decay: 0.14,
        peak: 0.1,
      }),
      knock(220, { decay: 0.03, peak: 0.12, offset: 0.13 }),
    ],
  }),
stepForward: cue({
    gain: 1.2,
    room: 1.4,
    layers: [
      marimbaNote(523.25, 0.18, 0.09),
      marimbaNote(659.25, 0.2, 0.075, { offset: 0.07 }),
      tick(2600, { peak: 0.05, offset: 0.02, from: "normal" }),
    ],
  }),
stepBack: cue({
    gain: 1.2,
    room: 1.4,
    layers: [
      marimbaNote(659.25, 0.18, 0.09),
      marimbaNote(523.25, 0.2, 0.075, { offset: 0.07 }),
      knock(300, { decay: 0.02, peak: 0.07, offset: 0.02, from: "normal" }),
    ],
  }),
refreshSpin: cue({
    gain: 1.2,
    layers: [
      tick(2500, { peak: 0.08, from: "normal" }),
      tick(2700, { peak: 0.075, offset: 0.05, from: "normal" }),
      tick(2900, { peak: 0.07, offset: 0.1, from: "normal" }),
      glideNote(520, 780, 0.16, 0.05, { offset: 0.06, waveform: "sine" }),
    ],
  }),
sendPulse: cue({
    gain: 1.25,
    room: 1.4,
    layers: [
      toneNote(700, 0.1, 0.06, { waveform: "triangle" }),
      toneNote(700, 0.14, 0.04, { offset: 0.11, waveform: "triangle" }),
      noiseBurst(2800, 0.03, 0.06, { offset: 0.02, color: "white", q: 1.6 }),
    ],
  }),
inlineEdit: cue({
    gain: 1.2,
    layers: [
      tick(3200, { peak: 0.1, from: "normal" }),
      glassNote(880, 0.12, 0.045, { hardness: 0 }),
      knock(380, { decay: 0.018, peak: 0.07, from: "normal" }),
    ],
  }),
};
