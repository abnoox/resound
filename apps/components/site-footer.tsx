import { Package } from "lucide-react";
import Link from "next/link";
import { GitHubLogo } from "@/components/icons/github-logo";
import { XLogo } from "@/components/icons/x-logo";
import { PillButton } from "@/components/pill-button";
import { SiteLogo } from "@/components/site-logo";
import { RESOUND_SOUND_COUNT, RESOUND_THEME_COUNT } from "@/lib/resound";

const GITHUB_REPO = "1xcoder-1/resound";
const ISSUES_URL = `https://github.com/${GITHUB_REPO}/issues`;

const COLUMNS: {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}[] = [
  {
    title: "Library",
    links: [
      { label: "All sounds", href: "/sounds" },
      { label: "Themes", href: "/themes" },
      { label: "Cues", href: "/docs/cues" },
      { label: "Layers", href: "/docs/layers" },
      { label: "Frameworks", href: "/docs/frameworks" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Quick start", href: "/docs" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Effects", href: "/docs/effects" },
      { label: "AI & agents", href: "/docs/ai-agents" },
      { label: "Settings", href: "/docs/settings" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "GitHub", href: `https://github.com/${GITHUB_REPO}`, external: true },
      { label: "npm", href: "https://www.npmjs.com/package/@resound/resound", external: true },
      { label: "License", href: `https://github.com/${GITHUB_REPO}/blob/main/LICENSE`, external: true },
      { label: "X", href: "https://x.com/anahoward", external: true },
      { label: "Contact", href: ISSUES_URL, external: true },
    ],
  },
];

/**
 * The site footer: a lead panel beside the link columns, then the round social
 * controls and the copyright line.
 */
export function SiteFooter() {
  return (
    <footer className="bg-background py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* Lead */}
          <div className="max-w-md">
            <Link href="/" aria-label="Resound home" className="flex items-center">
              <SiteLogo />
            </Link>

            <h2 className="mt-6 text-2xl leading-tight font-medium tracking-tight text-foreground md:text-3xl">
              Ship the sound, keep the code.
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              New sounds, themes and recipes every week. Install one with a command and it is
              yours to tune. No audio files, no runtime dependencies, no upgrade path to fight.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PillButton size="sm" tone="dark" label="Browse the sounds" direction="right" asChild>
                <Link href="/sounds" />
              </PillButton>
              <PillButton size="sm" tone="outline" label="Read the docs" asChild>
                <Link href="/docs" />
              </PillButton>
            </div>

            <p className="mt-8 text-base text-muted-foreground">
              Questions, feedback or a custom sound request?{" "}
              <a
                href={ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:underline"
              >
                Open an issue on GitHub
              </a>
              . We read all of it.
            </p>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:justify-items-end">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-medium text-foreground">{column.title}</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t pt-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <a
              href={`https://github.com/${GITHUB_REPO}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resound on GitHub"
              className="flex size-10 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <GitHubLogo width={18} height={18} />
            </a>
            <a
              href="https://x.com/anahoward"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resound on X"
              className="flex size-10 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <XLogo className="size-4" />
            </a>
            <a
              href="https://www.npmjs.com/package/@resound/resound"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resound on npm"
              className="flex size-10 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Package className="size-4" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground">
            © 2026,{" "}
            <a href="https://resound.ana.sh" className="text-foreground hover:underline">
              Resound
            </a>
            . {RESOUND_SOUND_COUNT} sounds, {RESOUND_THEME_COUNT} themes, MIT license.
          </p>
        </div>
      </div>
    </footer>
  );
}
