import type { RawSound } from "../../types";
import { dawn } from "./dawn";
import { dusk } from "./dusk";
import { seal } from "./seal";
import { release } from "./release";
import { plug } from "./plug";
import { unplug } from "./unplug";
import { ember } from "./ember";

export const systemSounds: RawSound[] = [
  dawn,
  dusk,
  seal,
  release,
  plug,
  unplug,
  ember,
];
