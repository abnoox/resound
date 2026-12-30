import { cue, drive, toneNote, glideNote, noiseBurst, bellNote, click, knock, thud, tick, room } from "./helpers.js";

export const errorsSounds = {
softNo: cue({
    gain: 1.3,
    layers: [
      toneNote(220, 0.18, 0.08, { waveform: "triangle" }),
      toneNote(196, 0.22, 0.07, { offset: 0.1, waveform: "triangle" }),
      thud(260, { decay: 0.05, peak: 0.14, from: "normal" }),
    ],
  }),
denied: cue({
    gain: 1.25,
    layers: [
      knock(190, { decay: 0.06, peak: 0.22 }),
      knock(190, { decay: 0.07, peak: 0.18, offset: 0.11 }),
      tick(1800, { decay: 0.01, peak: 0.05, from: "strong" }),
    ],
  }),
wrongKey: cue({
    gain: 1.3,
    layers: [
      noiseBurst(900, 0.03, 0.14, { q: 1.2 }),
      knock(170, { decay: 0.05, peak: 0.18 }),
      toneNote(130, 0.16, 0.07, {
        waveform: "square",
        filter: { frequency: 900, q: 1 },
        from: "normal",
      }),
    ],
  }),
lowFall: cue({
    gain: 1.25,
    effects: [drive],
    layers: [
      glideNote(320, 170, 0.26, 0.12, { waveform: "triangle" }),
      thud(180, { decay: 0.08, peak: 0.14, from: "normal" }),
    ],
  }),
buzz: cue({
    gain: 1.3,
    layers: [
      toneNote(120, 0.22, 0.07, {
        waveform: "sawtooth",
        filter: { frequency: 850, q: 1 },
      }),
      toneNote(122, 0.22, 0.04, {
        waveform: "sawtooth",
        filter: { frequency: 850, q: 1 },
      }),
    ],
  }),
warningBeep: cue({
    gain: 1.2,
    layers: [
      toneNote(740, 0.14, 0.07, { waveform: "triangle" }),
      toneNote(740, 0.16, 0.06, { offset: 0.17, waveform: "triangle" }),
      knock(370, { decay: 0.02, peak: 0.06, from: "normal" }),
    ],
  }),
doubleBuzz: cue({
    gain: 1.3,
    effects: [drive],
    layers: [
      toneNote(110, 0.14, 0.06, {
        waveform: "sawtooth",
        filter: { frequency: 700, q: 1 },
      }),
      toneNote(110, 0.16, 0.055, {
        offset: 0.17,
        waveform: "sawtooth",
        filter: { frequency: 700, q: 1 },
      }),
    ],
  }),
alertPing: cue({
    gain: 1.25,
    room: 1.6,
    layers: [
      bellNote(880, 0.5, 0.06),
      bellNote(880, 0.55, 0.045, { offset: 0.13 }),
      thud(300, { decay: 0.04, peak: 0.08, from: "normal" }),
    ],
  }),
blocked: cue({
    gain: 1.3,
    layers: [
      thud(220, { decay: 0.07, peak: 0.26 }),
      knock(160, { decay: 0.05, peak: 0.16 }),
      click(1200, { peak: 0.12, offset: 0.01, from: "normal" }),
    ],
  }),
retry: cue({
    gain: 1.35,
    layers: [
      glideNote(380, 560, 0.1, 0.07, { waveform: "triangle" }),
      tick(2600, { decay: 0.006, peak: 0.1, offset: 0.09, from: "normal" }),
    ],
  }),
};
