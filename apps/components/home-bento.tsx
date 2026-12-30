"use client";

import { ArrowRight, Layers, Package, Play, Terminal } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { InstallCommand } from "@/components/install-command";
import { SoundCard } from "@/components/sound-card";
import { playSound } from "@/lib/play-sound";
import {
  RESOUND_SOUND_COUNT,
  RESOUND_THEME_COUNT,
  type SoundInfo,
} from "@/lib/resound";
import { cn } from "@/lib/utils";

const DEMO_BUTTONS: { label: string; name: string; theme: string }[] = [
  { label: "Tap", name: "softTap", theme: "glass" },
  { label: "Toggle", name: "toggleOn", theme: "wood" },
  { label: "Success", name: "successChime", theme: "soft" },
  { label: "Notify", name: "ping", theme: "dreamy" },
  { label: "Open", name: "modalRise", theme: "synth" },
  { label: "Error", name: "softNo", theme: "minimal" },
];

const THEMES = [
  "glass",
  "wood",
  "synth",
  "minimal",
  "soft",
  "arcade",
  "mechanical",
  "organic",
  "dreamy",
  "scifi",
];

const FRAMEWORKS = ["React", "Vue", "Svelte", "Plain HTML"];

const LAYERS = ["tone", "FM", "noise", "struck", "kit"];

const CODE_LINE = `<button data-resound="success">Save</button>`;

export function HomeBento({ featured }: { featured: SoundInfo[] }) {
  const [last, setLast] = useState<string | null>(null);
  const [theme, setTheme] = useState("glass");

  function play(label: string, name: string, cueTheme = theme) {
    setLast(label);
    void playSound(name, { theme: cueTheme });
  }

  return (
    <section className="py-16 md:py-24">
      <div className="mb-8 max-w-2xl">
        <h2 className="text-3xl font-medium leading-[1.05] tracking-tight md:text-4xl">
          One small package. A full sound palette.
        </h2>
        <p className="mt-4 text-base text-muted-foreground md:text-lg">
          Every sound is built in the browser from simple parts. Pick a theme, press a button,
          and listen to how the same cue changes its material.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="flex flex-col justify-between rounded-3xl bg-muted p-6 sm:col-span-2 lg:col-span-3 lg:row-span-2">
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Live demo
            </p>
            <h3 className="mt-2 text-2xl font-medium leading-tight tracking-tight">
              Press a control. Hear Resound.
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              These buttons play the real library in your browser. Change the theme below and
              press them again.
            </p>
          </div>

          <div className="mt-8">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {DEMO_BUTTONS.map((button) => (
                <button
                  key={button.label}
                  type="button"
                  onClick={() => play(button.label, button.name)}
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background/70 active:scale-[0.98]"
                >
                  <Play className="size-3.5 fill-current" />
                  {button.label}
                </button>
              ))}
            </div>
            <p className="mt-4 h-5 text-sm text-muted-foreground">
              {last ? `Played ${last} in the ${theme} theme.` : "No sound played yet."}
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-muted p-6 lg:col-span-3">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Themes
          </p>
          <h3 className="mt-2 text-xl font-medium tracking-tight">
            {RESOUND_THEME_COUNT} themes, matched by loudness.
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {THEMES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setTheme(item);
                  setLast("Success");
                  void playSound("successChime", { theme: item });
                }}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                  item === theme
                    ? "bg-foreground text-background"
                    : "bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-3xl bg-muted p-6 lg:col-span-3">
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Install
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Add the package, then bind it to your markup.
            </p>
          </div>
          <InstallCommand compact className="max-w-none" />
        </div>

        <div className="flex flex-col justify-between rounded-3xl bg-muted p-6 lg:col-span-2">
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              One attribute
            </p>
            <h3 className="mt-2 text-xl font-medium tracking-tight">No wiring needed.</h3>
          </div>
          <pre className="mt-6 overflow-x-auto rounded-xl bg-background px-4 py-3 font-mono text-xs text-foreground">
            {CODE_LINE}
          </pre>
        </div>

        <div className="rounded-3xl bg-muted p-6 lg:col-span-2">
          <Package className="size-5" />
          <p className="mt-4 text-4xl font-medium tracking-tight">{RESOUND_SOUND_COUNT}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            sounds ready to play, with zero audio files.
          </p>
          <Link
            href="/sounds"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-foreground"
          >
            Browse the sounds
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="rounded-3xl bg-muted p-6 lg:col-span-2">
          <Layers className="size-5" />
          <h3 className="mt-4 text-xl font-medium tracking-tight">Built from layers.</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {LAYERS.map((layer) => (
              <span
                key={layer}
                className="rounded-full bg-background px-3 py-1 font-mono text-xs text-muted-foreground"
              >
                {layer}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Mix tones, FM, noise and struck objects. Add reverb, echo or drive.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-3xl bg-muted p-6 lg:col-span-3">
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Frameworks
            </p>
            <h3 className="mt-2 text-xl font-medium tracking-tight">
              Works with the stack you already use.
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {FRAMEWORKS.map((item) => (
              <span
                key={item}
                className="rounded-full bg-background px-3 py-1.5 text-sm font-medium text-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl bg-muted p-6 lg:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Popular sound
            </p>
            <Terminal className="size-4 text-muted-foreground" />
          </div>
          {featured[0] && <SoundCard sound={featured[0]} className="mt-4 bg-background" />}
        </div>
      </div>
    </section>
  );
}
