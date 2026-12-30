import type { RawSound } from "../../types";
import { dispatch } from "./dispatch";
import { bubble } from "./bubble";
import { ellipsis } from "./ellipsis";
import { wink } from "./wink";
import { callout } from "./callout";
import { receipt } from "./receipt";
import { huddle } from "./huddle";

export const messageSounds: RawSound[] = [
  dispatch,
  bubble,
  ellipsis,
  wink,
  callout,
  receipt,
  huddle,
];
