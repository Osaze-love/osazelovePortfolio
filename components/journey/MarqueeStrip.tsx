"use client";

import { cn } from "@/lib/utils";

type MarqueeStripProps = {
  items: string[];
  reverse?: boolean;
  className?: string;
};

export function MarqueeStrip({ items, reverse, className }: MarqueeStripProps) {
  const row = [...items, ...items];

  return (
    <div
      className={cn(
        "overflow-hidden border-y border-border bg-muted/30 py-3",
        className
      )}
    >
      <div
        className={cn(
          "flex w-max gap-3 animate-marquee",
          reverse && "animate-marquee-reverse"
        )}
      >
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="shrink-0 px-4 py-1.5 rounded-full border border-border bg-background/80 font-mono text-xs text-muted-foreground uppercase tracking-wide"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}