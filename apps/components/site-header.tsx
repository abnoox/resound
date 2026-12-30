"use client";

import {
  Book02Icon,
  Cancel01Icon,
  Menu01Icon,
  Search01Icon,
  SparklesIcon,
  TerminalIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Package } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GitHubLogo } from "@/components/icons/github-logo";
import { XLogo } from "@/components/icons/x-logo";
import { PillButton } from "@/components/pill-button";
import { SearchDialog } from "@/components/search-dialog";
import { SiteLogo } from "@/components/site-logo";
import { SiteThemeToggle } from "@/components/site-theme-toggle";
import { Kbd } from "@/components/ui/kbd";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import type { SearchIndex } from "@/lib/search";
import { cn } from "@/lib/utils";

/**
 * The bar's own links: the things you can browse and read. Everything else lives
 * in the menu panel, with the theme switcher at the bottom.
 */
const NAV: { href: string; label: string }[] = [
  { href: "/sounds", label: "Sounds" },
  { href: "/themes", label: "Themes" },
  { href: "/playground", label: "Playground" },
  { href: "/docs", label: "Docs" },
];

/** The rest, shown in the menu panel. */
const MORE: { href: string; label: string; icon: React.ReactNode }[] = [
  { href: "/docs", label: "Quick start", icon: <HugeiconsIcon icon={Book02Icon} size={16} strokeWidth={2} /> },
  { href: "/docs/installation", label: "Installation", icon: <HugeiconsIcon icon={TerminalIcon} size={16} strokeWidth={2} /> },
  { href: "/docs/ai-agents", label: "AI & agents", icon: <HugeiconsIcon icon={SparklesIcon} size={16} strokeWidth={2} /> },
  { href: "/themes", label: "Theme gallery", icon: <HugeiconsIcon icon={SparklesIcon} size={16} strokeWidth={2} /> },
];

const GITHUB_REPO = "1xcoder-1/resound";

function GitHubLink() {
  return (
    <a
      href={`https://github.com/${GITHUB_REPO}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Resound on GitHub"
      title="GitHub"
      className="hidden size-9 shrink-0 items-center justify-center rounded-full bg-muted/60 text-foreground transition-colors hover:bg-muted sm:flex"
    >
      <GitHubLogo width={16} height={16} />
    </a>
  );
}

/**
 * The site's top bar: the logo on the left, the sections on the true center, and
 * on the right a compact search, GitHub and one round control that opens the menu.
 */
export function SiteHeader({ searchIndex }: { searchIndex?: SearchIndex }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // The mobile panel is part of the page, not a route: a navigation has to close it.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Cmd/Ctrl+K opens the search palette from anywhere on the site.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => {
    if (pathname === href || pathname.startsWith(`${href}/`)) {
      // A more specific link in the bar wins when two sections share a prefix.
      const moreSpecific = NAV.some(
        (other) =>
          other.href !== href &&
          other.href.startsWith(`${href}/`) &&
          (pathname === other.href || pathname.startsWith(`${other.href}/`)),
      );
      return !moreSpecific;
    }
    return false;
  };

  return (
    <>
      <header className="relative z-50 w-full bg-background">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-5 px-4 md:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label="Resound home" className="flex shrink-0 items-center justify-self-start">
            <SiteLogo />
          </Link>

          {/* Equal side columns keep the sections on the bar's true center. */}
          <div className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative cursor-pointer text-base font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 motion-reduce:after:transition-none",
                    active
                      ? "text-foreground after:scale-x-100"
                      : "text-foreground/70 after:scale-x-0 hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 justify-self-end">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="group/search hidden h-9 w-40 cursor-pointer items-center gap-2 rounded-full bg-muted/60 pr-1 pl-3.5 text-left transition-colors hover:bg-muted md:flex xl:w-44"
            >
              <HugeiconsIcon
                icon={Search01Icon}
                size={14}
                strokeWidth={2}
                className="shrink-0 text-foreground/70"
                aria-hidden="true"
              />
              <span className="w-full truncate text-sm text-foreground/70">Search…</span>
              <span className="flex h-7 shrink-0 items-center gap-0.5 rounded-full bg-background px-1.5">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </span>
            </button>

            {/* One cluster: GitHub, search on a phone, and the menu. */}
            <div className="flex items-center gap-1.5">
              <GitHubLink />

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-muted/60 text-foreground transition-colors hover:bg-muted md:hidden"
              >
                <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={2} />
              </button>

              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-muted/60 text-foreground transition-colors hover:bg-muted"
              >
                <HugeiconsIcon icon={Menu01Icon} size={16} strokeWidth={2} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="right"
          aria-describedby={undefined}
          className="w-full gap-0 overflow-y-auto p-0 sm:max-w-md [&>button]:hidden"
        >
          <SheetTitle className="sr-only">Menu</SheetTitle>

          <div className="flex items-center justify-between border-b px-6 py-5">
            <Link href="/" aria-label="Resound home" className="flex shrink-0 items-center" onClick={() => setMenuOpen(false)}>
              <SiteLogo />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-muted/60 text-foreground transition-colors hover:bg-muted"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={2} />
            </button>
          </div>

          {/* The one thing a visitor can do right away. */}
          <div className="border-b px-6 py-5">
            <p className="text-base text-foreground/70">
              Install Resound, own the code. MIT licensed, no account needed.
            </p>
            <PillButton
              tone="dark"
              label="Get started"
              direction="right"
              asChild
              className="mt-4 w-full justify-between"
            >
              <Link href="/docs" onClick={() => setMenuOpen(false)} />
            </PillButton>
          </div>

          {/* The sections, at a size worth reading. */}
          <div className="flex flex-col gap-5 px-6 py-6">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "cursor-pointer text-xl font-medium tracking-tight transition-colors",
                    active ? "text-foreground" : "text-foreground/70 hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 border-t px-6 py-6">
            {MORE.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between text-base font-medium text-foreground/70 transition-colors hover:text-foreground"
              >
                <span className="flex items-center gap-2">{item.label}</span>
                {item.icon}
              </Link>
            ))}

            <a
              href={`https://github.com/${GITHUB_REPO}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between text-base font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              Star on GitHub
              <GitHubLogo width={16} height={16} />
            </a>
            <a
              href="https://www.npmjs.com/package/@resound/resound"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between text-base font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              @resound/resound
              <Package className="size-4" />
            </a>
            <a
              href="https://x.com/anahoward"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between text-base font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              Follow on X
              <XLogo className="size-4" />
            </a>
          </div>

          <div className="mt-auto flex items-center justify-between border-t px-6 py-5">
            <span className="text-base font-medium text-foreground/70">Theme</span>
            <SiteThemeToggle />
          </div>
        </SheetContent>
      </Sheet>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} index={searchIndex} />
    </>
  );
}
