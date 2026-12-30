"use client";

import { Check, Copy, Terminal } from "lucide-react";
import { useState } from "react";
import { INSTALL_COMMANDS, type PackageManager } from "@/lib/resound";
import { cn } from "@/lib/utils";

const MANAGERS = Object.keys(INSTALL_COMMANDS) as PackageManager[];

export function InstallCommand({ className, compact = false }: { className?: string; compact?: boolean }) {
  const [manager, setManager] = useState<PackageManager>("bun");
  const [copied, setCopied] = useState(false);
  const command = INSTALL_COMMANDS[manager];

  async function copy() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={cn("w-full max-w-2xl overflow-hidden rounded-2xl border bg-card shadow-xs", className)}>
      <div className="flex min-h-11 items-center justify-between gap-2 border-b bg-muted/50 pr-1.5 pl-3">
        {compact ? (
          <span className="flex items-center gap-2 px-1 text-[13px] font-medium text-muted-foreground">
            <Terminal className="size-3.5" />
            Install
          </span>
        ) : (
          <div role="tablist" aria-label="Package manager" className="flex items-center gap-0.5 py-1">
            {MANAGERS.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={manager === item}
                onClick={() => setManager(item)}
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none",
                  manager === item
                    ? "bg-background text-foreground shadow-xs ring-1 ring-border"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={copy}
          aria-label="Copy install command"
          className="flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto bg-muted/30 px-4 py-4 font-mono text-sm leading-6 text-foreground">
        <span className="select-none text-muted-foreground">$ </span>
        {command}
      </pre>
    </div>
  );
}

/** The one-line install command shown next to the docs header actions. */
export function InstallPill({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const command = INSTALL_COMMANDS.bun;

  async function copy() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={cn(
        "inline-flex h-9 max-w-full min-w-0 items-center gap-2 rounded-full border bg-card pr-1 pl-3.5 shadow-xs",
        className,
      )}
    >
      <Terminal className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
      <code className="truncate font-mono text-xs text-foreground sm:text-[13px]">{command}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy install command"}
        title={copied ? "Copied" : "Copy install command"}
        className="ml-0.5 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
      </button>
    </div>
  );
}
