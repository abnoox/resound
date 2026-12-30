import type { RawSound } from "../../types";

export const tally: RawSound = {
  id: "tally",
  name: "Tally",
  category: "media",
  description: "A clear double beep when recording starts.",
  tags: "record start recording camera beep",
  recipe: {
    duration: 0.25,
    seed: 243,
    loudness: -19,
    lowpass: 7000,
    reverb: {
      mix: 0.08,
      decay: 0.25,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "tone",
        freq: 880,
        at: 0,
        partials: [
          [1, 1, 1],
          [2, 0.1, 0.6]
        ],
        env: {
          attack: 0.005,
          hold: 0.04,
          decay: 0.05,
          curve: 5
        }
      },
      {
        type: "tone",
        freq: 880,
        at: 0.11,
        partials: [
          [1, 1, 1],
          [2, 0.1, 0.6]
        ],
        env: {
          attack: 0.005,
          hold: 0.04,
          decay: 0.05,
          curve: 5
        }
      }
    ]
  }
};
