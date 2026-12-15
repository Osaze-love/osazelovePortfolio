"use client";

import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type ScrollCarouselProps = {
  items: React.ReactNode[];
  itemClassName?: string;
  onActiveChange?: (index: number) => void;
  className?: string;
  autoPlay?: boolean;
  autoPlayMs?: number;
  showControls?: boolean;
};

export function ScrollCarousel({
  items,
  itemClassName,
  onActiveChange,
  className,
  autoPlay = true,
  autoPlayMs = 4500,
  showControls = true,
}: ScrollCarouselProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const activeRef = useRef(active);
  activeRef.current = active;
  const onChangeRef = useRef(onActiveChange);
  onChangeRef.current = onActiveChange;

  const scrollTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || items.length === 0) return;
      const clamped = ((index % items.length) + items.length) % items.length;
      const child = track.children[clamped] as HTMLElement | undefined;
      if (!child) return;

      activeRef.current = clamped;
      setActive(clamped);
      onChangeRef.current?.(clamped);

      const maxScroll = track.scrollWidth - track.clientWidth;
      const target =
        child.offsetLeft - (track.clientWidth - child.clientWidth) / 2;

      track.scrollTo({
        left: Math.max(0, Math.min(maxScroll, target)),
        behavior: "smooth",
      });
    },
    [items.length]
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.08 }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const shift = (dir: -1 | 1) => {
    scrollTo(activeRef.current + dir);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const best = visible[0]?.target as HTMLElement | undefined;
        if (!best?.dataset.index) return;
        const idx = Number(best.dataset.index);
        if (Number.isNaN(idx)) return;
        setActive(idx);
        onChangeRef.current?.(idx);
      },
      { root: track, threshold: [0.35, 0.55, 0.75], rootMargin: "0px" }
    );

    Array.from(track.children).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items.length]);

  useEffect(() => {
    if (!autoPlay || paused || !inView || items.length <= 1) return;
    const id = window.setInterval(() => {
      const next = (activeRef.current + 1) % items.length;
      scrollTo(next);
    }, autoPlayMs);
    return () => window.clearInterval(id);
  }, [autoPlay, autoPlayMs, paused, inView, items.length, scrollTo]);

  return (
    <div
      ref={rootRef}
      className={cn("relative", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="relative">
        {showControls && (
          <CarouselArrows shift={shift} total={items.length} />
        )}
        <div
          ref={trackRef}
          className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-pl-5 md:scroll-pl-8 pb-4 -mx-5 px-5 md:-mx-8 md:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, i) => (
            <div key={i} data-index={i} className={cn("snap-center shrink-0", itemClassName)}>
              {item}
            </div>
          ))}
        </div>
      </div>

      {showControls && (
        <CarouselDots active={active} total={items.length} scrollTo={scrollTo} />
      )}
    </div>
  );
}

function CarouselArrows({
  shift,
  total,
}: {
  shift: (dir: -1 | 1) => void;
  total: number;
}) {
  return (
    <>
      <button
        type="button"
        onClick={() => shift(-1)}
        disabled={total <= 1}
        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full border border-border bg-background/90 backdrop-blur disabled:opacity-30 hover:bg-muted"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => shift(1)}
        disabled={total <= 1}
        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full border border-border bg-background/90 backdrop-blur disabled:opacity-30 hover:bg-muted"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </>
  );
}

function CarouselDots({
  active,
  total,
  scrollTo,
}: {
  active: number;
  total: number;
  scrollTo: (i: number) => void;
}) {
  return (
    <div className="flex justify-center gap-2 mt-4">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => scrollTo(i)}
          className={cn(
            "h-1.5 rounded-full transition-all",
            i === active ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-primary/50"
          )}
          aria-label={`Go to slide ${i + 1}`}
        />
      ))}
    </div>
  );
}