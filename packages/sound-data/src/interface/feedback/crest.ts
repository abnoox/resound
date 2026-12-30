import type { RawSound } from "../../types";

export const crest: RawSound = {
  id: "crest",
  name: "Crest",
  category: "feedback",
  description: "A brighter four note lift for bigger wins.",
  tags: "success achievement celebrate win level up",
  recipe: {
    duration: 1.35,
    seed: 42,
    loudness: -17,
    lowpass: 8000,
    reverb: {
      mix: 0.2,
      decay: 0.95,
      predelay: 0.01,
      damp: 6000
    },
    layers: [
      {
        type: "tone",
        freq: 523.25,
        at: 0,
        gain: 0,
        partials: [
          [1, 1, 1],
          [2, 0.16, 0.55],
          [3, 0.04, 0.35]
        ],
        env: {
          attack: 0.004,
          decay: 0.32,
          curve: 6
        }
      },
      {
        type: "tone",
        freq: 659.25,
        at: 0.075,
        gain: 0,
        partials: [
          [1, 1, 1],
          [2, 0.16, 0.55],
          [3, 0.04, 0.35]
        ],
        env: {
          attack: 0.004,
          decay: 0.38,
          curve: 6
        }
      },
      {
        type: "tone",
        freq: 783.99,
        at: 0.15,
        gain: 0,
        partials: [
          [1, 1, 1],
          [2, 0.16, 0.55],
          [3, 0.04, 0.35]
        ],
        env: {
          attack: 0.004,
          decay: 0.5,
          curve: 6
        }
      },
      {
        type: "tone",
        freq: 1046.5,
        at: 0.225,
        gain: -3,
        partials: [
          [1, 1, 1],
          [2, 0.16, 0.55],
          [3, 0.04, 0.35]
        ],
        env: {
          attack: 0.004,
          decay: 0.75,
          curve: 6
        }
      }
    ]
  }
};
