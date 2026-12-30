import type { RawSound } from "../../types";

export const drift: RawSound = {
  id: "drift",
  name: "Drift",
  category: "whooshes",
  description: "A slow, airy pass with a gentle tail.",
  tags: "whoosh slow air wind",
  recipe: {
    duration: 2,
    seed: 123,
    loudness: -17,
    lowpass: 8000,
    highpass: 250,
    width: 1,
    reverb: {
      mix: 0.18,
      decay: 1.2,
      predelay: 0.01,
      damp: 4000
    },
    layers: [
      {
        type: "noise",
        color: "white",
        pan: {
          from: -1,
          to: 1,
          time: 1.8
        },
        filter: {
          type: "bandpass",
          freq: {
            points: [
              [0, 800],
              [1, 3200],
              [1.9, 900]
            ]
          },
          q: 3
        },
        env: {
          attack: 0.5,
          rise: 1.5,
          decay: 1,
          curve: 3
        }
      },
      {
        type: "noise",
        color: "brown",
        gain: -24,
        filter: {
          type: "lowpass",
          freq: 180,
          q: 0.6
        },
        env: {
          attack: 0.4,
          rise: 1.5,
          decay: 0.9,
          curve: 3
        }
      },
      {
        type: "tone",
        freq: 196,
        gain: -18,
        env: {
          attack: 0.8,
          hold: 0.3,
          decay: 0.9,
          curve: 3
        }
      }
    ],
    echo: {
      time: 0.16,
      feedback: 0.22,
      mix: 0.1,
      damp: 1800
    }
  }
};
