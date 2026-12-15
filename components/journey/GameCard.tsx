"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type GameCardProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  accent?: "default" | "gold" | "crimson" | "jade";
  hover?: boolean;
};

const accentRing: Record<NonNullable<GameCardProps["accent"]>, string> = {
  default: "from-primary/50 via-accent/25 to-primary/40",
  gold: "from-amber-500/55 via-amber-300/20 to-orange-600/35",
  crimson: "from-red-600/50 via-primary/30 to-red-900/40",
  jade: "from-emerald-600/40 via-teal-500/15 to-emerald-900/30",
};

export function GameCard({
  children,
  className,
  innerClassName,
  accent = "default",
  hover = true,
}: GameCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl p-[2px] bg-gradient-to-br shadow-lg",
        accentRing[accent],
        hover && "game-card-hover",
        className
      )}
    >
      <div className={cn("game-card-inner h-full", innerClassName)}>{children}</div>
    </div>
  );
}