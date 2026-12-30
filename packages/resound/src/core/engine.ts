import { clamp } from "./layer.js";
import { createBus, getNoise, type Bus } from "./output.js";
import { resolveCue, type Resolved } from "./registry.js";
import { renderCue, type Rendered } from "./render.js";
import type { Cue, CueName, Handle, PlayOptions, PreferenceOptions } from "./types.js";

const LEAD = 0.004;
const MAX_VOICES = 32;
const REPLACE_FADE = 0.05;
const STEAL_FADE = 0.02;
const CLEANUP_PADDING = 0.25;
const RESUME_TIMEOUT = 300;
const IDLE_MIN = 1500;
const STORAGE_ENABLED_KEY = "resound:enabled";
const STORAGE_VOLUME_KEY = "resound:volume";

interface Voice {
  key: unknown;
  rendered: Rendered;
  ended: boolean;
  timer?: ReturnType<typeof setTimeout>;
}

function readStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {}
}

let context: AudioContext | null = null;
let bus: Bus | null = null;
let enabled = readStorage(STORAGE_ENABLED_KEY) !== "false";
let volume = (() => {
  const stored = readStorage(STORAGE_VOLUME_KEY);
  if (stored === null) return 1;
  const parsed = Number(stored);
  return Number.isFinite(parsed) ? clamp(parsed, 0, 1) : 1;
})();
let respectReducedMotion = false;
let armed = false;
let blocked = false;
let tailUntil = 0;
let idleTimer: ReturnType<typeof setTimeout> | undefined;
const active = new Set<Voice>();
const latest = new Map<unknown, Voice>();
const lastPlayed = new Map<unknown, number>();

type AudioContextConstructor = new (options?: AudioContextOptions) => AudioContext;

function audioConstructor(): AudioContextConstructor | null {
  if (typeof window === "undefined") return null;
  const scope = window as unknown as { AudioContext?: AudioContextConstructor; webkitAudioContext?: AudioContextConstructor };
  return scope.AudioContext ?? scope.webkitAudioContext ?? null;
}

const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now());

function arm(): void {
  if (armed || typeof window === "undefined") return;
  armed = true;
  const wake = () => {
    if (!blocked || !enabled || !context || context.state === "running") return;
    context.resume().then(
      () => {
        if (context?.state === "running") blocked = false;
      },
      () => {},
    );
  };
  for (const type of ["pointerdown", "keydown", "touchend"]) {
    window.addEventListener(type, wake, { capture: true, passive: true });
  }
}

function getContext(): AudioContext | null {
  if (context && context.state !== "closed") return context;
  const Constructor = audioConstructor();
  if (!Constructor) return null;
  try {
    context = new Constructor({ latencyHint: "interactive" });
  } catch {
    return null;
  }
  bus = null;
  active.clear();
  latest.clear();
  arm();
  return context;
}

function getBus(audio: AudioContext): Bus {
  if (!bus) bus = createBus(audio, volume);
  return bus;
}

function whenRunning(audio: AudioContext, timeout = RESUME_TIMEOUT): Promise<boolean> {
  if (audio.state === "running") return Promise.resolve(true);
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      blocked = true;
      resolve(false);
    }, timeout);
    audio.resume().then(
      () => {
        clearTimeout(timer);
        const running = audio.state === "running";
        if (!running) blocked = true;
        resolve(running);
      },
      () => {
        clearTimeout(timer);
        blocked = true;
        resolve(false);
      },
    );
  });
}

function clearIdle(): void {
  if (idleTimer !== undefined) clearTimeout(idleTimer);
  idleTimer = undefined;
}

function scheduleIdle(): void {
  clearIdle();
  const audio = context;
  if (!audio || active.size > 0) return;
  const wait = Math.max(IDLE_MIN, (tailUntil - audio.currentTime + 0.5) * 1000);
  idleTimer = setTimeout(() => {
    idleTimer = undefined;
    if (active.size === 0 && audio.state === "running") audio.suspend().catch(() => {});
  }, wait);
}

function finish(voice: Voice): void {
  if (voice.ended) return;
  voice.ended = true;
  if (voice.timer !== undefined) clearTimeout(voice.timer);
  voice.rendered.disconnect();
  active.delete(voice);
  if (latest.get(voice.key) === voice) latest.delete(voice.key);
  if (active.size === 0) scheduleIdle();
}

function finishAt(voice: Voice, end: number, tail = voice.rendered.tail): void {
  const audio = context;
  if (!audio || !Number.isFinite(end)) return;
  if (voice.timer !== undefined) clearTimeout(voice.timer);
  tailUntil = Math.max(tailUntil, end + tail);
  voice.timer = setTimeout(() => finish(voice), Math.max(0, end + tail - audio.currentTime + CLEANUP_PADDING) * 1000);
}

function fadeVoice(voice: Voice, at: number, duration: number): void {
  if (voice.ended) return;
  voice.rendered.fade(at, duration);
  finishAt(voice, at + duration, 0);
}

function startVoice(audio: AudioContext, resolved: Resolved, options: PlayOptions, held: boolean): Voice | null {
  clearIdle();
  const output = getBus(audio);
  const at = audio.currentTime + LEAD + Math.max(0, options.delay ?? 0);

  if (resolved.cue.retrigger === "replace") {
    const previous = latest.get(resolved.key);
    if (previous) fadeVoice(previous, at, REPLACE_FADE);
  }
  if (active.size >= MAX_VOICES) {
    const oldest = active.values().next().value;
    if (oldest) fadeVoice(oldest, at, STEAL_FADE);
  }

  const rendered = renderCue(audio, output, resolved.cue, resolved.theme, options, held, at);
  if (!rendered) return null;
  const voice: Voice = { key: resolved.key, rendered, ended: false };
  active.add(voice);
  latest.set(resolved.key, voice);
  finishAt(voice, rendered.end);
  return voice;
}

class VoiceHandle implements Handle {
  private voice: Voice | null = null;
  private releasedEarly = false;
  private cancelled = false;

  get playing(): boolean {
    if (this.cancelled) return false;
    return this.voice ? !this.voice.ended : true;
  }

  attach(voice: Voice | null): void {
    if (!voice) {
      this.cancelled = true;
      return;
    }
    this.voice = voice;
    if (this.releasedEarly) this.release();
  }

  get isCancelled(): boolean {
    return this.cancelled;
  }

  release(): void {
    const voice = this.voice;
    if (!voice) {
      this.releasedEarly = true;
      return;
    }
    if (voice.ended || !context) return;
    finishAt(voice, voice.rendered.release(context.currentTime + LEAD));
  }

  stop(): void {
    this.cancelled = true;
    const voice = this.voice;
    if (!voice || voice.ended || !context) return;
    fadeVoice(voice, context.currentTime, STEAL_FADE);
  }
}

const silent: Handle = Object.freeze({ playing: false, release() {}, stop() {} });

const RAPID_CUE = /(?:hover|tick|type|scroll)/i;

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function applyReducedMotion(cue: CueName | Cue, options: PlayOptions): PlayOptions | null {
  const active = options.respectReducedMotion ?? respectReducedMotion;
  if (!active || !prefersReducedMotion()) return options;
  const isRapid = typeof cue === "string" && RAPID_CUE.test(cue);
  if (isRapid) return null;
  return {
    ...options,
    emphasis: "subtle",
    volume: (options.volume ?? 1) * 0.5,
  };
}

function trigger(cue: CueName | Cue, options: PlayOptions, held: boolean): Handle {
  if (!enabled) return silent;
  const resolved = resolveCue(cue, options.theme);
  if (!resolved) return silent;
  const effectiveOptions = applyReducedMotion(cue, options);
  if (!effectiveOptions) return silent;
  const audio = getContext();
  if (!audio) return silent;

  if (!held && resolved.cue.minInterval > 0) {
    const last = lastPlayed.get(resolved.key);
    const time = now();
    if (last !== undefined && time - last < resolved.cue.minInterval * 1000) return silent;
    lastPlayed.set(resolved.key, time);
  }

  const handle = new VoiceHandle();
  const go = () => {
    if (handle.isCancelled || !enabled) return;
    handle.attach(startVoice(audio, resolved, effectiveOptions, held));
  };
  if (audio.state === "running") go();
  else void whenRunning(audio).then((running) => running && go());
  return handle;
}

export function play(cue: CueName | Cue = "tap", options: PlayOptions = {}): Handle {
  return trigger(cue, options, false);
}

export function start(cue: CueName | Cue, options: PlayOptions = {}): Handle {
  return trigger(cue, options, true);
}

export function stopAll(): void {
  const audio = context;
  if (!audio) return;
  for (const voice of [...active]) fadeVoice(voice, audio.currentTime, STEAL_FADE);
}

export function setEnabled(value: boolean, options?: PreferenceOptions): void {
  enabled = Boolean(value);
  if (options?.persist) writeStorage(STORAGE_ENABLED_KEY, String(enabled));
  if (!enabled) stopAll();
}

export function isEnabled(): boolean {
  return enabled;
}

export function setVolume(value: number, options?: PreferenceOptions): void {
  if (!Number.isFinite(value)) return;
  volume = clamp(value, 0, 1);
  if (options?.persist) writeStorage(STORAGE_VOLUME_KEY, String(volume));
  if (context && bus) bus.level.gain.setTargetAtTime(volume, context.currentTime, 0.02);
}

export function getVolume(): number {
  return volume;
}

export function setReducedMotion(value: boolean): void {
  respectReducedMotion = Boolean(value);
}

export function isReducedMotion(): boolean {
  return respectReducedMotion;
}

export async function unlock(): Promise<boolean> {
  const audio = getContext();
  if (!audio) return false;
  const running = await whenRunning(audio, 2000);
  if (!running) return false;
  blocked = false;
  getBus(audio);
  getNoise(audio, "white");
  getNoise(audio, "pink");
  return true;
}
