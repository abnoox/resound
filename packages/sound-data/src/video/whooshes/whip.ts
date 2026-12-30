import type { RawSound } from "../../types";

export const whip: RawSound = {
  id: "whip",
  name: "Whip",
  category: "whooshes",
  description: "A sharp, quick whip for snappy cuts.",
  tags: "whoosh whip fast snap swipe",
  recipe: {
    duration: 0.24,
    seed: 125,
    loudness: -16.5,
    lowpass: 7500,
    highpass: 300,
    reverb: {
      mix: 0.08,
      decay: 0.4,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: 0,
        pan: {
          from: -0.8,
          to: 0.8,
          time: 0.2
        },
        filter: {
          type: "bandpass",
          freq: {
            points: [
              [0, 1200],
              [0.1, 3200],
              [0.2, 1000]
            ]
          },
          q: 1.4
        },
        env: {
          attack: 0.08,
          rise: 2.2,
          decay: 0.08,
          curve: 4
        }
      },
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: -16,
        filter: {
          type: "bandpass",
          freq: {
            points: [
              [0, 600],
              [0.1, 1400],
              [0.2, 700]
            ]
          },
          q: 0.7
        },
        env: {
          attack: 0.08,
          rise: 2.2,
          decay: 0.08,
          curve: 4
        }
      }
    ]
  }
};
