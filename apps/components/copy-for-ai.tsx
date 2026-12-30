"use client";

import { Check, Copy, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CopyForAiProps {
  prompt: string;
  label?: string;
  variant?: "default" | "outline" | "secondary";
  className?: string;
}

/** Copies a ready-to-paste prompt for an AI coding agent. */
export function CopyForAi({ prompt, label = "Copy prompt", variant = "outline", className }: CopyForAiProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Button
      type="button"
      variant={variant}
      size="sm"
      onClick={copy}
      className={cn("h-9 gap-1.5 rounded-full px-3.5 text-[13px]", className)}
    >
      {copied ? <Check className="size-4 text-emerald-600" /> : <Sparkles className="size-4" />}
      {copied ? "Copied prompt" : label}
    </Button>
  );
}
