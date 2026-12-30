// Interaction sound recipes, adapted to a Resound layer.
// The settings come from an MIT-licensed sound library.
// The synthesis follows the original engine so the copied sounds keep
// their material, click, sweep, echo and room behavior.
import { defineCue } from "../core/cue.js";
import { clamp, defineLayer } from "../core/layer.js";
import type { Cue, Layer, LayerVoice, RenderContext } from "../core/types.js";
import { LUMEN_SOUND_PRESETS, type LumenSettings } from "./lumen-data.js";

const SILENT = 0.0001;
const semitones = (n: number) => 2 ** (n / 12);

type MaterialName = Exclude<LumenSettings["material"], "none">;
type MaterialMode = readonly [times: number, level: number, beside?: number];

const MATERIALS: Record<MaterialName, readonly MaterialMode[]> = {
  wood: [[1, 1], [2.572, 0.6], [4.644, 0.4], [6.984, 0.25], [9.723, 0.12]],
  glass: [[1, 1], [2.32, 0.6], [4.25, 0.35], [6.63, 0.2], [9.38, 0.1]],
  metal: [
    [1, 1, 1.0031],
    [2.03, 0.25],
    [3, 0.6, 3.0076],
    [4.74, 0.4],
    [5.09, 0.35],
    [6.05, 0.3, 6.0718],
  ],
  steel: [
    [1, 0.7, 1.0265],
    [1.4225, 0.8, 1.4479],
    [1.4662, 0.5, 1.4995],
    [1.7892, 1, 1.8769],
    [1.9646, 0.7, 1.9787],
    [2.1453, 0.9, 2.1562],
    [2.2534, 0.5, 2.3332],
    [2.4926, 0.8, 2.5662],
    [2.7141, 0.6, 2.771],
  ],
  plastic: [[1, 1], [1.47, 0.8], [2.09, 0.7], [2.56, 0.6]],
};

const PAIR = 0.65;

interface Ring {
  times: number;
  beside?: number;
  level: number;
  lasts: number;
}

function ringing({ material, strike }: Pick<LumenSettings, "material" | "strike">, pitch: number): Ring[] {
  if (material === "none") return [];
  const reach = 400 * 2 ** (strike * 5.5);
  const partials = MATERIALS[material].map(([times, level, beside]) => ({
    times,
    ...(beside === undefined ? {} : { beside }),
    level: level / (1 + ((pitch * times) / reach) ** 2),
    lasts: 1 / times,
  }));
  const all = Math.hypot(...partials.map(({ level }) => level));
  return partials
    .map((partial) => ({ ...partial, level: partial.level / all }))
    .filter(({ level, times }) => level > 0.01 && pitch * times < 18000);
}

function contacts(clicks: number): number[] {
  return Array.from({ length: clicks }, (_, i) => (0.01 * (1 - 0.7 ** i)) / 0.3);
}

function passing(swell: number, at: number): number {
  const peak = Math.max(swell * 0.9, 0.02);
  return Math.sin((Math.PI / 2) * (at < peak ? at / peak : (1 - at) / (1 - peak)));
}

function curve(shape: (x: number) => number): Float32Array<ArrayBuffer> {
  const points = new Float32Array(2049);
  for (let i = 0; i < points.length; i++) points[i] = shape(i / 1024 - 1);
  return points;
}

const limit = curve((x) => {
  const level = Math.abs(x);
  if (level < 0.6) return x;
  return Math.sign(x) * (0.6 + 0.35 * Math.tanh((level - 0.6) / 0.35));
});

export function lumenLength(settings: LumenSettings): number {
  const voice = settings.tone > 0 ? settings.attack + settings.hold + settings.decay : 0;
  const click = settings.click > 0 ? settings.clickLength + contacts(settings.clicks)[settings.clicks - 1]! * 1000 : 0;
  const body = ((settings.notes - 1) * settings.gap + Math.max(voice, click, 1)) / 1000;
  const echoes = settings.echo > 0 ? 1 + Math.log(0.001) / Math.log(Math.max(settings.echoRepeats, 0.01)) : 0;
  const echo = settings.echo > 0 ? (echoes * settings.echoTime) / 1000 : 0;
  return Math.min(body + echo + (settings.room > 0 ? settings.roomSize : 0), 10);
}

function stretched(settings: LumenSettings, stretch: number): LumenSettings {
  if (stretch === 1) return settings;
  return {
    ...settings,
    bendTime: settings.bendTime * stretch,
    clickLength: settings.clickLength * stretch,
    attack: settings.attack * stretch,
    hold: settings.hold * stretch,
    decay: settings.decay * stretch,
    gap: settings.gap * stretch,
    echoTime: settings.echoTime * stretch,
    roomSize: settings.roomSize * stretch,
  };
}

interface Graph {
  out: GainNode;
  sources: AudioScheduledSourceNode[];
}

function playGraph(
  ctx: BaseAudioContext,
  destination: AudioNode,
  settings: LumenSettings,
  at: number,
  { transpose = 0, gain = 1, random = Math.random }: { transpose?: number; gain?: number; random?: () => number },
): Graph {
  const s = settings;
  const sources: AudioScheduledSourceNode[] = [];
  const top = ctx.sampleRate / 2 - 100;
  const hz = (value: number) => Math.min(Math.max(value, 10), top);
  const sec = (ms: number) => ms / 1000;

  const bus = ctx.createStereoPanner();
  bus.pan.value = s.pan;
  const out = ctx.createGain();
  out.gain.value = s.volume * gain;
  bus.connect(out);
  const limiter = ctx.createWaveShaper();
  limiter.curve = limit;
  out.connect(limiter).connect(destination);

  const noises = new WeakMap<BaseAudioContext, AudioBuffer>();
  const noise = () => {
    let buffer = noises.get(ctx);
    if (!buffer) {
      buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = random() * 2 - 1;
      noises.set(ctx, buffer);
    }
    return buffer;
  };
  const pulses = new WeakMap<BaseAudioContext, PeriodicWave>();
  const pulse = () => {
    let wave = pulses.get(ctx);
    if (!wave) {
      const real = Float32Array.from({ length: 200 }, (_, i) => (i ? Math.sin((i * Math.PI) / 4) / i : 0));
      wave = ctx.createPeriodicWave(real, new Float32Array(200));
      pulses.set(ctx, wave);
    }
    return wave;
  };
  const rooms = new WeakMap<BaseAudioContext, { size: number; buffer: AudioBuffer }>();
  const room = (size: number) => {
    const made = rooms.get(ctx);
    if (made?.size === size) return made.buffer;
    const frames = Math.ceil(ctx.sampleRate * size);
    const buffer = ctx.createBuffer(2, frames, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      let smooth = 0;
      for (let i = 0; i < frames; i++) {
        const left = 1 - i / frames;
        smooth += (random() * 2 - 1 - smooth) * (0.15 + 0.6 * left);
        data[i] = smooth * left ** 3;
      }
    }
    rooms.set(ctx, { size, buffer });
    return buffer;
  };

  if (s.echo > 0) {
    const send = ctx.createGain();
    send.gain.value = s.echo;
    const delay = ctx.createDelay(2);
    delay.delayTime.value = sec(s.echoTime);
    const repeats = ctx.createGain();
    repeats.gain.value = Math.min(s.echoRepeats, 0.85);
    bus.connect(send).connect(delay).connect(out);
    delay.connect(repeats).connect(delay);
  }
  if (s.room > 0) {
    const send = ctx.createGain();
    send.gain.value = s.room * 1.5;
    const reverb = ctx.createConvolver();
    reverb.buffer = room(s.roomSize);
    bus.connect(send).connect(reverb).connect(out);
  }

  const drift = ((random() * 2 - 1) * s.vary) / 100;
  const driven = curve((x) => Math.tanh(x * (1 + s.drive * 24)) * (1 - s.drive * 0.4));

  const through = (start: number, end: number) => {
    const mix = ctx.createGain();
    let last: AudioNode = mix;
    if (s.drive > 0) {
      const drive = ctx.createWaveShaper();
      drive.curve = driven;
      last = last.connect(drive);
    }
    if (s.filter !== "none") {
      const filter = ctx.createBiquadFilter();
      filter.type = s.filter;
      filter.Q.value = s.filter === "bandpass" ? 0.7 + s.resonance / 2 : s.resonance;
      filter.frequency.setValueAtTime(hz(s.cutoff * 2 ** s.sweep), start);
      filter.frequency.exponentialRampToValueAtTime(hz(s.cutoff), end);
      last = last.connect(filter);
    }
    last.connect(bus);
    return mix;
  };

  for (let i = 0; i < s.notes; i++) {
    const start = at + sec(i * s.gap);
    const shift = semitones(transpose + drift + i * s.interval);
    const pitch = s.pitch * shift;
    const peak = start + sec(Math.max(s.attack, 0.5));
    const fall = peak + sec(s.hold);
    const end = fall + sec(Math.max(s.decay, 2));
    const mix = through(start, end);

    if (s.tone > 0) {
      const envelope = ctx.createGain();
      envelope.gain.setValueAtTime(0, start);
      envelope.gain.linearRampToValueAtTime(s.tone * 0.5, peak);
      envelope.gain.setValueAtTime(s.tone * 0.5, fall);
      if (s.wave === "pulse" && s.material === "none") {
        const steps = Math.min(15, Math.ceil((end - fall) * 240));
        for (let step = 1; step <= steps; step++) {
          envelope.gain.setValueAtTime(s.tone * 0.5 * (1 - step / steps), fall + ((end - fall) * step) / steps);
        }
      } else envelope.gain.exponentialRampToValueAtTime(SILENT, end);
      envelope.connect(mix);

      const voice = (type: LumenSettings["wave"], times: number) => {
        const osc = ctx.createOscillator();
        if (type === "pulse") osc.setPeriodicWave(pulse());
        else osc.type = type;
        osc.frequency.setValueAtTime(hz(pitch * times * semitones(s.bend)), start);
        osc.frequency.exponentialRampToValueAtTime(hz(pitch * times), start + sec(Math.max(s.bendTime, 1)));
        osc.start(start);
        osc.stop(end + 0.01);
        sources.push(osc);
        return osc;
      };

      for (const { times, beside, level, lasts } of ringing(s, pitch)) {
        const ring = ctx.createGain();
        const loud = s.tone * 0.5 * level;
        ring.gain.setValueAtTime(0, start);
        ring.gain.linearRampToValueAtTime(loud, peak);
        ring.gain.setValueAtTime(loud, fall);
        ring.gain.exponentialRampToValueAtTime(loud * SILENT * 2, fall + (end - fall) * lasts);
        ring.gain.setValueAtTime(0, fall + (end - fall) * lasts);
        ring.connect(mix);
        if (beside) {
          [times, beside].forEach((value, second) => {
            const share = ctx.createGain();
            share.gain.value = second ? 1 - PAIR : PAIR;
            voice("sine", value).connect(share).connect(ring);
          });
        } else voice("sine", times).connect(ring);
      }

      const tones = s.material === "none" ? [voice(s.wave, 1)] : [];
      if (s.width > 0 && tones.length) tones.push(voice(s.wave, semitones(s.width / 100)));
      for (const osc of tones) {
        const level = ctx.createGain();
        level.gain.value = 1 / tones.length;
        osc.connect(level).connect(envelope);
      }
      if (s.depth > 0) {
        const level = ctx.createGain();
        level.gain.value = s.depth;
        voice("sine", 0.5).connect(level).connect(envelope);
      }
      if (s.metal > 0 && tones.length) {
        const amount = ctx.createGain();
        amount.gain.setValueAtTime(s.metal * pitch, start);
        amount.gain.exponentialRampToValueAtTime(1, end);
        voice("sine", s.ratio).connect(amount);
        for (const osc of tones) amount.connect(osc.frequency);
      }
    }

    if (s.click > 0) {
      contacts(s.clicks).forEach((later, n) => {
        const from = start + later;
        const stop = from + sec(Math.max(s.clickLength, 1));
        const tone = s.clickTone * shift * (n % 2 ? 0.8 : 1);
        const source = ctx.createBufferSource();
        source.buffer = noise();
        const colour = ctx.createBiquadFilter();
        colour.type = "bandpass";
        colour.frequency.value = hz(tone);
        colour.Q.value = s.swell > 0 ? 3 : 1;
        const level = ctx.createGain();
        const even = Math.min(Math.sqrt(8000 / s.clickTone), 5);
        const loud = s.click * even * 0.6 ** n * (s.swell > 0 ? Math.sqrt(3) : 1);
        if (s.swell > 0) {
          const speeds = Array.from({ length: 65 }, (_, i) => passing(s.swell, i / 64));
          level.gain.setValueCurveAtTime(
            speeds.map((speed) => loud * speed ** 2),
            from,
            stop - from,
          );
          colour.frequency.setValueCurveAtTime(
            speeds.map((speed) => hz(tone * (0.3 + 0.7 * speed))),
            from,
            stop - from,
          );
        } else {
          level.gain.setValueAtTime(loud, from);
          level.gain.exponentialRampToValueAtTime(SILENT, stop);
        }
        source.connect(colour).connect(level).connect(mix);
        source.start(from, random() * 0.5);
        source.stop(stop);
        sources.push(source);
      });
    }
  }
  return { out, sources };
}

export function lumenLayer(settings: LumenSettings): Layer {
  const duration = lumenLength(settings);
  return defineLayer(
    "lumen",
    { attack: 0.0005, decay: Math.max(duration, 0.01), peak: 1 },
    { attack: 0.0005, decay: 0.2, peak: 1 },
    (rc: RenderContext): LayerVoice => {
      const start = rc.time;
      const playable = stretched(settings, rc.stretch);
      const graph = playGraph(rc.context, rc.destination, playable, start, {
        transpose: 12 * Math.log2(rc.pitch),
        gain: rc.force,
        random: rc.random,
      });
      const end = start + duration * rc.stretch;
      let stopped = false;
      const stopAt = (at: number) => {
        if (stopped) return;
        stopped = true;
        const when = Math.max(at, rc.context.currentTime);
        graph.out.gain.cancelScheduledValues(when);
        graph.out.gain.setTargetAtTime(0, when, 0.008);
        for (const source of graph.sources) {
          try {
            source.stop(when + 0.08);
          } catch {}
        }
      };
      return {
        get end() {
          return end;
        },
        release(at) {
          stopAt(at);
          return at + 0.08;
        },
        stop(at) {
          stopAt(at);
        },
      };
    },
  );
}

export function lumenCue(settings: LumenSettings): Cue {
  return defineCue({
    gain: 1,
    room: settings.room > 0 ? 0.45 : 0.2,
    vary: settings.vary > 0 ? { pitch: settings.vary / 400, level: 0.08 } : { pitch: 0.004, level: 0.06 },
    layers: [lumenLayer(settings)],
  });
}

const toCamel = (id: string) => `lumen${id.charAt(0).toUpperCase()}${id.slice(1)}`;

export const lumenSounds: Record<string, Cue> = Object.fromEntries(
  LUMEN_SOUND_PRESETS.map(({ id, settings }) => [toCamel(id), lumenCue(settings)]),
);

export const lumenSoundNames = Object.keys(lumenSounds);
export const LUMEN_LABELS: Readonly<Record<string, string>> = Object.fromEntries(
  LUMEN_SOUND_PRESETS.map(({ id, label }) => [toCamel(id), `Lumen ${label}`]),
);
