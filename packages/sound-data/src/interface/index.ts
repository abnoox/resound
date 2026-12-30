import type { RawSound } from "../types";
import { pebble } from "./tap/pebble";
import { felt } from "./tap/felt";
import { nib } from "./tap/nib";
import { dew } from "./tap/dew";
import { bead } from "./select/bead";
import { notch } from "./select/notch";
import { halo } from "./select/halo";
import { clasp } from "./toggle/clasp";
import { unclasp } from "./toggle/unclasp";
import { check } from "./toggle/check";
import { bloom } from "./feedback/bloom";
import { crest } from "./feedback/crest";
import { shrug } from "./feedback/shrug";
import { nudge } from "./feedback/nudge";
import { chime } from "./notify/chime";
import { lantern } from "./notify/lantern";
import { ping } from "./notify/ping";
import { ripple } from "./notify/ripple";
import { swish } from "./motion/swish";
import { breeze } from "./motion/breeze";
import { sweep } from "./motion/sweep";
import { glide } from "./motion/glide";
import { keycap } from "./type/keycap";
import { chiclet } from "./type/chiclet";
import { thock } from "./type/thock";
import { dawn } from "./system/dawn";
import { dusk } from "./system/dusk";
import { seal } from "./system/seal";
import { puff } from "./tap/puff";
import { plush } from "./tap/plush";
import { boop } from "./tap/boop";
import { tink } from "./tap/tink";
import { pluck } from "./select/pluck";
import { dot } from "./select/dot";
import { petal } from "./select/petal";
import { marble } from "./select/marble";
import { daylight } from "./toggle/daylight";
import { nightfall } from "./toggle/nightfall";
import { rocker } from "./toggle/rocker";
import { spring } from "./toggle/spring";
import { settle } from "./feedback/settle";
import { shake } from "./feedback/shake";
import { hint } from "./feedback/hint";
import { undo } from "./feedback/undo";
import { arrive } from "./notify/arrive";
import { cue } from "./notify/cue";
import { signal } from "./notify/signal";
import { tine } from "./notify/tine";
import { flick } from "./motion/flick";
import { unfold } from "./motion/unfold";
import { fold } from "./motion/fold";
import { drawer } from "./motion/drawer";
import { enter } from "./type/enter";
import { erase } from "./type/erase";
import { fill } from "./type/fill";
import { release } from "./system/release";
import { plug } from "./system/plug";
import { unplug } from "./system/unplug";
import { ember } from "./system/ember";
import { advance } from "./navigate/advance";
import { retreat } from "./navigate/retreat";
import { tab } from "./navigate/tab";
import { leaf } from "./navigate/leaf";
import { dive } from "./navigate/dive";
import { popover } from "./navigate/popover";
import { pickup } from "./drag/pickup";
import { place } from "./drag/place";
import { snap } from "./drag/snap";
import { shuffle } from "./drag/shuffle";
import { hover } from "./drag/hover";
import { rebound } from "./drag/rebound";
import { stack } from "./drag/stack";
import { mark } from "./progress/mark";
import { pulse } from "./progress/pulse";
import { uplink } from "./progress/uplink";
import { downlink } from "./progress/downlink";
import { second } from "./progress/second";
import { summit } from "./progress/summit";
import { orbit } from "./progress/orbit";
import { dispatch } from "./message/dispatch";
import { bubble } from "./message/bubble";
import { ellipsis } from "./message/ellipsis";
import { wink } from "./message/wink";
import { callout } from "./message/callout";
import { receipt } from "./message/receipt";
import { huddle } from "./message/huddle";
import { roll } from "./media/roll";
import { hold } from "./media/hold";
import { tally } from "./media/tally";
import { wrap } from "./media/wrap";
import { shutter } from "./media/shutter";
import { skip } from "./media/skip";
import { level } from "./media/level";
import { coin } from "./delight/coin";
import { glimmer } from "./delight/glimmer";
import { upgrade } from "./delight/upgrade";
import { confetti } from "./delight/confetti";
import { heart } from "./delight/heart";
import { streak } from "./delight/streak";
import { treasure } from "./delight/treasure";

export const INTERFACE: RawSound[] = [
  pebble,
  felt,
  nib,
  dew,
  bead,
  notch,
  halo,
  clasp,
  unclasp,
  check,
  bloom,
  crest,
  shrug,
  nudge,
  chime,
  lantern,
  ping,
  ripple,
  swish,
  breeze,
  sweep,
  glide,
  keycap,
  chiclet,
  thock,
  dawn,
  dusk,
  seal,
  puff,
  plush,
  boop,
  tink,
  pluck,
  dot,
  petal,
  marble,
  daylight,
  nightfall,
  rocker,
  spring,
  settle,
  shake,
  hint,
  undo,
  arrive,
  cue,
  signal,
  tine,
  flick,
  unfold,
  fold,
  drawer,
  enter,
  erase,
  fill,
  release,
  plug,
  unplug,
  ember,
  advance,
  retreat,
  tab,
  leaf,
  dive,
  popover,
  pickup,
  place,
  snap,
  shuffle,
  hover,
  rebound,
  stack,
  mark,
  pulse,
  uplink,
  downlink,
  second,
  summit,
  orbit,
  dispatch,
  bubble,
  ellipsis,
  wink,
  callout,
  receipt,
  huddle,
  roll,
  hold,
  tally,
  wrap,
  shutter,
  skip,
  level,
  coin,
  glimmer,
  upgrade,
  confetti,
  heart,
  streak,
  treasure,
];

export { tapSounds } from "./tap/index";
export { selectSounds } from "./select/index";
export { toggleSounds } from "./toggle/index";
export { feedbackSounds } from "./feedback/index";
export { notifySounds } from "./notify/index";
export { motionSounds } from "./motion/index";
export { typeSounds } from "./type/index";
export { systemSounds } from "./system/index";
export { navigateSounds } from "./navigate/index";
export { dragSounds } from "./drag/index";
export { progressSounds } from "./progress/index";
export { messageSounds } from "./message/index";
export { mediaSounds } from "./media/index";
export { delightSounds } from "./delight/index";
