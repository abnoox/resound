import type { RawSound } from "../../types";
import { pickup } from "./pickup";
import { place } from "./place";
import { snap } from "./snap";
import { shuffle } from "./shuffle";
import { hover } from "./hover";
import { rebound } from "./rebound";
import { stack } from "./stack";

export const dragSounds: RawSound[] = [
  pickup,
  place,
  snap,
  shuffle,
  hover,
  rebound,
  stack,
];
