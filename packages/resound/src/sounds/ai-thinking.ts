import { cue, softRoom, slap, toneNote, fmNote, noiseBurst, sweepNoise, glassNote, bellNote, knock, tick, room } from "./helpers.js";

export const aiThinkingSounds = {
promptSend: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      sweepNoise(800, 3600, 0.2, 0.1, { q: 0.9 }),
      fmNote(880, 0.22, 0.05, { ratio: 2, index: 1.8, indexTo: 0, offset: 0.06 }),
      glassNote(1760, 0.3, 0.03, { hardness: 0, offset: 0.1, from: "normal" }),
    ],
  }),
thinking: cue({
    gain: 1.3,
    room: 1.6,
    layers: [
      fmNote(440, 0.22, 0.045, {
        ratio: 1.5,
        index: 1.2,
        indexTo: 0.2,
        vibrato: { rate: 6, depth: 5 },
      }),
      fmNote(554, 0.24, 0.04, {
        ratio: 1.5,
        index: 1.2,
        indexTo: 0.2,
        offset: 0.12,
        vibrato: { rate: 6, depth: 5 },
      }),
    ],
  }),
deepThink: cue({
    gain: 1.25,
    room: 2,
    layers: [
      toneNote(196, 0.7, 0.07, {
        attack: 0.12,
        waveform: "triangle",
        vibrato: { rate: 4, depth: 6 },
      }),
      fmNote(392, 0.6, 0.035, {
        ratio: 1.5,
        index: 0.9,
        indexTo: 0.2,
        offset: 0.1,
        attack: 0.08,
      }),
      noiseBurst(700, 0.5, 0.025, { q: 0.6, color: "pink", attack: 0.2, from: "normal" }),
    ],
  }),
answerReady: cue({
    gain: 1.2,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      bellNote(880, 0.5, 0.055),
      bellNote(1318, 0.55, 0.05, { offset: 0.09 }),
      bellNote(1760, 0.65, 0.04, { offset: 0.18, from: "normal" }),
      toneNote(440, 0.7, 0.025, { attack: 0.05, from: "strong" }),
    ],
  }),
magic: cue({
    gain: 1.25,
    room: 2,
    effects: [slap],
    layers: [
      glassNote(1568, 0.3, 0.04, { hardness: 0 }),
      glassNote(2093, 0.35, 0.035, { offset: 0.05, hardness: 0 }),
      glassNote(2637, 0.4, 0.03, { offset: 0.1, hardness: 0 }),
      glassNote(3136, 0.5, 0.025, { offset: 0.15, hardness: 0, from: "strong" }),
    ],
  }),
shimmerThink: cue({
    gain: 1.3,
    room: 2,
    layers: [
      fmNote(1046, 0.3, 0.035, { ratio: 3.5, index: 1.5, indexTo: 0.1 }),
      fmNote(1318, 0.35, 0.03, { ratio: 3.5, index: 1.5, indexTo: 0.1, offset: 0.08 }),
      fmNote(1568, 0.4, 0.025, { ratio: 3.5, index: 1.2, indexTo: 0.1, offset: 0.16, from: "normal" }),
    ],
  }),
pondering: cue({
    gain: 1.3,
    layers: [
      fmNote(330, 0.3, 0.05, {
        ratio: 1.4,
        index: 1,
        indexTo: 0.3,
        attack: 0.03,
        vibrato: { rate: 5, depth: 4 },
      }),
      fmNote(392, 0.35, 0.045, {
        ratio: 1.4,
        index: 1,
        indexTo: 0.3,
        offset: 0.14,
        attack: 0.03,
        from: "normal",
      }),
    ],
  }),
agentDone: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      fmNote(660, 0.25, 0.05, { ratio: 2, index: 1.4, indexTo: 0 }),
      glassNote(1320, 0.35, 0.035, { hardness: 0, offset: 0.08 }),
      glassNote(1980, 0.45, 0.025, { hardness: 0, offset: 0.16, from: "normal" }),
    ],
  }),
answerBloom: cue({
    gain: 1.2,
    room: 2,
    layers: [
      toneNote(392, 0.8, 0.06, { attack: 0.15, waveform: "triangle" }),
      bellNote(784, 0.7, 0.045, { offset: 0.1 }),
      bellNote(1175, 0.8, 0.035, { offset: 0.2, from: "normal" }),
    ],
  }),
typingDots: cue({
    gain: 1.5,
    layers: [
      tick(2800, { decay: 0.006, peak: 0.14 }),
      knock(360, { decay: 0.016, peak: 0.09, offset: 0.07 }),
      tick(3200, { decay: 0.006, peak: 0.12, offset: 0.14 }),
    ],
  }),
};
