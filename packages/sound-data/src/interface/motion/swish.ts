import type { RawSound } from "../../types";

export const swish: RawSound = {
  id: "swish",
  name: "Swish",
  category: "motion",
  description: "A short, airy swipe for sliding panels.",
  tags: "swipe slide carousel panel transition",
  recipe: {
    duration: 0.24,
    seed: 61,
    loudness: -19,
    lowpass: 7000,
    highpass: 300,
    reverb: {
      mix: 0.06,
      decay: 0.3,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "noise",
        color: "white",
        pan: {
          from: -0.8,
          to: 0.8,
          time: 0.18
        },
        filter: {
          type: "bandpass",
          freq: {
            points: [
              [0, 900],
              [0.08, 3200],
              [0.18, 1400]
            ]
          },
          q: 1.6
        },
        env: {
          attack: 0.06,
          rise: 1.8,
          decay: 0.1,
          curve: 4
        }
      }
    ]
  }
};
