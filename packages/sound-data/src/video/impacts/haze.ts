import type { RawSound } from "../../types";

export const haze: RawSound = {
  id: "haze",
  name: "Haze",
  category: "impacts",
  description: "A soft low boom that fades into air.",
  tags: "impact boom sub low atmosphere",
  recipe: {
    duration: 3.6,
    seed: 113,
    loudness: -15,
    lowpass: 6000,
    highpass: 100,
    width: 0.8,
    reverb: {
      mix: 0.4,
      decay: 3.5,
      predelay: 0.02,
      damp: 3000
    },
    layers: [
      {
        type: "tone",
        freq: {
          from: 90,
          to: 48,
          time: 1,
          curve: 3
        },
        env: {
          attack: 0.006,
          decay: 2.8,
          curve: 5
        },
        gain: -22
      },
      {
        type: "tone",
        freq: {
          from: 240,
          to: 130,
          time: 0.5,
          curve: 3
        },
        gain: -20,
        env: {
          attack: 0.006,
          decay: 0.8,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "pink",
        gain: -8,
        filter: {
          type: "lowpass",
          freq: {
            from: 700,
            to: 200,
            time: 0.3
          },
          q: 0.6
        },
        env: {
          attack: 0.005,
          decay: 0.35,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "brown",
        gain: -14,
        filter: {
          type: "lowpass",
          freq: {
            from: 260,
            to: 90,
            time: 0.4
          },
          q: 0.6
        },
        env: {
          attack: 0.004,
          decay: 0.5,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "pink",
        gain: 0,
        filter: [
          {
            type: "highpass",
            freq: 2200,
            q: 0.7
          },
          {
            type: "lowpass",
            freq: 5500,
            q: 0.5
          }
        ],
        env: {
          attack: 0.25,
          decay: 2.8,
          curve: 4
        }
      }
    ]
  }
};
