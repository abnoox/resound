import type { RawSound } from "../../types";

export const mark: RawSound = {
  id: "mark",
  name: "Mark",
  category: "progress",
  description: "A soft plucked tick for each completed step.",
  tags: "step complete progress tick checklist",
  recipe: {
    duration: 0.28,
    seed: 221,
    loudness: -20,
    lowpass: 4800,
    reverb: {
      mix: 0.2,
      decay: 0.6,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "tone",
        freq: 523.25,
        at: 0,
        gain: 0,
        partials: [
          [1, 1, 1],
          [2, 0.18, 0.55],
          [3, 0.07, 0.35],
          [4, 0.03, 0.22],
          [5, 0.012, 0.15]
        ],
        env: {
          attack: 0.0015,
          decay: 0.3,
          curve: 6
        }
      }
    ]
  }
};
