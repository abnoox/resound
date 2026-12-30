import type { RawSound } from "../../types";

export const tab: RawSound = {
  id: "tab",
  name: "Tab",
  category: "navigate",
  description: "A crisp little flick for switching tabs.",
  tags: "tab switch segment navigation flick",
  recipe: {
    duration: 0.09,
    seed: 203,
    loudness: -21,
    lowpass: 6500,
    highpass: 350,
    reverb: {
      mix: 0.05,
      decay: 0.15,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: 0,
        filter: {
          type: "bandpass",
          freq: {
            from: 1200,
            to: 2400,
            time: 0.03,
            curve: 2
          },
          q: 1
        },
        env: {
          attack: 0.004,
          rise: 1.5,
          decay: 0.03,
          curve: 5
        }
      },
      {
        type: "tone",
        freq: 1568,
        at: 0,
        gain: -16,
        env: {
          attack: 0.002,
          decay: 0.035,
          curve: 6
        }
      }
    ]
  }
};
