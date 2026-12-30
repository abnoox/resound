import type { RawSound } from "../../types";
import { bitflip } from "./bitflip";
import { snow } from "./snow";
import { data } from "./data";
import { scramble } from "./scramble";
import { tracking } from "./tracking";
import { corrupt } from "./corrupt";
import { zap } from "./zap";
import { pixel } from "./pixel";

export const glitchesSounds: RawSound[] = [
  bitflip,
  snow,
  data,
  scramble,
  tracking,
  corrupt,
  zap,
  pixel,
];
