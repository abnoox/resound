import type { RawSound } from "../../types";
import { mark } from "./mark";
import { pulse } from "./pulse";
import { uplink } from "./uplink";
import { downlink } from "./downlink";
import { second } from "./second";
import { summit } from "./summit";
import { orbit } from "./orbit";

export const progressSounds: RawSound[] = [
  mark,
  pulse,
  uplink,
  downlink,
  second,
  summit,
  orbit,
];
