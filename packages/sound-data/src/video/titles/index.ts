import type { RawSound } from "../../types";
import { caption } from "./caption";
import { appear } from "./appear";
import { tickertape } from "./tickertape";
import { slide } from "./slide";
import { counter } from "./counter";
import { banner } from "./banner";
import { stamp } from "./stamp";
import { vanish } from "./vanish";

export const titlesSounds: RawSound[] = [
  caption,
  appear,
  tickertape,
  slide,
  counter,
  banner,
  stamp,
  vanish,
];
