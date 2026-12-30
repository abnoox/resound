import { cue, softRoom, wideHall, slap, drive, toneNote, glideNote, fmNote, noiseBurst, sweepNoise, glassNote, woodNote, marimbaNote, bellNote, metalNote, click, knock, thud, tick, noise, room } from "./helpers.js";

export const videoMotionSounds = {
filmRise: cue({
    gain: 1.2,
    room: 1.8,
    effects: [wideHall],
    layers: [
      sweepNoise(160, 3400, 0.8, 0.12, { attack: 0.35, q: 0.9 }),
      glideNote(98, 440, 0.85, 0.05, {
        attack: 0.35,
        waveform: "sawtooth",
        filter: { frequency: 1300, q: 0.8 },
      }),
    ],
  }),
horizonHit: cue({
    gain: 1.35,
    room: 2,
    effects: [wideHall, drive],
    layers: [
      thud(70, { decay: 0.55, peak: 0.42 }),
      noise({ type: "lowpass", color: "pink", attack: 0.003, decay: 0.5, peak: 0.2, frequency: 800, q: 0.7 }),
      metalNote(196, 0.9, 0.05),
    ],
  }),
airWipe: cue({
    gain: 1.25,
    room: 1.4,
    layers: [
      sweepNoise(2400, 280, 0.28, 0.15, { attack: 0.05, q: 1.8, color: "white" }),
      glideNote(900, 240, 0.2, 0.025, { attack: 0.02, waveform: "triangle" }),
    ],
  }),
reverseSuck: cue({
    gain: 1.25,
    room: 1.5,
    layers: [
      noise({
        type: "bandpass",
        color: "white",
        frequency: 380,
        glideTo: 5200,
        glideTime: 0.36,
        attack: 0.3,
        decay: 0.06,
        peak: 0.14,
        q: 1.2,
      }),
      glideNote(130, 620, 0.34, 0.05, { attack: 0.28, waveform: "triangle" }),
    ],
  }),
tapeBrake: cue({
    gain: 1.3,
    layers: [
      glideNote(420, 70, 0.42, 0.11, {
        waveform: "sawtooth",
        filter: { frequency: 1400, q: 1 },
      }),
      noise({ type: "lowpass", color: "pink", frequency: 1800, glideTo: 240, glideTime: 0.4, decay: 0.4, peak: 0.09 }),
    ],
  }),
flashCut: cue({
    gain: 1.3,
    room: 1.5,
    retrigger: "stack",
    layers: [
      click(5200, { peak: 0.22, decay: 0.005 }),
      noiseBurst(3200, 0.05, 0.16, { attack: 0.045, color: "white" }),
      glassNote(2350, 0.24, 0.05, { shimmer: 5 }),
    ],
  }),
subDrop: cue({
    gain: 1.35,
    room: 1.2,
    effects: [drive],
    layers: [
      toneNote(130, 0.7, 0.17, { glideTo: 38, glideTime: 0.52, waveform: "sine" }),
      thud(90, { decay: 0.3, peak: 0.24 }),
    ],
  }),
pulseZoom: cue({
    gain: 1.25,
    room: 1.4,
    layers: [
      glideNote(220, 880, 0.22, 0.075, { attack: 0.02, waveform: "triangle" }),
      fmNote(440, 0.24, 0.035, { glideTo: 1320, glideTime: 0.2, index: 3 }),
    ],
  }),
stutterGlitch: cue({
    gain: 1.3,
    layers: [
      click(3000, { peak: 0.16, decay: 0.008 }),
      toneNote(140, 0.025, 0.06, { offset: 0.03, waveform: "square", filter: { frequency: 900, q: 1 } }),
      noiseBurst(2800, 0.02, 0.1, { offset: 0.06, color: "white" }),
      toneNote(110, 0.03, 0.055, { offset: 0.09, waveform: "square", filter: { frequency: 750, q: 1 } }),
    ],
  }),
titleBloom: cue({
    gain: 1.2,
    room: 2.2,
    effects: [wideHall],
    layers: [
      bellNote(523.25, 1.1, 0.07),
      glassNote(783.99, 1.2, 0.045, { offset: 0.06, shimmer: 4 }),
      toneNote(261.63, 1.2, 0.035, { attack: 0.12, waveform: "sine" }),
    ],
  }),
clipSnap: cue({
    gain: 1.35,
    layers: [
      click(4200, { peak: 0.2, q: 3 }),
      noiseBurst(1900, 0.03, 0.12, { color: "white" }),
      knock(320, { decay: 0.03, peak: 0.14, from: "normal" }),
    ],
  }),
sweepDown: cue({
    gain: 1.25,
    room: 1.6,
    layers: [
      sweepNoise(2800, 220, 0.4, 0.13, { attack: 0.04, q: 1.2 }),
      glideNote(620, 160, 0.36, 0.04, { waveform: "sine" }),
    ],
  }),
lensPull: cue({
    gain: 1.2,
    room: 1.6,
    effects: [wideHall],
    layers: [
      sweepNoise(120, 4200, 0.55, 0.12, { attack: 0.25, q: 0.8 }),
      glideNote(140, 520, 0.55, 0.05, { attack: 0.22, waveform: "triangle" }),
      tick(3000, { peak: 0.06, offset: 0.42, from: "normal" }),
    ],
  }),
montageTick: cue({
    gain: 1.3,
    layers: [
      tick(2600, { peak: 0.12, from: "normal" }),
      marimbaNote(660, 0.18, 0.08, { offset: 0.02 }),
      click(1800, { peak: 0.08, offset: 0.11, decay: 0.008 }),
    ],
  }),
driftTape: cue({
    gain: 1.25,
    room: 1.4,
    layers: [
      noise({
        type: "lowpass",
        color: "pink",
        frequency: 900,
        glideTo: 400,
        glideTime: 0.5,
        attack: 0.12,
        decay: 0.45,
        peak: 0.1,
      }),
      toneNote(110, 0.55, 0.05, { attack: 0.15, tremolo: { rate: 6, depth: 12 } }),
    ],
  }),
punchIn: cue({
    gain: 1.4,
    layers: [
      thud(95, { decay: 0.18, peak: 0.34 }),
      click(3600, { peak: 0.16, decay: 0.005 }),
      noiseBurst(2400, 0.02, 0.09, { attack: 0.012, color: "white" }),
    ],
  }),
whipPan: cue({
    gain: 1.25,
    room: 1.3,
    layers: [
      noise({
        type: "bandpass",
        color: "white",
        frequency: 900,
        glideTo: 3600,
        glideTime: 0.18,
        attack: 0.04,
        decay: 0.16,
        peak: 0.13,
        q: 1.5,
        pan: -0.5,
      }),
      noise({
        type: "bandpass",
        color: "white",
        frequency: 1800,
        glideTo: 500,
        glideTime: 0.2,
        attack: 0.05,
        decay: 0.15,
        peak: 0.1,
        q: 1.3,
        pan: 0.5,
        offset: 0.04,
      }),
    ],
  }),
reelStart: cue({
    gain: 1.25,
    layers: [
      toneNote(90, 0.4, 0.06, {
        attack: 0.05,
        waveform: "sawtooth",
        filter: { frequency: 650, q: 1.2 },
      }),
      tick(1900, { peak: 0.09, decay: 0.01, offset: 0.03, from: "normal" }),
      tick(2100, { peak: 0.08, offset: 0.09, from: "normal" }),
      tick(2300, { peak: 0.07, offset: 0.15, from: "normal" }),
    ],
  }),
reelStop: cue({
    gain: 1.3,
    layers: [
      glideNote(360, 110, 0.3, 0.1, {
        waveform: "sawtooth",
        filter: { frequency: 900, q: 1 },
      }),
      thud(120, { decay: 0.12, peak: 0.2, offset: 0.2 }),
    ],
  }),
skySweep: cue({
    gain: 1.25,
    room: 1.8,
    effects: [wideHall],
    layers: [
      sweepNoise(500, 6000, 0.65, 0.11, { attack: 0.3, q: 0.7, color: "white" }),
      glassNote(1568, 0.8, 0.03, { offset: 0.25, shimmer: 6, hardness: 0 }),
    ],
  }),
darkRise: cue({
    gain: 1.3,
    room: 1.5,
    effects: [drive],
    layers: [
      glideNote(55, 180, 0.8, 0.1, {
        attack: 0.4,
        waveform: "sawtooth",
        filter: { frequency: 420, q: 0.9 },
      }),
      noise({
        type: "lowpass",
        color: "brown",
        frequency: 300,
        glideTo: 1400,
        glideTime: 0.7,
        attack: 0.35,
        decay: 0.35,
        peak: 0.12,
      }),
    ],
  }),
brightHit: cue({
    gain: 1.3,
    room: 1.8,
    effects: [wideHall],
    layers: [
      bellNote(1046.5, 0.7, 0.07),
      noiseBurst(4200, 0.18, 0.13, { attack: 0.08, color: "white" }),
      thud(180, { decay: 0.08, peak: 0.12 }),
    ],
  }),
softCut: cue({
    gain: 1.25,
    layers: [
      noiseBurst(1500, 0.05, 0.12, { q: 1.1, color: "pink" }),
      click(3000, { peak: 0.07, offset: 0.01 }),
      thud(240, { decay: 0.04, peak: 0.12, offset: 0.015, from: "normal" }),
    ],
  }),
frameSnap: cue({
    gain: 1.3,
    layers: [
      click(4600, { peak: 0.18, q: 4 }),
      woodNote(640, 0.09, 0.11, { contact: 0.04, hardness: 2000 }),
      knock(280, { decay: 0.02, peak: 0.1, offset: 0.006, from: "normal" }),
    ],
  }),
staticBloom: cue({
    gain: 1.3,
    room: 1.6,
    effects: [softRoom],
    layers: [
      fmNote(330, 0.5, 0.06, { ratio: 3.5, index: 4, indexTo: 0.2, indexTime: 0.25 }),
      noise({ type: "highpass", color: "white", frequency: 2800, attack: 0.15, decay: 0.35, peak: 0.06 }),
    ],
  }),
sloMoDive: cue({
    gain: 1.3,
    room: 2,
    effects: [wideHall],
    layers: [
      glideNote(440, 90, 0.9, 0.09, { attack: 0.06, waveform: "triangle" }),
      noise({
        type: "lowpass",
        color: "pink",
        frequency: 2200,
        glideTo: 240,
        glideTime: 0.85,
        attack: 0.05,
        decay: 0.8,
        peak: 0.12,
      }),
    ],
  }),
speedRamp: cue({
    gain: 1.25,
    room: 1.3,
    layers: [
      glideNote(180, 720, 0.35, 0.06, {
        attack: 0.1,
        waveform: "sawtooth",
        filter: { frequency: 1800, q: 1 },
      }),
      sweepNoise(400, 3400, 0.32, 0.09, { attack: 0.18, q: 1.1 }),
    ],
  }),
heartbeatCut: cue({
    gain: 1.35,
    layers: [
      thud(64, { decay: 0.13, peak: 0.34 }),
      thud(72, { decay: 0.16, peak: 0.26, offset: 0.16 }),
      noise({ type: "lowpass", color: "pink", attack: 0.004, decay: 0.07, peak: 0.07, frequency: 260 }),
    ],
  }),
radioTune: cue({
    gain: 1.3,
    layers: [
      noise({
        type: "bandpass",
        color: "white",
        frequency: 700,
        glideTo: 2400,
        glideTime: 0.22,
        attack: 0.05,
        decay: 0.1,
        peak: 0.1,
        q: 5,
      }),
      noise({
        type: "bandpass",
        color: "white",
        frequency: 2600,
        glideTo: 600,
        glideTime: 0.25,
        attack: 0.04,
        decay: 0.12,
        peak: 0.09,
        q: 4,
        offset: 0.24,
      }),
      toneNote(520, 0.35, 0.03, { offset: 0.28, waveform: "sine" }),
    ],
  }),
signalLost: cue({
    gain: 1.3,
    layers: [
      glideNote(300, 90, 0.45, 0.08, {
        waveform: "square",
        filter: { frequency: 800, q: 1.1 },
      }),
      noiseBurst(1900, 0.3, 0.07, { attack: 0.02, q: 0.8, color: "pink" }),
    ],
  }),
cinemaSwell: cue({
    gain: 1.25,
    room: 2.2,
    effects: [wideHall],
    layers: [
      noise({
        type: "bandpass",
        color: "pink",
        frequency: 300,
        glideTo: 3200,
        glideTime: 0.75,
        attack: 0.55,
        decay: 0.25,
        peak: 0.14,
        q: 0.8,
      }),
      bellNote(392, 1.1, 0.06, { offset: 0.42 }),
      bellNote(587.33, 1.1, 0.04, { offset: 0.5 }),
    ],
  }),
impactEcho: cue({
    gain: 1.35,
    room: 2,
    effects: [slap, wideHall],
    layers: [
      thud(80, { decay: 0.4, peak: 0.38 }),
      noiseBurst(900, 0.3, 0.1, { attack: 0.03, color: "pink", q: 0.7 }),
      metalNote(164, 0.7, 0.04, { hardness: 0 }),
    ],
  }),
projectorFlutter: cue({
    gain: 1.25,
    layers: [
      tick(2300, { peak: 0.08, from: "normal" }),
      tick(2400, { peak: 0.075, offset: 0.045, from: "normal" }),
      tick(2200, { peak: 0.07, offset: 0.1, from: "normal" }),
      tick(2500, { peak: 0.065, offset: 0.16, from: "normal" }),
      toneNote(130, 0.22, 0.03, {
        attack: 0.03,
        waveform: "triangle",
        filter: { frequency: 500, q: 1 },
      }),
    ],
  }),
fadeVeil: cue({
    gain: 1.3,
    room: 1.8,
    effects: [softRoom],
    layers: [
      noise({
        type: "lowpass",
        color: "pink",
        frequency: 1400,
        glideTo: 500,
        glideTime: 0.6,
        attack: 0.08,
        decay: 0.55,
        peak: 0.09,
      }),
      glassNote(988, 0.7, 0.04, { offset: 0.08, hardness: 0, shimmer: 4 }),
    ],
  }),
};
