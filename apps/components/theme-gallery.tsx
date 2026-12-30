"use client";

import { Check, Copy, Download, Play, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import {
  defineTheme,
  getTheme,
  type BuiltinCue,
  type Emphasis,
} from "@resound/resound";
import { Button } from "@/components/ui/button";
import { downloadCueWav } from "@/lib/download-wav";
import { playCue } from "@/lib/play-sound";
import type { ThemeInfo } from "@/lib/resound";
import { cn } from "@/lib/utils";

const ALL_CUES: BuiltinCue[] = [
  "tap",
  "type",
  "select",
  "toggle",
  "open",
  "close",
  "success",
  "warning",
  "error",
  "notify",
  "loading",
];
const DEMO_CUES: BuiltinCue[] = ["tap", "success", "error", "notify"];
const EMPHASES: Emphasis[] = ["subtle", "normal", "strong"];

export function ThemeGallery({ themes }: { themes: ThemeInfo[] }) {
  const [emphasis, setEmphasis] = useState<Emphasis>("normal");
  const [active, setActive] = useState<string | null>(null);
  const [exportCue, setExportCue] = useState<BuiltinCue>("tap");
  const [downloadingTheme, setDownloadingTheme] = useState<string | null>(null);

  // Theme Mixer state
  const [customName, setCustomName] = useState("custom");
  const [baseTheme, setBaseTheme] = useState("glass");
  const [cueMap, setCueMap] = useState<Record<BuiltinCue, string>>(() =>
    Object.fromEntries(ALL_CUES.map((c) => [c, "glass"])) as Record<BuiltinCue, string>,
  );
  const [copied, setCopied] = useState(false);

  function trigger(theme: string, cue: BuiltinCue) {
    setActive(`${theme}-${cue}`);
    void playCue(cue, { theme, emphasis });
    setTimeout(() => setActive((current) => (current === `${theme}-${cue}` ? null : current)), 400);
  }

  async function exportThemeWav(themeName: string, cue: BuiltinCue = exportCue) {
    setDownloadingTheme(themeName);
    try {
      await downloadCueWav(cue, `${themeName}-${cue}.wav`, { theme: themeName, emphasis });
    } finally {
      setDownloadingTheme(null);
    }
  }

  const mixedTheme = useMemo(() => {
    const base = getTheme(baseTheme);
    const cues = Object.fromEntries(
      ALL_CUES.map((cue) => [cue, getTheme(cueMap[cue]).cues[cue]]),
    );
    return defineTheme({
      name: customName.trim() || "custom",
      cues,
      gain: base.gain,
      room: base.room,
      space: base.space,
    });
  }, [baseTheme, cueMap, customName]);

  const mixerSnippet = useMemo(() => {
    const uniqueThemes = Array.from(new Set([baseTheme, ...Object.values(cueMap)]));
    const imports = uniqueThemes.join(", ");
    const cueLines = ALL_CUES.map((cue) => `    ${cue}: ${cueMap[cue]}.cues.${cue},`).join("\n");
    return `import { defineTheme, setTheme } from "@resound/resound";
import { ${imports} } from "@resound/resound/themes";

export const ${customName.replace(/[^a-zA-Z0-9_]/g, "") || "customTheme"} = defineTheme({
  name: "${customName.trim() || "custom"}",
  gain: ${baseTheme}.gain,
  room: ${baseTheme}.room,
  space: ${baseTheme}.space,
  cues: {
${cueLines}
  },
});

setTheme(${customName.replace(/[^a-zA-Z0-9_]/g, "") || "customTheme"});`;
  }, [baseTheme, cueMap, customName]);

  return (
    <div className="space-y-14">
      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-foreground">Emphasis</span>
            <div className="flex h-9 items-center gap-1 rounded-full border bg-background p-1">
              {EMPHASES.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setEmphasis(value)}
                  className={cn(
                    "h-7 cursor-pointer rounded-full px-3 text-sm font-medium capitalize transition-colors",
                    emphasis === value
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">WAV cue:</span>
            <select
              value={exportCue}
              onChange={(e) => setExportCue(e.target.value as BuiltinCue)}
              className="h-9 cursor-pointer rounded-full border bg-background px-3 text-sm text-foreground outline-none"
            >
              {ALL_CUES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {themes.map((theme) => (
            <div key={theme.name} className="rounded-2xl bg-muted p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-medium text-foreground">{theme.title}</h2>
                <div className="flex items-center gap-2">
                  <code className="font-mono text-xs text-muted-foreground">{theme.name}</code>
                  <button
                    type="button"
                    disabled={downloadingTheme === theme.name}
                    onClick={() => exportThemeWav(theme.name)}
                    title={`Download ${theme.name}-${exportCue}.wav`}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-background px-2.5 py-1 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-secondary disabled:opacity-50"
                  >
                    <Download className="size-3" />
                    {downloadingTheme === theme.name ? "..." : ".wav"}
                  </button>
                </div>
              </div>
              <p className="mt-2 min-h-10 text-sm text-muted-foreground">{theme.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {DEMO_CUES.map((cue) => {
                  const key = `${theme.name}-${cue}`;
                  return (
                    <button
                      key={cue}
                      type="button"
                      onClick={() => trigger(theme.name, cue)}
                      className={cn(
                        "cursor-pointer rounded-full bg-background px-3 py-1.5 text-sm font-medium text-foreground shadow-xs transition-transform hover:scale-105 active:scale-95",
                        active === key && "ring-2 ring-ring/50",
                      )}
                    >
                      {cue}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Theme Customizer & Mixer */}
      <section className="rounded-3xl border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Theme Customizer &amp; Mixer</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Mix and match individual cues across themes, preview them live, and export a custom{" "}
              <code className="font-mono text-xs">defineTheme(...)</code> snippet.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            className="rounded-full"
            onClick={() => {
              setBaseTheme("glass");
              setCueMap(Object.fromEntries(ALL_CUES.map((c) => [c, "glass"])) as Record<BuiltinCue, string>);
            }}
          >
            <RotateCcw className="size-4" />
            Reset mixer
          </Button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Custom theme name
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="h-9 rounded-md border bg-background px-3 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Base space &amp; gain
            <select
              value={baseTheme}
              onChange={(e) => {
                const next = e.target.value;
                setBaseTheme(next);
              }}
              className="h-9 cursor-pointer rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {themes.map((t) => (
                <option key={t.name} value={t.name}>
                  {t.title} ({t.name})
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_CUES.map((cue) => (
            <div key={cue} className="flex items-center justify-between gap-2 rounded-xl border bg-muted/40 p-3">
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold text-foreground">{cue}</p>
                <select
                  value={cueMap[cue]}
                  onChange={(e) =>
                    setCueMap((prev) => ({ ...prev, [cue]: e.target.value }))
                  }
                  className="mt-1 h-8 w-full cursor-pointer rounded-md border bg-background px-2 text-xs text-foreground outline-none"
                >
                  {themes.map((t) => (
                    <option key={t.name} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => void playCue(cue, { theme: mixedTheme, emphasis })}
                  title={`Play ${cue}`}
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105 active:scale-95"
                >
                  <Play className="size-3.5 fill-current" />
                </button>
                <button
                  type="button"
                  onClick={() => void downloadCueWav(cue, `${customName || "custom"}-${cue}.wav`, { theme: mixedTheme, emphasis })}
                  title={`Download ${cue}.wav`}
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full border bg-background text-foreground hover:bg-muted"
                >
                  <Download className="size-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border bg-muted/30">
          <div className="flex items-center justify-between border-b px-4 py-2.5">
            <span className="font-mono text-xs text-muted-foreground">custom-theme.ts</span>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(mixerSnippet);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs font-medium text-foreground shadow-xs hover:bg-secondary"
            >
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              {copied ? "Copied" : "Copy snippet"}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
            <code>{mixerSnippet}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}
