import type { RawSound } from "../../types";

export const spring: RawSound = {
  id: "spring",
  name: "Spring",
  category: "toggle",
  description: "A playful springy wobble for fun toggles.",
  tags: "toggle playful spring boing wobble fun",
  recipe: {
    duration: 0.26,
    seed: 37,
    loudness: -19,
    lowpass: 5000,
    reverb: {
      mix: 0.08,
      decay: 0.3,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "tone",
        freq: {
          from: 440,
          to: 660,
          time: 0.05,
          curve: 2
        },
        vibrato: {
          rate: 28,
          depth: 85
        },
        env: {
          attack: 0.003,
          decay: 0.18,
          curve: 4
        }
      },
      {
        type: "tone",
        wave: "triangle",
        freq: {
          from: 220,
          to: 330,
          time: 0.05,
          curve: 2
        },
        vibrato: {
          rate: 28,
          depth: 85
        },
        gain: -12,
        filter: {
          type: "lowpass",
          freq: 1200,
          q: 0.6
        },
        env: {
          attack: 0.003,
          decay: 0.15,
          curve: 4
        }
      }
    ]
  }
};
