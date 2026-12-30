import type { RawSound } from "../../types";
import { KEYCAP } from "../../samples/index";

export const keycap: RawSound = {
  id: "keycap",
  name: "Keycap",
  category: "type",
  description: "Real laptop key presses, a different take on every keystroke.",
  tags: "keyboard typing key input laptop recorded real",
  recipe: {
    duration: 0.1,
    seed: 71,
    loudness: -24,
    highpass: 160,
    lowpass: 9500,
    reverb: {
      mix: 0.04,
      decay: 0.15,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "sample",
        ...KEYCAP,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      }
    ]
  }
};
