import type { RawSound } from "../../types";

export const silk: RawSound = {
  id: "silk",
  name: "Silk",
  category: "whooshes",
  description: "A smooth, silky swish like fabric.",
  tags: "whoosh silk fabric smooth soft swish",
  recipe: {
    duration: 0.45,
    seed: 129,
    loudness: -18,
    lowpass: 9000,
    highpass: 800,
    reverb: {
      mix: 0.12,
      decay: 0.6,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "noise",
        color: "white",
        at: 0,
        gain: 0,
        pan: {
          from: -0.6,
          to: 0.6,
          time: 0.38
        },
        filter: {
          type: "bandpass",
          freq: {
            points: [
              [0, 2600],
              [0.18, 3400],
              [0.38, 3000]
            ]
          },
          q: 0.6
        },
        env: {
          attack: 0.1,
          rise: 1.4,
          decay: 0.2,
          curve: 4
        }
      },
      {
        type: "noise",
        color: "pink",
        gain: -18,
        filter: [
          {
            type: "highpass",
            freq: 3500,
            q: 0.5
          },
          {
            type: "lowpass",
            freq: 7000,
            q: 0.5
          }
        ],
        env: {
          attack: 0.1,
          rise: 1.4,
          decay: 0.18,
          curve: 4
        }
      }
    ]
  }
};
