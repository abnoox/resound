import { defineCue } from "../core/cue.js";
import type { Cue, CueDefinition } from "../core/types.js";
import { echo, hall, room, saturate } from "../effects/index.js";
import { fm, type FmOptions } from "../layers/fm.js";
import { click, knock, thud, tick } from "../layers/kit.js";
import { noise, type NoiseOptions } from "../layers/noise.js";
import { struck, type StruckOptions } from "../layers/struck.js";
import { tone, type ToneOptions } from "../layers/tone.js";

const cue = (definition: CueDefinition): Cue => defineCue(definition);

const softRoom = room({ mix: 0.12 });
const wideHall = hall({ mix: 0.26 });
const slap = echo({ time: 0.12, feedback: 0.3, mix: 0.16 });
const drive = saturate({ drive: 3, tone: 2800 });

const toneNote = (frequency: number, decay: number, peak: number, extra: Partial<ToneOptions> = {}) =>
  tone({ frequency, decay, peak, ...extra });
const glideNote = (from: number, to: number, decay: number, peak: number, extra: Partial<ToneOptions> = {}) =>
  tone({ frequency: from, glideTo: to, attack: 0.003, decay, peak, ...extra });
const fmNote = (frequency: number, decay: number, peak: number, extra: Partial<FmOptions> = {}) =>
  fm({ frequency, ratio: 2, index: 2, indexTo: 0.1, indexTime: 0.05, attack: 0.002, decay, peak, ...extra });
const noiseBurst = (frequency: number, decay: number, peak: number, extra: Partial<NoiseOptions> = {}) =>
  noise({ type: "bandpass", q: 1.4, frequency, attack: 0.001, decay, peak, ...extra });
const sweepNoise = (from: number, to: number, decay: number, peak: number, extra: Partial<NoiseOptions> = {}) =>
  noise({
    type: "bandpass",
    q: 1.2,
    color: "pink",
    frequency: from,
    glideTo: to,
    glideTime: 0.01 + decay,
    attack: 0.01,
    decay,
    peak,
    ...extra,
  });
const glassNote = (frequency: number, decay: number, peak: number, extra: Partial<StruckOptions> = {}) =>
  struck({ frequency, material: "glass", decay, peak, hardness: 1800, contact: 0.04, ...extra });
const woodNote = (frequency: number, decay: number, peak: number, extra: Partial<StruckOptions> = {}) =>
  struck({ frequency, material: "wood", decay, peak, hardness: 1200, contact: 0.05, ...extra });
const marimbaNote = (frequency: number, decay: number, peak: number, extra: Partial<StruckOptions> = {}) =>
  struck({ frequency, material: "marimba", decay, peak, hardness: 1200, contact: 0.05, ...extra });
const bellNote = (frequency: number, decay: number, peak: number, extra: Partial<StruckOptions> = {}) =>
  struck({ frequency, material: "bell", decay, peak, hardness: 0, ...extra });
const metalNote = (frequency: number, decay: number, peak: number, extra: Partial<StruckOptions> = {}) =>
  struck({ frequency, material: "metal", decay, peak, hardness: 0, ...extra });

export { cue, softRoom, wideHall, slap, drive, toneNote, glideNote, fmNote, noiseBurst, sweepNoise, glassNote, woodNote, marimbaNote, bellNote, metalNote };

export { click, knock, thud, tick } from "../layers/kit.js";
export { noise } from "../layers/noise.js";
export { tone } from "../layers/tone.js";
export { fm } from "../layers/fm.js";
export { struck } from "../layers/struck.js";
export { room, hall, echo, saturate } from "../effects/index.js";
