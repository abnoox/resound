import type { RawSound } from "../../types";
import { chime } from "./chime";
import { lantern } from "./lantern";
import { ping } from "./ping";
import { ripple } from "./ripple";
import { arrive } from "./arrive";
import { cue } from "./cue";
import { signal } from "./signal";
import { tine } from "./tine";

export const notifySounds: RawSound[] = [
  chime,
  lantern,
  ping,
  ripple,
  arrive,
  cue,
  signal,
  tine,
];
