import type { RawSound } from "../../types";

export const cushion: RawSound = {
  id: "cushion",
  name: "Cushion",
  category: "impacts",
  description: "A muffled, padded thump for gentle cuts.",
  tags: "impact thump hit muted short",
  recipe: {
    duration: 0.45,
    seed: 112,
    loudness: -15,
    lowpass: 2200,
    highpass: 30,
    reverb: {
      mix: 0.12,
      decay: 0.8,
      predelay: 0.01,
      damp: 2000
    },
    layers: [
      {
        type: "tone",
        freq: {
          from: 110,
          to: 64,
          time: 0.12,
          curve: 3
        },
        env: {
          attack: 0.003,
          decay: 0.3,
          curve: 5
        }
      },
      {
        type: "tone",
        freq: {
          from: 260,
          to: 150,
          time: 0.06,
          curve: 3
        },
        gain: 2,
        env: {
          attack: 0.003,
          decay: 0.1,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "pink",
        gain: -10,
        filter: {
          type: "lowpass",
          freq: {
            from: 900,
            to: 250,
            time: 0.08
          },
          q: 0.6
        },
        env: {
          attack: 0.002,
          decay: 0.06,
          curve: 5
        }
      }
    ]
  }
};
