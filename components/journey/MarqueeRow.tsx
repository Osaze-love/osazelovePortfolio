"use client";

import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type MarqueeRowProps = {
  children: ReactNode;
  className?: string;
  rowClassName?: string;
  /** Seconds to scroll through one full set of items */
  durationSec?: number;
};

export function MarqueeRow({
  children,
  className,
  rowClassName,
  durationSec = 48,
}: MarqueeRowProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const loopWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const items = Children.toArray(children);
  const loop = [...items, ...items];

  const measure = useCallback(() => {
    const inner = innerRef.current;
    if (!inner || items.length === 0) return;
    loopWidthRef.current = inner.scrollWidth / 2;
  }, [items.length]);

  useEffect(() => {
    measure();
    const inner = innerRef.current;
    if (!inner) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(inner);
    return () => ro.disconnect();
  }, [measure, items.length]);

  useEffect(() => {
    const el = outerRef.current;
    if (!el || items.length <= 1) return;

    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!pausedRef.current && loopWidthRef.current > 0) {
        const speed = loopWidthRef.current / durationSec;
        el.scrollLeft += speed * dt;
        if (el.scrollLeft >= loopWidthRef.current) {
          el.scrollLeft -= loopWidthRef.current;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durationSec, items.length]);

  const setPausedState = (value: boolean) => {
    pausedRef.current = value;
    setPaused(value);
  };

  const shift = (dir: -1 | 1) => {
    const el = outerRef.current;
    if (!el) return;
    const step = Math.min(440, Math.max(280, el.clientWidth * 0.72));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  if (items.length === 0) return null;

  return (
    <div
      className={cn("relative group", className)}
      onMouseEnter={() => setPausedState(true)}
      onMouseLeave={() => setPausedState(false)}
    >
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => shift(-1)}
            className={cn(
              "absolute left-1 md:left-2 top-1/2 -translate-y-1/2 z-20",
              "flex h-10 w-10 items-center justify-center rounded-full",
              "border border-border bg-background/95 backdrop-blur shadow-md",
              "opacity-0 pointer-events-none transition-opacity duration-200",
              "group-hover:opacity-100 group-hover:pointer-events-auto",
              "hover:bg-muted focus:opacity-100 focus:pointer-events-auto"
            )}
            aria-label="Scroll back"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => shift(1)}
            className={cn(
              "absolute right-1 md:right-2 top-1/2 -translate-y-1/2 z-20",
              "flex h-10 w-10 items-center justify-center rounded-full",
              "border border-border bg-background/95 backdrop-blur shadow-md",
              "opacity-0 pointer-events-none transition-opacity duration-200",
              "group-hover:opacity-100 group-hover:pointer-events-auto",
              "hover:bg-muted focus:opacity-100 focus:pointer-events-auto"
            )}
            aria-label="Scroll forward"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <div
        ref={outerRef}
        className="overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollBehavior: paused ? "auto" : undefined }}
      >
        <div
          ref={innerRef}
          className={cn("flex w-max gap-4 md:gap-6", rowClassName)}
        >
          {loop.map((child, i) => (
            <div key={i} className="shrink-0">
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}