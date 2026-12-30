import type { RawSound } from "../types";
import { ascent } from "./risers/ascent";
import { lift } from "./risers/lift";
import { glow } from "./risers/glow";
import { velvet } from "./impacts/velvet";
import { cushion } from "./impacts/cushion";
import { haze } from "./impacts/haze";
import { gust } from "./whooshes/gust";
import { pass } from "./whooshes/pass";
import { drift } from "./whooshes/drift";
import { inhale } from "./transitions/inhale";
import { exhale } from "./transitions/exhale";
import { shimmer } from "./transitions/shimmer";
import { stardust } from "./accents/stardust";
import { reveal } from "./accents/reveal";
import { tide } from "./risers/tide";
import { spiral } from "./risers/spiral";
import { throttle } from "./risers/throttle";
import { aurora } from "./risers/aurora";
import { swell } from "./risers/swell";
import { strain } from "./risers/strain";
import { upswing } from "./risers/upswing";
import { thunder } from "./impacts/thunder";
import { slam } from "./impacts/slam";
import { anvil } from "./impacts/anvil";
import { timber } from "./impacts/timber";
import { crystal } from "./impacts/crystal";
import { braam } from "./impacts/braam";
import { distant } from "./impacts/distant";
import { swoop } from "./whooshes/swoop";
import { whip } from "./whooshes/whip";
import { spin } from "./whooshes/spin";
import { twin } from "./whooshes/twin";
import { gale } from "./whooshes/gale";
import { silk } from "./whooshes/silk";
import { backdraft } from "./whooshes/backdraft";
import { rewind } from "./transitions/rewind";
import { slowdown } from "./transitions/slowdown";
import { wipe } from "./transitions/wipe";
import { zoom } from "./transitions/zoom";
import { dissolve } from "./transitions/dissolve";
import { portal } from "./transitions/portal";
import { ding } from "./accents/ding";
import { spark } from "./accents/spark";
import { wand } from "./accents/wand";
import { stroke } from "./accents/stroke";
import { glint } from "./accents/glint";
import { focus } from "./accents/focus";
import { plunge } from "./drops/plunge";
import { descent } from "./drops/descent";
import { sink } from "./drops/sink";
import { quake } from "./drops/quake";
import { fall } from "./drops/fall";
import { dip } from "./drops/dip";
import { gravity } from "./drops/gravity";
import { bitflip } from "./glitches/bitflip";
import { snow } from "./glitches/snow";
import { data } from "./glitches/data";
import { scramble } from "./glitches/scramble";
import { tracking } from "./glitches/tracking";
import { corrupt } from "./glitches/corrupt";
import { zap } from "./glitches/zap";
import { pixel } from "./glitches/pixel";
import { nebula } from "./ambience/nebula";
import { calm } from "./ambience/calm";
import { drizzle } from "./ambience/drizzle";
import { studio } from "./ambience/studio";
import { highland } from "./ambience/highland";
import { deep } from "./ambience/deep";
import { nocturne } from "./ambience/nocturne";
import { caption } from "./titles/caption";
import { appear } from "./titles/appear";
import { tickertape } from "./titles/tickertape";
import { slide } from "./titles/slide";
import { counter } from "./titles/counter";
import { banner } from "./titles/banner";
import { stamp } from "./titles/stamp";
import { vanish } from "./titles/vanish";
import { cork } from "./pops/cork";
import { fizz } from "./pops/fizz";
import { blop } from "./pops/blop";
import { balloon } from "./pops/balloon";
import { sprout } from "./pops/sprout";
import { squeak } from "./pops/squeak";
import { burble } from "./pops/burble";
import { herald } from "./stingers/herald";
import { emblem } from "./stingers/emblem";
import { verdict } from "./stingers/verdict";
import { uplift } from "./stingers/uplift";
import { enigma } from "./stingers/enigma";
import { circuit } from "./stingers/circuit";
import { punchline } from "./stingers/punchline";
import { finale } from "./stingers/finale";
import { heartbeat } from "./tension/heartbeat";
import { clockwork } from "./tension/clockwork";
import { unease } from "./tension/unease";
import { stalk } from "./tension/stalk";
import { suspense } from "./tension/suspense";
import { dread } from "./tension/dread";
import { siren } from "./tension/siren";
import { countdown } from "./tension/countdown";

export const VIDEO: RawSound[] = [
  ascent,
  lift,
  glow,
  velvet,
  cushion,
  haze,
  gust,
  pass,
  drift,
  inhale,
  exhale,
  shimmer,
  stardust,
  reveal,
  tide,
  spiral,
  throttle,
  aurora,
  swell,
  strain,
  upswing,
  thunder,
  slam,
  anvil,
  timber,
  crystal,
  braam,
  distant,
  swoop,
  whip,
  spin,
  twin,
  gale,
  silk,
  backdraft,
  rewind,
  slowdown,
  wipe,
  zoom,
  dissolve,
  portal,
  ding,
  spark,
  wand,
  stroke,
  glint,
  focus,
  plunge,
  descent,
  sink,
  quake,
  fall,
  dip,
  gravity,
  bitflip,
  snow,
  data,
  scramble,
  tracking,
  corrupt,
  zap,
  pixel,
  nebula,
  calm,
  drizzle,
  studio,
  highland,
  deep,
  nocturne,
  caption,
  appear,
  tickertape,
  slide,
  counter,
  banner,
  stamp,
  vanish,
  cork,
  fizz,
  blop,
  balloon,
  sprout,
  squeak,
  burble,
  herald,
  emblem,
  verdict,
  uplift,
  enigma,
  circuit,
  punchline,
  finale,
  heartbeat,
  clockwork,
  unease,
  stalk,
  suspense,
  dread,
  siren,
  countdown,
];

export { risersSounds } from "./risers/index";
export { impactsSounds } from "./impacts/index";
export { whooshesSounds } from "./whooshes/index";
export { transitionsSounds } from "./transitions/index";
export { accentsSounds } from "./accents/index";
export { dropsSounds } from "./drops/index";
export { glitchesSounds } from "./glitches/index";
export { ambienceSounds } from "./ambience/index";
export { titlesSounds } from "./titles/index";
export { popsSounds } from "./pops/index";
export { stingersSounds } from "./stingers/index";
export { tensionSounds } from "./tension/index";
