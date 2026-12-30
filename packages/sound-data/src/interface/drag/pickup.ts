import type { RawSound } from "../../types";

export const pickup: RawSound = {
  id: "pickup",
  name: "Pickup",
  category: "drag",
  description: "A soft lift as an item is picked up.",
  tags: "drag pick up lift grab start",
  recipe: {
    duration: 0.18,
    seed: 211,
    loudness: -20,
    lowpass: 7000,
    reverb: {
      mix: 0.08,
      decay: 0.3,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "tone",
        freq: {
          from: 392,
          to: 783.99,
          time: 0.06,
          curve: 2
        },
        at: 0,
        gain: -4,
        partials: [
          [1, 1, 1],
          [2, 0.2, 0.55],
          [3, 0.08, 0.35],
          [4, 0.035, 0.22],
          [5, 0.015, 0.15]
        ],
        env: {
          attack: 0.0015,
          decay: 0.08,
          curve: 6
        }
      },
      {
        type: "tone",
        freq: {
          from: 293.66,
          to: 587.33,
          time: 0.07,
          curve: 2
        },
        gain: -13,
        env: {
          attack: 0.02,
          decay: 0.1,
          curve: 4
        }
      },
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: -18,
        filter: {
          type: "bandpass",
          freq: {
            from: 1200,
            to: 3000,
            time: 0.07,
            curve: 2
          },
          q: 1.2
        },
        env: {
          attack: 0.03,
          rise: 1.5,
          decay: 0.06,
          curve: 4
        }
      }
    ]
  }
};
