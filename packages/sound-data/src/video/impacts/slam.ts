import type { RawSound } from "../../types";

export const slam: RawSound = {
  id: "slam",
  name: "Slam",
  category: "impacts",
  description: "A tight, punchy hit for hard cuts.",
  tags: "impact hit punch slam hard cut",
  recipe: {
    duration: 0.4,
    seed: 115,
    loudness: -13.5,
    lowpass: 8000,
    highpass: 80,
    drive: 0.8,
    reverb: {
      mix: 0.12,
      decay: 0.7,
      predelay: 0.01,
      damp: 3000
    },
    layers: [
      {
        type: "tone",
        freq: {
          from: 140,
          to: 70,
          time: 0.1,
          curve: 3
        },
        at: 0,
        gain: 0,
        env: {
          attack: 0.004,
          decay: 0.25,
          curve: 5
        }
      },
      {
        type: "tone",
        freq: {
          from: 210,
          to: 120,
          time: 0.06,
          curve: 3
        },
        env: {
          attack: 0.002,
          decay: 0.16,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "pink",
        gain: -4,
        filter: {
          type: "lowpass",
          freq: {
            from: 3500,
            to: 600,
            time: 0.06
          },
          q: 0.6
        },
        env: {
          attack: 0.001,
          decay: 0.05,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: -4,
        punch: true,
        filter: [
          {
            type: "bandpass",
            freq: 2600,
            q: 0.6
          },
          {
            type: "lowpass",
            freq: 3120,
            q: 0.5
          }
        ],
        env: {
          attack: 0.001,
          decay: 0.02,
          curve: 6
        }
      }
    ]
  }
};
