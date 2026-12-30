import type { RawSound } from "../../types";
import { KEYCAP } from "../../samples/index";

export const erase: RawSound = {
  id: "erase",
  name: "Erase",
  category: "type",
  description: "A softer key with a little sweep, for delete and backspace.",
  tags: "delete backspace erase remove keyboard key recorded",
  recipe: {
    duration: 0.16,
    seed: 75,
    loudness: -24,
    highpass: 260,
    lowpass: 5200,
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
        pitch: -5,
        env: {
          attack: 0.0015,
          hold: 0.03,
          decay: 0.06,
          curve: 4
        }
      },
      {
        type: "noise",
        color: "pink",
        at: 0.01,
        gain: -10,
        filter: {
          type: "bandpass",
          freq: {
            from: 1400,
            to: 700,
            time: 0.05,
            curve: 2
          },
          q: 1
        },
        env: {
          attack: 0.01,
          rise: 1.5,
          decay: 0.035,
          curve: 5
        }
      }
    ]
  }
};
