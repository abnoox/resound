import type { RawSound } from "../../types";
import { keycap } from "./keycap";
import { chiclet } from "./chiclet";
import { thock } from "./thock";
import { enter } from "./enter";
import { erase } from "./erase";
import { fill } from "./fill";

export const typeSounds: RawSound[] = [
  keycap,
  chiclet,
  thock,
  enter,
  erase,
  fill,
];
