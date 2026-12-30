import type { RawSound } from "../../types";

export const studio: RawSound = {
  id: "studio",
  name: "Studio",
  category: "ambience",
  description: "A quiet room tone to fill silence.",
  tags: "room tone silence fill ambience quiet",
  recipe: {
    duration: 7,
    seed: 324,
    loudness: -30,
    lowpass: 4500,
    highpass: 80,
    width: 0.8,
    layers: [
      {
        type: "tone",
        freq: 60,
        gain: -18,
        env: {
          attack: 1.2,
          hold: 4.6,
          decay: 1.2,
          curve: 3
        }
      },
      {
        type: "tone",
        freq: 90,
        gain: -26,
        env: {
          attack: 1.2,
          hold: 4.6,
          decay: 1.2,
          curve: 3
        }
      },
      {
        type: "noise",
        color: "white",
        gain: -22,
        filter: {
          type: "bandpass",
          freq: 1800,
          q: 0.5
        },
        env: {
          attack: 1.2,
          hold: 4.6,
          decay: 1.2,
          curve: 3
        }
      }
    ]
  }
};
