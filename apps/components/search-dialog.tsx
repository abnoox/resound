"use client";

import { Command as CommandPrimitive } from "cmdk";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Palette,
  Search,
  Volume2,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import type { SearchIndex, SearchSound, SearchTheme } from "@/lib/search";

interface Result {
  title: string;
  description: string;
  href: string;
  keywords: string;
}

const PAGES: Result[] = [
  { title: "All sounds", description: "Browse every sound in the library.", href: "/sounds", keywords: "library browse catalogue" },
  { title: "Themes", description: "Listen to the built-in themes.", href: "/themes", keywords: "gallery listen materials lumen" },
  { title: "Docs", description: "Guides and API reference.", href: "/docs", keywords: "documentation guides reference" },
];

const GUIDES: Result[] = [
  { title: "Quick start", description: "Install, bind the markup and play your first sound.", href: "/docs", keywords: "setup getting started bind play first cue" },
  { title: "Installation", description: "Add @resound/resound to React, Next.js, Vue, Svelte, Astro, Angular or plain HTML.", href: "/docs/installation", keywords: "npm bun pnpm yarn package setup install monorepo" },
  { title: "Cues", description: "The eleven semantic cues every theme carries.", href: "/docs/cues", keywords: "tap type select toggle open close success warning error notify loading" },
  { title: "Themes", description: "Built-in themes matched by loudness.", href: "/docs/themes", keywords: "glass wood synth minimal soft arcade mechanical organic dreamy scifi lumen setTheme" },
  { title: "Layers", description: "Tones, FM voices, noise, struck objects and kit parts.", href: "/docs/layers", keywords: "tone fm noise struck kit defineLayer" },
  { title: "Effects", description: "Reverb, room, hall, echo and saturation.", href: "/docs/effects", keywords: "reverb hall echo saturate drive" },
  { title: "Frameworks", description: "React, Next.js, Vue, Svelte, Astro and Angular adapters, plus TypeScript and monorepo notes.", href: "/docs/frameworks", keywords: "react nextjs vue svelte astro angular typescript pnpm adapter html vanilla" },
  { title: "Settings", description: "Volume, enable, disable, hold and stop.", href: "/docs/settings", keywords: "volume mute enable disable hold stop" },
  { title: "AI & agents", description: "Copy a prompt and let your agent wire Resound in.", href: "/docs/ai-agents", keywords: "ai agent prompt mcp claude cursor" },
];

// The sounds shown before anything is typed.
const POPULAR = ["softTap", "successChime", "hoverTint", "toggleOn", "ping", "softNo"];

const LIST_MAX = 6;

const GROUP_CLASS =
  "mb-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:uppercase";

function contains(haystack: string, needle: string) {
  return haystack.toLowerCase().includes(needle);
}

function ResultItem({
  value,
  onSelect,
  icon,
  title,
  subtitle,
  trailing,
}: {
  value: string;
  onSelect: () => void;
  icon: ReactNode;
  title: string;
  subtitle?: string;
  trailing?: ReactNode;
}) {
  return (
    <CommandPrimitive.Item
      value={value}
      onSelect={onSelect}
      className="group flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-1.5 text-left outline-hidden select-none data-[selected=true]:bg-muted"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-data-[selected=true]:bg-background group-data-[selected=true]:text-foreground">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-foreground">{title}</span>
        {subtitle && <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>}
      </span>
      {trailing && (
        <span className="hidden shrink-0 font-mono text-xs text-muted-foreground sm:block">
          {trailing}
        </span>
      )}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-data-[selected=true]:opacity-100"
      />
    </CommandPrimitive.Item>
  );
}

/**
 * The site's search palette: sounds, themes, guides and pages in one list. It
 * opens from the navbar on any page, or with Cmd/Ctrl+K, and navigates with the
 * arrow keys and Enter.
 */
export function SearchDialog({
  open,
  onOpenChange,
  index,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  index?: SearchIndex;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();

  // A fresh palette each time it opens, with the cursor already in the field.
  useEffect(() => {
    if (!open) return;
    setQuery("");
    const id = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(id);
  }, [open]);

  const go = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  const results = useMemo(() => {
    const allSounds = index?.sounds ?? [];
    const allThemes = index?.themes ?? [];

    if (!trimmed) {
      const popular = POPULAR.map((name) => allSounds.find((sound) => sound.name === name)).filter(
        (sound): sound is SearchSound => Boolean(sound),
      );
      const rest = allSounds.filter((sound) => !POPULAR.includes(sound.name));
      return {
        sounds: [...popular, ...rest].slice(0, LIST_MAX),
        themes: allThemes.slice(0, 3),
        guides: GUIDES.slice(0, 3),
        pages: PAGES,
      };
    }

    return {
      sounds: allSounds
        .filter((sound) => contains(`${sound.label} ${sound.name} ${sound.category}`, trimmed))
        .slice(0, 8),
      themes: allThemes
        .filter((theme) => contains(`${theme.title} ${theme.name} ${theme.description}`, trimmed))
        .slice(0, 3),
      guides: GUIDES.filter((guide) => contains(`${guide.title} ${guide.description} ${guide.keywords}`, trimmed)).slice(
        0,
        5,
      ),
      pages: PAGES.filter((page) => contains(`${page.title} ${page.description} ${page.keywords}`, trimmed)).slice(0, 3),
    };
  }, [index, trimmed]);

  const total =
    results.sounds.length + results.themes.length + results.guides.length + results.pages.length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="backdrop-blur-[2px]" />
        <DialogContent
          showCloseButton={false}
          aria-describedby={undefined}
          className="top-[12vh] left-1/2 flex max-h-[64vh] w-[calc(100%-2rem)] max-w-xl translate-x-[-50%] translate-y-0 flex-col gap-0 overflow-hidden rounded-2xl border bg-background p-0 shadow-2xl duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:max-w-xl"
        >
          <DialogTitle className="sr-only">Search Resound</DialogTitle>
          <DialogDescription className="sr-only">
            Search sounds, themes, docs and pages.
          </DialogDescription>

          <CommandPrimitive
            shouldFilter={false}
            loop
            className="flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-transparent text-foreground"
          >
            {/* Query row */}
            <div className="flex h-14 shrink-0 items-center gap-3 border-b px-4">
              <Search className="size-4.5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <CommandPrimitive.Input
                ref={inputRef}
                value={query}
                onValueChange={setQuery}
                placeholder="Search sounds, themes and docs…"
                aria-label="Search sounds, themes and docs"
                className="h-full w-full flex-1 bg-transparent text-base text-foreground outline-hidden placeholder:text-muted-foreground"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              ) : null}
              <Kbd className="hidden shrink-0 sm:inline-flex">esc</Kbd>
            </div>

            {/* Results */}
            <CommandPrimitive.List className="scrollbar-hide min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain p-2">
              {total === 0 ? (
                <div className="flex flex-col items-center gap-1.5 px-6 py-12 text-center">
                  <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <Search className="size-4" aria-hidden="true" />
                  </span>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    No results for “{query.trim()}”
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Try a sound name, a theme or a docs page.
                  </p>
                </div>
              ) : (
                <>
                  {results.sounds.length > 0 && (
                    <CommandPrimitive.Group
                      heading={trimmed ? "Sounds" : "Popular sounds"}
                      className={GROUP_CLASS}
                    >
                      {results.sounds.map((sound: SearchSound) => (
                        <ResultItem
                          key={sound.name}
                          value={`sound-${sound.name}`}
                          onSelect={() => go(`/sounds/${sound.name}`)}
                          icon={<Volume2 className="size-4" aria-hidden="true" />}
                          title={sound.label}
                          subtitle={sound.category}
                          trailing={sound.name}
                        />
                      ))}
                    </CommandPrimitive.Group>
                  )}

                  {results.themes.length > 0 && (
                    <CommandPrimitive.Group heading="Themes" className={GROUP_CLASS}>
                      {results.themes.map((theme: SearchTheme) => (
                        <ResultItem
                          key={theme.name}
                          value={`theme-${theme.name}`}
                          onSelect={() => go("/themes")}
                          icon={<Palette className="size-4" aria-hidden="true" />}
                          title={`${theme.title} theme`}
                          subtitle={theme.description}
                          trailing={theme.name}
                        />
                      ))}
                    </CommandPrimitive.Group>
                  )}

                  {results.guides.length > 0 && (
                    <CommandPrimitive.Group heading="Docs" className={GROUP_CLASS}>
                      {results.guides.map((guide) => (
                        <ResultItem
                          key={guide.href}
                          value={`doc-${guide.href}`}
                          onSelect={() => go(guide.href)}
                          icon={<BookOpen className="size-4" aria-hidden="true" />}
                          title={guide.title}
                          subtitle={guide.description}
                        />
                      ))}
                    </CommandPrimitive.Group>
                  )}

                  {results.pages.length > 0 && (
                    <CommandPrimitive.Group heading="Pages" className={GROUP_CLASS}>
                      {results.pages.map((page) => (
                        <ResultItem
                          key={page.href}
                          value={`page-${page.href}`}
                          onSelect={() => go(page.href)}
                          icon={<Compass className="size-4" aria-hidden="true" />}
                          title={page.title}
                          subtitle={page.description}
                        />
                      ))}
                    </CommandPrimitive.Group>
                  )}
                </>
              )}
            </CommandPrimitive.List>

            {/* Footer hints */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground">
              <span className="hidden items-center gap-3 sm:flex">
                <span className="flex items-center gap-1">
                  <Kbd>↑</Kbd>
                  <Kbd>↓</Kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <Kbd>↵</Kbd>
                  open
                </span>
              </span>
              <span className="ml-auto tabular-nums">
                {total} result{total === 1 ? "" : "s"}
              </span>
            </div>
          </CommandPrimitive>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
