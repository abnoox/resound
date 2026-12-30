import type { RawSound } from "../../types";
import { inhale } from "./inhale";
import { exhale } from "./exhale";
import { shimmer } from "./shimmer";
import { rewind } from "./rewind";
import { slowdown } from "./slowdown";
import { wipe } from "./wipe";
import { zoom } from "./zoom";
import { dissolve } from "./dissolve";
import { portal } from "./portal";

export const transitionsSounds: RawSound[] = [
  inhale,
  exhale,
  shimmer,
  rewind,
  slowdown,
  wipe,
  zoom,
  dissolve,
  portal,
];
