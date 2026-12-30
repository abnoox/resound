"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import {
  HOME_HERO_SCENES,
  HomeHeroFlatCard,
  HomeHeroLayers,
  type HomeHeroScene,
} from "@/components/home-hero-layers";
import { AngularLogo, AstroLogo, NextjsLogo, ReactLogo, SvelteLogo, VueLogo } from "@/components/icons/framework-logos";
import { PillButton } from "@/components/pill-button";
import { SkyGradient } from "@/components/sky-gradient";
import { cn } from "@/lib/utils";

interface HomeHeroProps {
  /** How many sounds, themes and cues the library holds right now. */
  sounds: number;
  themes: number;
  cues: number;
  className?: string;
}

// A CSS animation, so the copy starts rising at first paint instead of waiting for hydration.
const RISE = "animate-[hero-rise_1s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none";

// Side cards are whole at the stage's edge and only thin out a little toward the page in the middle.
const SIDE_FADE = {
  left: "linear-gradient(to right, #000 60%, rgb(0 0 0 / 0.45) 100%)",
  right: "linear-gradient(to left, #000 60%, rgb(0 0 0 / 0.45) 100%)",
};
// The four side slots, in the order they turn over: where each sits, how large it is drawn and the room it keeps.
const SIDE_SLOTS = [
  { side: "left", zoom: 1, className: "h-84" },
  { side: "right", zoom: 1.06, className: "h-88" },
  { side: "left", zoom: 0.8, className: "mr-10 h-68" },
  { side: "right", zoom: 0.82, className: "ml-12 h-70" },
] as const;
// How long the side cards rest before the next slot swaps its card, and how long the swap takes.
const SWAP_MS = 3400;
const FADE_MS = 1600;

// Drawn cards that take turns around the stage.
const SIDE_DECK: HomeHeroScene[] = [...HOME_HERO_SCENES];

// The frameworks Resound fits, in the order their badges overlap on the chip.
const TOOLS = [
  { label: "React", Logo: ReactLogo, className: "text-[#149ECA]" },
  { label: "Next.js", Logo: NextjsLogo, className: "text-foreground" },
  { label: "Vue", Logo: VueLogo, className: "text-[#41B883]" },
  { label: "Svelte", Logo: SvelteLogo, className: "text-[#FF3E00]" },
  { label: "Astro", Logo: AstroLogo, className: "text-[#BC52EE]" },
  { label: "Angular", Logo: AngularLogo, className: "text-[#DD0031]" },
] as const;

/**
 * The site's one hero: centered copy with a framework chip, over a sky stage
 * where a small page taken apart into floating layers stands between four
 * smaller, quieter cards shown flat.
 */
export function HomeHero({ sounds, themes, cues, className }: HomeHeroProps) {
  // Which card each side slot shows and the one it is letting go of; the rest wait in line, so no card is on stage twice.
  const [deck, setDeck] = React.useState<{
    shown: HomeHeroScene[];
    leaving: (HomeHeroScene | null)[];
    waiting: HomeHeroScene[];
    next: number;
  }>(() => ({
    shown: SIDE_DECK.slice(0, SIDE_SLOTS.length),
    leaving: SIDE_SLOTS.map(() => null),
    waiting: SIDE_DECK.slice(SIDE_SLOTS.length),
    next: 0,
  }));

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setDeck((current) => {
        const [incoming, ...rest] = current.waiting;
        const outgoing = current.shown[current.next];
        if (!incoming || !outgoing) return current;
        const shown = [...current.shown];
        const leaving = [...current.leaving];
        shown[current.next] = incoming;
        leaving[current.next] = outgoing;
        return {
          shown,
          leaving,
          waiting: [...rest, outgoing],
          next: (current.next + 1) % SIDE_SLOTS.length,
        };
      });
    }, SWAP_MS);
    return () => window.clearInterval(id);
  }, []);

  // Once a card has finished fading out, drop it from the slot so it does not stay hidden in the DOM.
  const clearLeaving = (index: number, scene: HomeHeroScene) =>
    setDeck((current) => {
      if (current.leaving[index] !== scene) return current;
      const leaving = [...current.leaving];
      leaving[index] = null;
      return { ...current, leaving };
    });

  const sideSlot = (index: number) => {
    const slot = SIDE_SLOTS[index];
    const card = deck.shown[index];
    const leaving = deck.leaving[index];
    if (!slot || !card) return null;
    const ease = `${FADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1) both`;
    return (
      <div className={cn("relative flex", slot.side === "left" ? "justify-end" : "justify-start", slot.className)}>
        {/* The card going out dissolves in place while the new one rises through it. */}
        {leaving && (
          <div
            key={`out-${leaving}`}
            style={{ animation: `home-hero-card-out ${ease}` }}
            onAnimationEnd={() => clearLeaving(index, leaving)}
            className={cn("home-hero-card-out absolute top-0", slot.side === "left" ? "right-0" : "left-0")}
          >
            <HomeHeroFlatCard scene={leaving} zoom={slot.zoom} />
          </div>
        )}
        <div key={card} style={{ animation: `home-hero-card-in ${ease}` }} className="home-hero-card-in">
          <HomeHeroFlatCard scene={card} zoom={slot.zoom} />
        </div>
      </div>
    );
  };

  return (
    <section className={cn("mx-auto w-full max-w-6xl px-4 md:px-6", className)}>
      <div className="flex flex-col items-center pt-16 text-center md:pt-20">
        <h1
          className={cn(
            "max-w-3xl text-balance text-4xl leading-none font-medium tracking-[-0.04em] md:text-6xl",
            RISE,
          )}
        >
          Sound your interface can feel.
        </h1>
        <p
          className={cn(
            "mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg",
            RISE,
            "[animation-delay:70ms]",
          )}
        >
          <span className="font-medium text-foreground">{sounds}</span> sounds,{" "}
          <span className="font-medium text-foreground">{themes}</span> themes and{" "}
          <span className="font-medium text-foreground">{cues}</span> cues for buttons, forms and
          agents. Play one from code, or bind it to your markup with one attribute.
        </p>

        <div className={cn("mt-7 flex flex-wrap items-center justify-center gap-3", RISE, "[animation-delay:140ms]")}>
          <PillButton size="sm" label="Get started" tone="dark" direction="right" asChild>
            <Link href="/docs" />
          </PillButton>
          <PillButton size="sm" label="Hear the sounds" tone="outline" direction="right" asChild>
            <Link href="/sounds" />
          </PillButton>
        </div>

        {/* The framework chip: a row of overlapping round badges, then the line that names them. */}
        <Link
          href="/docs/frameworks"
          className={cn(
            "group/tools mt-6 inline-flex max-w-full items-center gap-3 rounded-full bg-muted py-1.5 pr-4 pl-1.5 text-sm transition-colors duration-500 hover:bg-foreground/10",
            RISE,
            "[animation-delay:200ms]",
          )}
        >
          <span aria-hidden="true" className="flex shrink-0">
            {TOOLS.map((tool, index) => (
              <span
                key={tool.label}
                title={tool.label}
                className={cn(
                  "flex size-8 items-center justify-center rounded-full bg-background ring-2 ring-muted",
                  tool.className,
                  index > 0 && "-ml-2",
                )}
              >
                <tool.Logo className="size-4" />
              </span>
            ))}
          </span>
          <span className="truncate">
            <span className="font-medium">Works everywhere</span>
            <span className="text-muted-foreground">
              {" "}
              with React, Next.js, Vue, Svelte, Astro and Angular
            </span>
          </span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover/tools:translate-x-0.5"
          />
        </Link>
      </div>

      {/* A picture of the library, not a control: inert keeps the drawing out of the tab order. */}
      <div className="relative isolate mt-14 h-[30rem] overflow-hidden rounded-4xl bg-muted md:mt-20 md:h-[38rem]">
        <SkyGradient preset="dawn" className="absolute inset-0 -z-10" />
        <div inert className="relative flex h-full items-start justify-center px-2 pt-6 select-none md:pt-10">
          {/* The centerpiece: one page taken apart into its layers, floating over the sky. */}
          <HomeHeroLayers className="h-full w-full max-w-xl shrink-0 md:w-[36rem]" />
          {/* The side cards run off the stage's edges and fade out toward the page, each at its own size. */}
          <div
            style={{ maskImage: SIDE_FADE.left, WebkitMaskImage: SIDE_FADE.left }}
            className="absolute top-6 left-0 hidden origin-left -translate-x-[38%] -skew-y-2 flex-col items-end gap-5 md:flex"
          >
            {sideSlot(0)}
            {sideSlot(2)}
          </div>
          <div
            style={{ maskImage: SIDE_FADE.right, WebkitMaskImage: SIDE_FADE.right }}
            className="absolute top-24 right-0 hidden origin-right translate-x-[42%] skew-y-2 flex-col items-start gap-5 md:flex"
          >
            {sideSlot(3)}
            {sideSlot(1)}
          </div>
        </div>
      </div>
    </section>
  );
}
