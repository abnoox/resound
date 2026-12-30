import type { RawSound } from "../../types";
import { plunge } from "./plunge";
import { descent } from "./descent";
import { sink } from "./sink";
import { quake } from "./quake";
import { fall } from "./fall";
import { dip } from "./dip";
import { gravity } from "./gravity";

export const dropsSounds: RawSound[] = [
  plunge,
  descent,
  sink,
  quake,
  fall,
  dip,
  gravity,
];
