import type { RawSound } from "../../types";
import { heartbeat } from "./heartbeat";
import { clockwork } from "./clockwork";
import { unease } from "./unease";
import { stalk } from "./stalk";
import { suspense } from "./suspense";
import { dread } from "./dread";
import { siren } from "./siren";
import { countdown } from "./countdown";

export const tensionSounds: RawSound[] = [
  heartbeat,
  clockwork,
  unease,
  stalk,
  suspense,
  dread,
  siren,
  countdown,
];
