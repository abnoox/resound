import type { RawSound } from "../../types";

export const rewind: RawSound = {
  id: "rewind",
  name: "Rewind",
  category: "transitions",
  description: "A quick tape rewind for flashbacks.",
  tags: "rewind tape flashback reverse retro transition",
  recipe: {
    duration: 0.8,
    seed: 134,
    loudness: -17,
    lowpass: 4500,
    highpass: 200,
    reverb: {
      mix: 0.08,
      decay: 0.4,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "tone",
        wave: "sawtooth",
        freq: {
          from: 400,
          to: 900,
          time: 0.7,
          curve: 1.2
        },
        tremolo: {
          rate: 28,
          depth: 0.6
        },
        filter: {
          type: "lowpass",
          freq: 2600,
          q: 0.8
        },
        gain: -6,
        env: {
          attack: 0.05,
          hold: 0.55,
          decay: 0.1,
          curve: 4
        }
      },
      {
        type: "tone",
        wave: "triangle",
        freq: {
          from: 520,
          to: 1200,
          time: 0.7,
          curve: 1.2
        },
        vibrato: {
          rate: 13,
          depth: 60
        },
        gain: -12,
        filter: {
          type: "lowpass",
          freq: 3000,
          q: 0.6
        },
        env: {
          attack: 0.05,
          hold: 0.55,
          decay: 0.1,
          curve: 4
        }
      },
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: -10,
        filter: {
          type: "bandpass",
          freq: {
            from: 900,
            to: 2600,
            time: 0.72,
            curve: 2
          },
          q: 0.6
        },
        env: {
          attack: 0.05,
          rise: 1.5,
          hold: 0.55,
          decay: 0.1,
          curve: 4
        }
      }
    ]
  }
};
