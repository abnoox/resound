import type { RawSound } from "../../types";

export const orbit: RawSound = {
  id: "orbit",
  name: "Orbit",
  category: "progress",
  description: "A circling shimmer for syncing.",
  tags: "sync refresh update circle loop",
  recipe: {
    duration: 0.52,
    seed: 227,
    loudness: -20,
    lowpass: 8000,
    reverb: {
      mix: 0.18,
      decay: 0.6,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "tone",
        freq: 659.25,
        pan: {
          points: [
            [0, -0.9],
            [0.12, 0.9],
            [0.24, -0.9],
            [0.36, 0.9]
          ]
        },
        tremolo: {
          rate: 9,
          depth: 0.4
        },
        env: {
          attack: 0.08,
          decay: 0.32,
          curve: 4
        }
      },
      {
        type: "tone",
        freq: 987.77,
        gain: -6,
        pan: {
          points: [
            [0, 0.9],
            [0.12, -0.9],
            [0.24, 0.9],
            [0.36, -0.9]
          ]
        },
        tremolo: {
          rate: 9,
          depth: 0.4
        },
        env: {
          attack: 0.1,
          decay: 0.3,
          curve: 4
        }
      }
    ]
  }
};
