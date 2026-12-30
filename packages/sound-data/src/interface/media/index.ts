import type { RawSound } from "../../types";
import { roll } from "./roll";
import { hold } from "./hold";
import { tally } from "./tally";
import { wrap } from "./wrap";
import { shutter } from "./shutter";
import { skip } from "./skip";
import { level } from "./level";

export const mediaSounds: RawSound[] = [
  roll,
  hold,
  tally,
  wrap,
  shutter,
  skip,
  level,
];
