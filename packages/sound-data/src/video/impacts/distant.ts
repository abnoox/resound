import type { RawSound } from "../../types";

export const distant: RawSound = {
  id: "distant",
  name: "Distant",
  category: "impacts",
  description: "A far-off boom with a long echo.",
  tags: "impact distant far boom echo atmosphere",
  recipe: {
    duration: 2.2,
    seed: 120,
    loudness: -15,
    lowpass: 1000,
    highpass: 28,
    echo: {
      time: 0.42,
      feedback: 0.55,
      mix: 0.4,
      damp: 900
    },
    reverb: {
      mix: 0.55,
      decay: 4,
      predelay: 0.04,
      damp: 1500,
      lowcut: 120
    },
    layers: [
      {
        type: "tone",
        freq: {
          from: 60,
          to: 34,
          time: 0.9,
          curve: 3
        },
        at: 0.12,
        gain: 0,
        env: {
          attack: 0.02,
          decay: 1.4,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "brown",
        filter: {
          type: "lowpass",
          freq: {
            from: 300,
            to: 100,
            time: 0.6
          },
          q: 0.6
        },
        env: {
          attack: 0.005,
          decay: 1,
          curve: 4
        },
        at: 0.15
      },
      {
        type: "noise",
        color: "pink",
        gain: -10,
        filter: {
          type: "lowpass",
          freq: 700,
          q: 0.6
        },
        env: {
          attack: 0.003,
          decay: 0.2,
          curve: 5
        },
        at: 0.1
      }
    ]
  }
};
