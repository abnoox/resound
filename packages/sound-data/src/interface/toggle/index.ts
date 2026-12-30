import type { RawSound } from "../../types";
import { clasp } from "./clasp";
import { unclasp } from "./unclasp";
import { check } from "./check";
import { daylight } from "./daylight";
import { nightfall } from "./nightfall";
import { rocker } from "./rocker";
import { spring } from "./spring";

export const toggleSounds: RawSound[] = [
  clasp,
  unclasp,
  check,
  daylight,
  nightfall,
  rocker,
  spring,
];
