import type { RawSound } from "../../types";

export const fill: RawSound = {
  id: "fill",
  name: "Fill",
  category: "type",
  description: "A smooth rising tick for accepting a suggestion.",
  tags: "autocomplete suggestion accept fill complete",
  recipe: {
    duration: 0.09,
    seed: 76,
    loudness: -21,
    lowpass: 6000,
    reverb: {
      mix: 0.08,
      decay: 0.25,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "tone",
        freq: {
          from: 520,
          to: 740,
          time: 0.025,
          curve: 2
        },
        partials: [
          [1, 1, 1],
          [2.76, 0.08, 0.4]
        ],
        env: {
          attack: 0.002,
          decay: 0.05,
          curve: 5
        }
      },
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: -28,
        filter: {
          type: "bandpass",
          freq: {
            from: 2400,
            to: 4200,
            time: 0.03,
            curve: 2
          },
          q: 1
        },
        env: {
          attack: 0.01,
          rise: 1.5,
          decay: 0.02,
          curve: 5
        }
      }
    ]
  }
};
