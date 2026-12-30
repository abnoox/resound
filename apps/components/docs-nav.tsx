"use client";

import {
  ArrowUpRight,
  Bell,
  BookOpen,
  Code2,
  Layers,
  Palette,
  Rocket,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Waves,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DocGuide } from "@/lib/docs";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  "quick-start": Rocket,
  installation: Terminal,
  cues: Bell,
  themes: Palette,
  layers: Layers,
  effects: Waves,
  frameworks: Code2,
  settings: SlidersHorizontal,
  "ai-agents": Sparkles,
};

export function DocsNav({ guides }: { guides: DocGuide[] }) {
  const pathname = usePathname();
  const groups = [...new Set(guides.map((guide) => guide.group))];

  return (
    <nav aria-label="Docs" className="flex flex-col gap-6">
      <Link
        href="/docs"
        className="flex items-center gap-2.5 px-2 text-sm font-semibold tracking-tight text-foreground"
      >
        <span className="flex size-7 items-center justify-center rounded-lg bg-foreground text-background">
          <BookOpen className="size-4" aria-hidden="true" />
        </span>
        Documentation
      </Link>

      {groups.map((group) => (
        <div key={group}>
          <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            {group}
          </p>
          <ul className="flex flex-col gap-0.5">
            {guides
              .filter((guide) => guide.group === group)
              .map((guide) => {
                const href = guide.slug === "quick-start" ? "/docs" : `/docs/${guide.slug}`;
                const active = pathname === href;
                const Icon = ICONS[guide.slug] ?? BookOpen;
                return (
                  <li key={guide.slug}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none",
                        active
                          ? "bg-background font-medium text-foreground shadow-xs ring-1 ring-border"
                          : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-4 shrink-0 transition-colors",
                          active ? "text-foreground" : "text-muted-foreground/70 group-hover:text-foreground",
                        )}
                        aria-hidden="true"
                      />
                      <span className="truncate">{guide.title}</span>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
      ))}

      <div className="mt-auto border-t pt-4">
        <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
          Explore
        </p>
        <div className="flex flex-col gap-0.5">
          <Link
            href="/sounds"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-background/60 hover:text-foreground"
          >
            All sounds
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/themes"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-background/60 hover:text-foreground"
          >
            Themes
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
