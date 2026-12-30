import type { RawSound } from "../../types";

export const velvet: RawSound = {
  id: "velvet",
  name: "Velvet",
  category: "impacts",
  description: "A soft, round hit with a warm low tail.",
  tags: "impact hit boom cinematic soft",
  recipe: {
    duration: 2.3,
    seed: 111,
    loudness: -14,
    lowpass: 4200,
    highpass: 160,
    drive: 0.12,
    reverb: {
      mix: 0.22,
      decay: 2.2,
      predelay: 0.015,
      damp: 2600
    },
    layers: [
      {
        type: "tone",
        freq: {
          from: 115,
          to: 60,
          time: 0.75,
          curve: 3
        },
        env: {
          attack: 0.004,
          decay: 2,
          curve: 5
        }
      },
      {
        type: "tone",
        freq: {
          from: 260,
          to: 140,
          time: 0.35,
          curve: 3
        },
        gain: -3,
        env: {
          attack: 0.004,
          decay: 0.3,
          curve: 5
        }
      },
      {
        type: "tone",
        freq: {
          from: 380,
          to: 226,
          time: 0.2,
          curve: 3
        },
        gain: -18,
        env: {
          attack: 0.004,
          decay: 0.18,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "pink",
        gain: -12,
        filter: {
          type: "lowpass",
          freq: {
            from: 1100,
            to: 300,
            time: 0.12
          },
          q: 0.6
        },
        env: {
          attack: 0.003,
          decay: 0.1,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "brown",
        gain: -8,
        filter: {
          type: "lowpass",
          freq: {
            from: 420,
            to: 120,
            time: 0.2
          },
          q: 0.6
        },
        env: {
          attack: 0.003,
          decay: 0.25,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "pink",
        gain: -28,
        filter: {
          type: "bandpass",
          freq: 900,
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
