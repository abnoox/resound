import type { RawSound } from "../../types";
import { bloom } from "./bloom";
import { crest } from "./crest";
import { shrug } from "./shrug";
import { nudge } from "./nudge";
import { settle } from "./settle";
import { shake } from "./shake";
import { hint } from "./hint";
import { undo } from "./undo";

export const feedbackSounds: RawSound[] = [
  bloom,
  crest,
  shrug,
  nudge,
  settle,
  shake,
  hint,
  undo,
];
