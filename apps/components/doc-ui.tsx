import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { CopyForAi } from "@/components/copy-for-ai";
import { InstallPill } from "@/components/install-command";
import { cn } from "@/lib/utils";

/** Title block that opens a docs page: breadcrumb, heading, copy and one-line install. */
export function DocHeader({
  group,
  title,
  description,
  prompt,
  actions = true,
}: {
  group: string;
  title: string;
  description: string;
  prompt: string;
  actions?: boolean;
}) {
  return (
    <header className="border-b pb-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/docs" className="transition-colors hover:text-foreground">
          Docs
        </Link>
        <ChevronRight className="size-3.5 text-muted-foreground/60" aria-hidden="true" />
        <span className="text-foreground">{group}</span>
      </nav>
      <h1 className="mt-5 text-4xl leading-[1.05] font-semibold tracking-tight md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/70 text-pretty sm:text-lg">
        {description}
      </p>
      {actions && (
        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <InstallPill />
          <CopyForAi prompt={prompt} />
        </div>
      )}
    </header>
  );
}

/** Rounded table for props, options, cues and other reference rows. */
export function DocTable({
  head,
  rows,
  className,
}: {
  head: string[];
  rows: ReactNode[][];
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-card shadow-xs", className)}>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50">
            <tr>
              {head.map((cell) => (
                <th
                  key={cell}
                  className="px-4 py-3 text-xs font-medium tracking-wide text-muted-foreground uppercase"
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-t transition-colors hover:bg-muted/30">
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={cn(
                      "px-4 py-3 align-top",
                      cellIndex === 0
                        ? "font-mono text-xs whitespace-nowrap text-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Previous and next page cards at the end of a docs guide. */
export function DocPager({
  previous,
  next,
}: {
  previous: { title: string; href: string } | null;
  next: { title: string; href: string } | null;
}) {
  if (!previous && !next) return null;

  return (
    <nav aria-label="Docs pages" className="mt-16 grid gap-3 border-t pt-8 sm:grid-cols-2">
      {previous ? (
        <Link
          href={previous.href}
          className="group flex flex-col gap-1.5 rounded-2xl border bg-card p-4 shadow-xs transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <span className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            Previous
          </span>
          <span className="text-base font-medium text-foreground">{previous.title}</span>
        </Link>
      ) : (
        <span aria-hidden="true" className="hidden sm:block" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group flex flex-col items-start gap-1.5 rounded-2xl border bg-card p-4 shadow-xs transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none sm:items-end sm:text-right"
        >
          <span className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Next
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
          <span className="text-base font-medium text-foreground">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}
