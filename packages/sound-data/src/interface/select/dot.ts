import type { RawSound } from "../../types";

export const dot: RawSound = {
  id: "dot",
  name: "Dot",
  category: "select",
  description: "A pure, minimal tone for radio buttons.",
  tags: "select radio option minimal pure tone",
  recipe: {
    duration: 0.13,
    seed: 25,
    loudness: -21,
    lowpass: 7000,
    reverb: {
      mix: 0.1,
      decay: 0.3,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "tone",
        freq: 659.25,
        wave: "sine",
        env: {
          attack: 0.001,
          decay: 0.05,
          curve: 6
        }
      },
      {
        type: "tone",
        freq: 987.77,
        gain: -14,
        at: 0.003,
        env: {
          attack: 0.001,
          decay: 0.026,
          curve: 6
        }
      }
    ]
  }
};
