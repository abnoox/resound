import type { RawSound } from "../../types";

export const thunder: RawSound = {
  id: "thunder",
  name: "Thunder",
  category: "impacts",
  description: "A deep cinematic boom with a long rumble.",
  tags: "impact boom thunder rumble cinematic deep",
  recipe: {
    duration: 5,
    seed: 114,
    loudness: -14,
    lowpass: 3000,
    highpass: 25,
    drive: 0.1,
    width: 0.8,
    reverb: {
      mix: 0.45,
      decay: 4.5,
      predelay: 0.02,
      damp: 2000
    },
    layers: [
      {
        type: "tone",
        freq: {
          from: 48,
          to: 24,
          time: 1.6,
          curve: 3
        },
        at: 0,
        gain: 0,
        env: {
          attack: 0.004,
          decay: 3.2,
          curve: 5
        }
      },
      {
        type: "tone",
        freq: {
          from: 140,
          to: 70,
          time: 0.4,
          curve: 3
        },
        gain: -10,
        env: {
          attack: 0.004,
          decay: 0.7,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "brown",
        gain: -2,
        tremolo: {
          rate: 3.5,
          depth: 0.7
        },
        filter: {
          type: "lowpass",
          freq: {
            from: 500,
            to: 120,
            time: 3
          },
          q: 0.6
        },
        env: {
          attack: 0.01,
          decay: 4.5,
          curve: 3
        }
      },
      {
        type: "noise",
        color: "pink",
        gain: -16,
        filter: {
          type: "lowpass",
          freq: {
            from: 1800,
            to: 300,
            time: 0.3
          },
          q: 0.6
        },
        env: {
          attack: 0.003,
          decay: 0.25,
          curve: 5
        }
      }
    ],
    echo: {
      time: 0.5,
      feedback: 0.3,
      mix: 0.2,
      damp: 600
    }
  }
};
