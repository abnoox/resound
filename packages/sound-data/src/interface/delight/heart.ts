import type { RawSound } from "../../types";

export const heart: RawSound = {
  id: "heart",
  name: "Heart",
  category: "delight",
  description: "A warm double pulse for likes and favorites.",
  tags: "like heart favorite love react",
  recipe: {
    duration: 0.5,
    seed: 255,
    loudness: -19,
    lowpass: 1200,
    reverb: {
      mix: 0.08,
      decay: 0.4,
      predelay: 0.01,
      damp: 4000
    },
    layers: [
      {
        type: "tone",
        freq: {
          from: 120,
          to: 70,
          time: 0.05,
          curve: 3
        },
        env: {
          attack: 0.003,
          decay: 0.12,
          curve: 5
        }
      },
      {
        type: "tone",
        freq: {
          from: 105,
          to: 60,
          time: 0.05,
          curve: 3
        },
        at: 0.16,
        gain: -2,
        env: {
          attack: 0.003,
          decay: 0.16,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "brown",
        gain: -16,
        filter: {
          type: "lowpass",
          freq: 220,
          q: 0.6
        },
        env: {
          attack: 0.003,
          decay: 0.08,
          curve: 5
        }
      }
    ]
  }
};
