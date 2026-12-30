import type { RawSound } from "../../types";

export const settle: RawSound = {
  id: "settle",
  name: "Settle",
  category: "feedback",
  description: "A single warm note that quietly says done.",
  tags: "success done complete minimal confirm",
  recipe: {
    duration: 0.9,
    seed: 45,
    loudness: -18.5,
    lowpass: 4500,
    reverb: {
      mix: 0.25,
      decay: 1,
      predelay: 0.01,
      damp: 5500
    },
    layers: [
      {
        type: "tone",
        freq: 392,
        at: 0,
        gain: 0,
        partials: [
          [1, 1, 1],
          [2, 0.072, 0.55],
          [3, 0.018, 0.35]
        ],
        env: {
          attack: 0.004,
          decay: 0.7,
          curve: 6
        }
      },
      {
        type: "tone",
        freq: 196,
        gain: -16,
        env: {
          attack: 0.01,
          decay: 0.5,
          curve: 5
        }
      },
      {
        type: "tone",
        freq: 587.33,
        at: 0.004,
        gain: -20,
        partials: [
          [1, 1, 1],
          [2, 0.032, 0.55],
          [3, 0.008, 0.35]
        ],
        env: {
          attack: 0.004,
          decay: 0.45,
          curve: 6
        }
      }
    ]
  }
};
