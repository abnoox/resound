"use client";

import { ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cloneElement, isValidElement, type ReactElement, type MouseEventHandler } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Tone = "light" | "outline" | "dark" | "primary";
type Direction = "up-right" | "right";
type Size = "default" | "sm";

interface PillButtonProps {
  /** Button label, in sentence case. */
  label: string;
  /** Compose the rendered element (for example a Next.js Link) as the root. */
  asChild?: boolean;
  children?: ReactElement;
  href?: string;
  /** Which way the arrow points and travels on hover. */
  direction?: Direction;
  icon?: LucideIcon;
  /** White pill, hairline outline, dark pill, or the accent. */
  tone?: Tone;
  /** Default pill, or the compact one for dense layouts. */
  size?: Size;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
}

const toneStyles: Record<Tone, string> = {
  light: "bg-white text-neutral-950 hover:bg-white/85",
  outline: "border border-current/25 bg-transparent text-current hover:border-current/60 hover:bg-transparent",
  dark: "bg-foreground text-background hover:bg-foreground/85",
  primary: "bg-primary text-primary-foreground hover:bg-primary/85",
};

const sizeStyles: Record<Size, string> = {
  default: "h-12 gap-3 px-6 text-base",
  sm: "h-9 gap-2 px-4 text-sm",
};

const easing = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

// One arrow leaves the way it points while a twin arrives from behind it.
const travel: Record<Direction, { out: string; in: string }> = {
  "up-right": {
    out: "group-hover/button:-translate-y-4 group-hover/button:translate-x-4",
    in: "-translate-x-4 translate-y-4 group-hover/button:translate-x-0 group-hover/button:translate-y-0",
  },
  right: {
    out: "group-hover/button:translate-x-4",
    in: "-translate-x-4 group-hover/button:translate-x-0",
  },
};

export function PillButton({
  label,
  asChild = false,
  children,
  href,
  direction = "up-right",
  icon,
  tone = "light",
  size = "default",
  onClick,
  className,
}: PillButtonProps) {
  const Icon = icon ?? (direction === "right" ? ArrowRight : ArrowUpRight);
  const classes = cn(
    "group/button w-fit cursor-pointer rounded-full font-normal shadow-none transition-colors duration-500",
    sizeStyles[size],
    toneStyles[tone],
    className,
  );

  const inner = (
    <>
      <span>{label}</span>
      <span aria-hidden="true" className="relative size-4 shrink-0 overflow-hidden">
        <Icon className={cn("absolute inset-0 size-4 transition-transform", travel[direction].out, easing)} />
        <Icon className={cn("absolute inset-0 size-4 transition-transform", travel[direction].in, easing)} />
      </span>
    </>
  );

  if (asChild && isValidElement(children)) {
    return (
      <Button asChild className={classes}>
        {cloneElement(children, undefined, inner)}
      </Button>
    );
  }

  if (href) {
    return (
      <Button asChild className={classes}>
        <a href={href}>{inner}</a>
      </Button>
    );
  }

  return (
    <Button type="button" className={classes} onClick={onClick}>
      {inner}
    </Button>
  );
}

