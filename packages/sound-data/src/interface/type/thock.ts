import type { RawSound } from "../../types";
import { THOCK } from "../../samples/index";

export const thock: RawSound = {
  id: "thock",
  name: "Thock",
  category: "type",
  description: "Deeper real key presses with a rounded, muted body.",
  tags: "keyboard typing key input deep recorded real",
  recipe: {
    duration: 0.11,
    seed: 72,
    loudness: -22.5,
    highpass: 110,
    lowpass: 6500,
    reverb: {
      mix: 0.05,
      decay: 0.18,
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
      }
    ]
  }
};
