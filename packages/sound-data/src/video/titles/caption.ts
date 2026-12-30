import type { RawSound } from "../../types";
import { KEYCAP } from "../../samples/index";

export const caption: RawSound = {
  id: "caption",
  name: "Caption",
  category: "titles",
  description: "Real key clicks for type-on titles.",
  tags: "typing typewriter type on title text keyboard recorded",
  recipe: {
    duration: 0.95,
    seed: 331,
    samples: KEYCAP,
    loudness: -20,
    highpass: 160,
    lowpass: 9500,
    reverb: {
      mix: 0.05,
      decay: 0.2,
      predelay: 0.01,
      damp: 5000
    },
    layers: [
      {
        type: "sample",
        offset: 0,
        at: 0.0138,
        gain: -0.7343,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      },
      {
        type: "sample",
        offset: 1,
        at: 0.1036,
        gain: -1.551,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      },
      {
        type: "sample",
        offset: 2,
        at: 0.1709,
        gain: -1.2427,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      },
      {
        type: "sample",
        offset: 3,
        at: 0.2571,
        gain: -1.9189,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      },
      {
        type: "sample",
        offset: 4,
        at: 0.3459,
        gain: -1.0059,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      },
      {
        type: "sample",
        offset: 5,
        at: 0.4395,
        gain: -0.7141,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      },
      {
        type: "sample",
        offset: 6,
        at: 0.5146,
        gain: -0.5218,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      },
      {
        type: "sample",
        offset: 7,
        at: 0.6039,
        gain: -0.092,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      },
      {
        type: "sample",
        offset: 8,
        at: 0.6979,
        gain: -1.6546,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      },
      {
        type: "sample",
        offset: 9,
        at: 0.7735,
        gain: -1.9973,
        env: {
          attack: 0.0012,
          hold: 0.07,
          decay: 0.02,
          curve: 4
        }
      }
    ]
  }
};
