"use client";

import { Check, Copy, Download, Play, Plus, Trash2 } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import {
  createPitchTracker,
  defineCue,
  play,
  unlock,
  type Emphasis,
  type LayerInput,
  type NoiseColor,
} from "@resound/resound";
import { echo, reverb, saturate } from "@resound/resound/effects";
import { fm, noise, struck, tone } from "@resound/resound/layers";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { downloadCueWav } from "@/lib/download-wav";

type LayerKind = "tone" | "fm" | "noise" | "struck";

interface DesignerLayer {
  id: string;
  kind: LayerKind;
  offset: number;
  attack: number;
  decay: number;
  peak: number;
  pan: number;
  // tone / fm / struck
  frequency: number;
  toFrequency?: number;
  wave: OscillatorType;
  // fm
  ratio: number;
  index: number;
  // noise
  color: NoiseColor;
  filterType: BiquadFilterType;
  filterFreq: number;
  q: number;
  // struck
  material: "wood" | "metal" | "glass" | "bell";
}

function makeDefaultLayer(kind: LayerKind, index: number): DesignerLayer {
  const id = `${kind}-${index}-${Math.random().toString(36).slice(2, 6)}`;
  return {
    id,
    kind,
    offset: 0,
    attack: 0.002,
    decay: kind === "noise" ? 0.04 : 0.14,
    peak: kind === "noise" ? 0.25 : 0.6,
    pan: 0,
    frequency: kind === "struck" ? 520 : 440,
    toFrequency: undefined,
    wave: "sine",
    ratio: 2,
    index: 3,
    color: "pink",
    filterType: "bandpass",
    filterFreq: 1800,
    q: 2,
    material: "glass",
  };
}

function toLayerInstance(l: DesignerLayer): LayerInput {
  const base = {
    offset: l.offset,
    attack: l.attack,
    decay: l.decay,
    peak: l.peak,
    pan: l.pan,
  };
  switch (l.kind) {
    case "tone":
      return tone({
        ...base,
        waveform: l.wave as "sine" | "triangle" | "square" | "sawtooth",
        frequency: l.frequency,
        ...(l.toFrequency ? { glideTo: l.toFrequency } : {}),
      });
    case "fm":
      return fm({
        ...base,
        frequency: l.frequency,
        ratio: l.ratio,
        index: l.index,
      });
    case "noise":
      return noise({
        ...base,
        color: l.color,
        type: l.filterType,
        frequency: l.filterFreq,
        q: l.q,
      });
    case "struck":
      return struck({
        ...base,
        frequency: l.frequency,
        material: l.material,
      });
  }
}

export function SoundDesigner() {
  const [layers, setLayers] = useState<DesignerLayer[]>([
    makeDefaultLayer("tone", 1),
    { ...makeDefaultLayer("noise", 2), decay: 0.025, peak: 0.18 },
  ]);
  const [gain, setGain] = useState(0.8);
  const [room, setRoom] = useState(0.2);
  const [useReverb, setUseReverb] = useState(true);
  const [useEcho, setUseEcho] = useState(false);
  const [useSaturate, setUseSaturate] = useState(false);
  const [emphasis, setEmphasis] = useState<Emphasis>("normal");
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [sliderVal, setSliderVal] = useState(50);

  const builtCue = useMemo(() => {
    const effects = [
      ...(useReverb ? [reverb({ decay: 0.45, mix: 0.2 })] : []),
      ...(useEcho ? [echo({ time: 0.14, feedback: 0.3, mix: 0.2 })] : []),
      ...(useSaturate ? [saturate({ drive: 1.8, tone: 3200 })] : []),
    ];
    return defineCue({
      layers: layers.map(toLayerInstance),
      gain,
      room,
      effects,
    });
  }, [layers, gain, room, useReverb, useEcho, useSaturate]);

  const trackerRef = useRef<ReturnType<typeof createPitchTracker> | null>(null);

  async function preview() {
    await unlock();
    play(builtCue, { emphasis });
  }

  function updateLayer(id: string, patch: Partial<DesignerLayer>) {
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }

  const codeSnippet = useMemo(() => {
    const usedKinds = Array.from(new Set(layers.map((l) => l.kind))).join(", ");
    const usedEffects = [
      ...(useReverb ? ["reverb"] : []),
      ...(useEcho ? ["echo"] : []),
      ...(useSaturate ? ["saturate"] : []),
    ];
    const layerLines = layers
      .map((l) => {
        const common = `offset: ${l.offset}, attack: ${l.attack}, decay: ${l.decay}, peak: ${l.peak}, pan: ${l.pan}`;
        if (l.kind === "tone") {
          return `    tone({ waveform: "${l.wave}", frequency: ${l.frequency}${l.toFrequency ? `, glideTo: ${l.toFrequency}` : ""}, ${common} }),`;
        }
        if (l.kind === "fm") {
          return `    fm({ frequency: ${l.frequency}, ratio: ${l.ratio}, index: ${l.index}, ${common} }),`;
        }
        if (l.kind === "noise") {
          return `    noise({ color: "${l.color}", type: "${l.filterType}", frequency: ${l.filterFreq}, q: ${l.q}, ${common} }),`;
        }
        return `    struck({ frequency: ${l.frequency}, material: "${l.material}", ${common} }),`;
      })
      .join("\n");

    const effectLines = [
      ...(useReverb ? ["    reverb({ decay: 0.45, mix: 0.2 }),"] : []),
      ...(useEcho ? ["    echo({ time: 0.14, feedback: 0.3, mix: 0.2 }),"] : []),
      ...(useSaturate ? ["    saturate({ drive: 1.8, tone: 3200 }),"] : []),
    ].join("\n");

    return `import { defineCue, play } from "@resound/resound";
${usedKinds ? `import { ${usedKinds} } from "@resound/resound/layers";\n` : ""}${usedEffects.length ? `import { ${usedEffects.join(", ")} } from "@resound/resound/effects";\n` : ""}
export const customCue = defineCue({
  gain: ${gain},
  room: ${room},
  layers: [
${layerLines}
  ],${effectLines ? `\n  effects: [\n${effectLines}\n  ],` : ""}
});

play(customCue);`;
  }, [layers, gain, room, useReverb, useEcho, useSaturate]);

  return (
    <div className="space-y-8">
      {/* Top Preview & Global Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border bg-card p-6">
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" onClick={preview} className="rounded-full">
            <Play className="size-4 fill-current" />
            Preview cue
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={downloading}
            className="rounded-full"
            onClick={async () => {
              setDownloading(true);
              try {
                await downloadCueWav(builtCue, "custom-cue.wav", { emphasis });
              } finally {
                setDownloading(false);
              }
            }}
          >
            <Download className="size-4" />
            {downloading ? "Rendering..." : "Download .wav"}
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground">Emphasis</span>
            <select
              value={emphasis}
              onChange={(e) => setEmphasis(e.target.value as Emphasis)}
              className="h-8 rounded-md border bg-background px-2 text-xs"
            >
              <option value="subtle">subtle</option>
              <option value="normal">normal</option>
              <option value="strong">strong</option>
            </select>
          </label>
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground">Gain ({gain})</span>
            <input
              type="range"
              min={0.1}
              max={1.5}
              step={0.05}
              value={gain}
              onChange={(e) => setGain(Number(e.target.value))}
            />
          </label>
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground">Room ({room})</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={room}
              onChange={(e) => setRoom(Number(e.target.value))}
            />
          </label>
        </div>
      </div>

      {/* Layers Stack */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Layers ({layers.length})</h2>
          <div className="flex flex-wrap gap-2">
            {(["tone", "fm", "noise", "struck"] as LayerKind[]).map((kind) => (
              <Button
                key={kind}
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => setLayers((prev) => [...prev, makeDefaultLayer(kind, prev.length + 1)])}
              >
                <Plus className="size-3.5" />
                Add {kind}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {layers.map((layer, idx) => (
            <div key={layer.id} className="rounded-2xl border bg-card p-5">
              <div className="flex items-center justify-between border-b pb-3">
                <span className="font-mono text-sm font-semibold uppercase">
                  #{idx + 1} · {layer.kind}
                </span>
                {layers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setLayers((prev) => prev.filter((l) => l.id !== layer.id))}
                    className="cursor-pointer rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label="Remove layer"
                  >
                    <Trash2 className="size-4" />
                  </button>
                )}
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {layer.kind !== "noise" && (
                  <label className="flex flex-col gap-1 text-xs">
                    Frequency ({layer.frequency} Hz)
                    <input
                      type="range"
                      min={80}
                      max={2400}
                      step={10}
                      value={layer.frequency}
                      onChange={(e) => updateLayer(layer.id, { frequency: Number(e.target.value) })}
                    />
                  </label>
                )}

                {layer.kind === "tone" && (
                  <label className="flex flex-col gap-1 text-xs">
                    Wave
                    <select
                      value={layer.wave}
                      onChange={(e) => updateLayer(layer.id, { wave: e.target.value as OscillatorType })}
                      className="h-8 rounded-md border bg-background px-2 text-xs"
                    >
                      <option value="sine">sine</option>
                      <option value="triangle">triangle</option>
                      <option value="square">square</option>
                      <option value="sawtooth">sawtooth</option>
                    </select>
                  </label>
                )}

                {layer.kind === "fm" && (
                  <>
                    <label className="flex flex-col gap-1 text-xs">
                      Ratio ({layer.ratio})
                      <input
                        type="range"
                        min={0.5}
                        max={8}
                        step={0.25}
                        value={layer.ratio}
                        onChange={(e) => updateLayer(layer.id, { ratio: Number(e.target.value) })}
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-xs">
                      Mod Index ({layer.index})
                      <input
                        type="range"
                        min={0}
                        max={12}
                        step={0.5}
                        value={layer.index}
                        onChange={(e) => updateLayer(layer.id, { index: Number(e.target.value) })}
                      />
                    </label>
                  </>
                )}

                {layer.kind === "noise" && (
                  <>
                    <label className="flex flex-col gap-1 text-xs">
                      Color
                      <select
                        value={layer.color}
                        onChange={(e) => updateLayer(layer.id, { color: e.target.value as NoiseColor })}
                        className="h-8 rounded-md border bg-background px-2 text-xs"
                      >
                        <option value="white">white</option>
                        <option value="pink">pink</option>
                        <option value="brown">brown</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-1 text-xs">
                      Filter ({layer.filterFreq} Hz)
                      <input
                        type="range"
                        min={200}
                        max={6000}
                        step={50}
                        value={layer.filterFreq}
                        onChange={(e) => updateLayer(layer.id, { filterFreq: Number(e.target.value) })}
                      />
                    </label>
                  </>
                )}

                {layer.kind === "struck" && (
                  <label className="flex flex-col gap-1 text-xs">
                    Material
                    <select
                      value={layer.material}
                      onChange={(e) =>
                        updateLayer(layer.id, {
                          material: e.target.value as "wood" | "metal" | "glass" | "bell",
                        })
                      }
                      className="h-8 rounded-md border bg-background px-2 text-xs"
                    >
                      <option value="wood">wood</option>
                      <option value="metal">metal</option>
                      <option value="glass">glass</option>
                      <option value="bell">bell</option>
                    </select>
                  </label>
                )}

                <label className="flex flex-col gap-1 text-xs">
                  Decay ({layer.decay}s)
                  <input
                    type="range"
                    min={0.01}
                    max={0.8}
                    step={0.01}
                    value={layer.decay}
                    onChange={(e) => updateLayer(layer.id, { decay: Number(e.target.value) })}
                  />
                </label>

                <label className="flex flex-col gap-1 text-xs">
                  Peak ({layer.peak})
                  <input
                    type="range"
                    min={0.05}
                    max={1}
                    step={0.05}
                    value={layer.peak}
                    onChange={(e) => updateLayer(layer.id, { peak: Number(e.target.value) })}
                  />
                </label>

                <label className="flex flex-col gap-1 text-xs">
                  Pan ({layer.pan})
                  <input
                    type="range"
                    min={-1}
                    max={1}
                    step={0.1}
                    value={layer.pan}
                    onChange={(e) => updateLayer(layer.id, { pan: Number(e.target.value) })}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Effects & Pitch-Tracking Demo */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border bg-card p-5">
          <h3 className="text-base font-semibold">Effects Chain</h3>
          <div className="mt-3 flex flex-wrap gap-4 text-sm">
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={useReverb} onChange={(e) => setUseReverb(e.target.checked)} />
              Reverb
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={useEcho} onChange={(e) => setUseEcho(e.target.checked)} />
              Echo
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={useSaturate} onChange={(e) => setUseSaturate(e.target.checked)} />
              Saturate
            </label>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Pitch-Tracking &amp; Panning Demo</h3>
            <span className="font-mono text-xs text-muted-foreground">{sliderVal}%</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Drag to preview <code className="font-mono">createPitchTracker</code> across -12..+12 semitones and stereo pan.
          </p>
          <div className="mt-4">
            <Slider
              value={[sliderVal]}
              min={0}
              max={100}
              step={1}
              onValueChange={async ([v]) => {
                if (v === undefined) return;
                setSliderVal(v);
                await unlock();
                if (!trackerRef.current) {
                  trackerRef.current = createPitchTracker(builtCue, {
                    semitones: [-12, 12],
                    panSpread: 0.85,
                  });
                }
                trackerRef.current.update(v, 0, 100);
              }}
            />
          </div>
        </div>
      </div>

      {/* Generated defineCue Code */}
      <div className="overflow-hidden rounded-2xl border bg-muted/30">
        <div className="flex items-center justify-between border-b px-4 py-2.5">
          <span className="font-mono text-xs text-muted-foreground">custom-cue.ts</span>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(codeSnippet);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs font-medium text-foreground shadow-xs hover:bg-secondary"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? "Copied" : "Copy defineCue"}
          </button>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
          <code>{codeSnippet}</code>
        </pre>
      </div>
    </div>
  );
}
