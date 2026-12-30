import type { RawSound } from "../../types";
import { THOCK } from "../../samples/index";

export const enter: RawSound = {
  id: "enter",
  name: "Enter",
  category: "type",
  description: "A real key press that lands with a soft confirm.",
  tags: "enter return submit send keyboard key recorded",
  recipe: {
    duration: 0.22,
    seed: 74,
    loudness: -22,
    highpass: 110,
    lowpass: 7000,
    reverb: {
      mix: 0.06,
      decay: 0.25,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "sample",
        ...THOCK,
        env: {
          attack: 0.002,
          hold: 0.08,
          decay: 0.02,
          curve: 4
        }
      },
      {
        type: "tone",
        freq: 440,
        at: 0.035,
        gain: -14,
        partials: [
          [1, 1, 1],
          [3.93, 0.16, 0.25],
          [9.2, 0.025, 0.1]
        ],
        env: {
          attack: 0.002,
          decay: 0.12,
          curve: 6
        }
      }
    ]
  }
};
