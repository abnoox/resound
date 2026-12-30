import type { RawSound } from "../../types";

export const unease: RawSound = {
  id: "unease",
  name: "Unease",
  category: "tension",
  description: "A low, uneasy drone.",
  tags: "drone tension uneasy dark horror suspense",
  recipe: {
    duration: 4,
    seed: 363,
    loudness: -17,
    lowpass: 3500,
    highpass: 30,
    width: 0.9,
    reverb: {
      mix: 0.3,
      decay: 2.2,
      predelay: 0.01,
      damp: 2500
    },
    layers: [
      {
        type: "tone",
        wave: "sawtooth",
        voices: 2,
        detune: 8,
        freq: 146.83,
        gain: 0,
        filter: {
          type: "lowpass",
          freq: 300,
          q: 0.7
        },
        env: {
          attack: 1.5,
          hold: 0.2,
          decay: 2,
          curve: 3
        }
      },
      {
        type: "tone",
        wave: "sawtooth",
        voices: 2,
        detune: 8,
        freq: 155.56,
        gain: -2,
        filter: {
          type: "lowpass",
          freq: 300,
          q: 0.7
        },
        env: {
          attack: 1.5,
          hold: 0.2,
          decay: 2,
          curve: 3
        }
      },
      {
        type: "tone",
        freq: 880,
        tremolo: {
          rate: 4.5,
          depth: 0.5
        },
        gain: -18,
        env: {
          attack: 1.5,
          hold: 0.2,
          decay: 2,
          curve: 3
        }
      },
      {
        type: "tone",
        freq: 932.33,
        tremolo: {
          rate: 5.5,
          depth: 0.5
        },
        gain: -20,
        env: {
          attack: 1.5,
          hold: 0.2,
          decay: 2,
          curve: 3
        }
      },
      {
        type: "noise",
        color: "brown",
        gain: -10,
        filter: {
          type: "lowpass",
          freq: 250,
          q: 0.6
        },
        env: {
          attack: 1.5,
          hold: 0.2,
          decay: 2,
          curve: 3
        }
      }
    ]
  }
};
