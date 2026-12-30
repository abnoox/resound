import type { RawSound } from "../../types";
import { advance } from "./advance";
import { retreat } from "./retreat";
import { tab } from "./tab";
import { leaf } from "./leaf";
import { dive } from "./dive";
import { popover } from "./popover";

export const navigateSounds: RawSound[] = [
  advance,
  retreat,
  tab,
  leaf,
  dive,
  popover,
];
