import type { RawSound } from "../../types";

export const vanish: RawSound = {
  id: "vanish",
  name: "Vanish",
  category: "titles",
  description: "A soft airy fade for text disappearing.",
  tags: "vanish disappear fade out text title",
  recipe: {
    duration: 0.5,
    seed: 338,
    loudness: -19,
    lowpass: 8000,
    highpass: 300,
    reverb: {
      mix: 0.2,
      decay: 0.8,
      predelay: 0.01,
      damp: 7000
    },
    layers: [
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: 0,
        filter: {
          type: "bandpass",
          freq: {
            from: 3800,
            to: 900,
            time: 0.42,
            curve: 2
          },
          q: 0.7
        },
        env: {
          attack: 0.08,
          rise: 1.2,
          decay: 0.36,
          curve: 4
        }
      },
      {
        type: "tone",
        freq: {
          from: 1318.51,
          to: 659.25,
          time: 0.36,
          curve: 2
        },
        gain: -10,
        env: {
          attack: 0.06,
          decay: 0.34,
          curve: 4
        }
      }
    ]
  }
};
