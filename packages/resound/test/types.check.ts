// Compile-only checks for every public adapter surface. `tsc --noEmit` covers this file;
// vitest only picks up `*.test.ts`, so it never runs in the browser tests.
import { bind, play, setTheme, start, type CueName, type PlayOptions } from "../src/index.js";
import { ResoundDirective, ResoundService } from "../src/angular.js";
import { bindAstro } from "../src/astro.js";
import { sound as reactSound, useBind, useHold, useSound } from "../src/react.js";
import {
  hold as svelteHold,
  sound as svelteSound,
  useBind as svelteUseBind,
  useTheme as svelteUseTheme,
} from "../src/svelte.js";
import { useSound as vueUseSound, vSound } from "../src/vue.js";

const options: PlayOptions = { theme: "wood", emphasis: "strong", volume: 0.5, pitch: -2 };
const cue: CueName = "success";

const unbind: () => void = bind();
const handle = start(cue, options);
handle.release();
play(cue, options);
setTheme("glass");

const astroCleanup: () => void = bindAstro({ root: () => document.body });
astroCleanup();

const service = new ResoundService();
service.play("tap");
service.setTheme("wood");
service.stopAll();

const directive = ResoundDirective;
const attrs: Record<string, string> = reactSound({ cue: "tap", on: "click", emphasis: "subtle" });
const svelteAction = svelteSound;
const svelteHoldAction = svelteHold;
const vueDirective = vSound;

void [
  unbind,
  directive,
  attrs,
  svelteAction,
  svelteHoldAction,
  svelteUseBind,
  svelteUseTheme,
  vueDirective,
  useBind,
  useHold,
  useSound,
  vueUseSound,
];
