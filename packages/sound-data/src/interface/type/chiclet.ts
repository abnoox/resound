import type { RawSound } from "../../types";
import { KEYCAP } from "../../samples/index";

export const chiclet: RawSound = {
  id: "chiclet",
  name: "Chiclet",
  category: "type",
  description: "Light, low-profile key taps like a modern laptop.",
  tags: "keyboard typing key laptop chiclet light soft recorded real",
  recipe: {
    duration: 0.08,
    seed: 73,
    loudness: -25,
    highpass: 300,
    lowpass: 6500,
    reverb: {
      mix: 0.03,
      decay: 0.12,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "sample",
        ...KEYCAP,
        pitch: 2,
        env: {
          attack: 0.0016,
          hold: 0.03,
          decay: 0.025,
          curve: 5
        }
      }
    ]
  }
};
