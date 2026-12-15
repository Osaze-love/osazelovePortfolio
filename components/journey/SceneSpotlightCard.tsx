"use client";

import { GameCard } from "@/components/journey/GameCard";
import { cn } from "@/lib/utils";

type SceneSpotlightCardProps = {
  src: string;
  label?: string;
  badge?: string;
  accent?: "default" | "gold" | "crimson" | "jade";
  className?: string;
};

export function SceneSpotlightCard({
  src,
  label,
  badge,
  accent = "gold",
  className,
}: SceneSpotlightCardProps) {
  return (
    <GameCard accent={accent} className={cn("w-full", className)} innerClassName="!p-0">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-gradient-to-b from-black/30 via-background/80 to-black/50 flex flex-col items-center justify-end px-3 pb-3">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        {badge && (
          <span className="absolute top-3 left-3 z-[2] font-mono text-[10px] uppercase px-2 py-1 rounded-sm bg-primary/90 text-primary-foreground">
            {badge}
          </span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          className="relative z-[1] max-h-[78%] w-auto max-w-full object-contain object-bottom drop-shadow-lg"
        />
        {label && (
          <p className="relative z-[1] mt-2 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
            {label}
          </p>
        )}
      </div>
    </GameCard>
  );
}