"use client";

import { chapters } from "@/lib/journey-data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

type JourneyHUDProps = {
  activeId: string;
  progress: number;
};

export function JourneyHUD({ activeId, progress }: JourneyHUDProps) {
  const activeIndex = chapters.findIndex((c) => c.id === activeId);
  const chapter = chapters[activeIndex] ?? chapters[0];

  return (
    <>
      <div className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 w-52">
        <motion.div
          className="anime-window game-panel font-sans text-[10px] uppercase tracking-wider w-full overflow-hidden"
          initial={{ x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="anime-window-title text-[10px] py-2">Journey Map</div>
          <div className="p-4 pt-3">
          <div className="h-1.5 rounded-full bg-muted overflow-hidden mb-4">
            <motion.div
              className="h-full bg-gradient-to-r from-red-700 via-primary to-amber-400"
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 80, damping: 22 }}
            />
          </div>
          <ul className="space-y-2 max-h-[min(52vh,22rem)] overflow-y-auto pr-1 journey-panel-scroll">
            {chapters.map((ch, i) => {
              const isActive = ch.id === activeId;
              const isPast = i < activeIndex;
              return (
                <li key={ch.id}>
                  <a
                    href={ch.id === "home" ? "#home" : `#${ch.id}`}
                    className={cn(
                      "flex items-center gap-2 py-1 transition-colors normal-case text-xs font-sans font-medium",
                      isActive && "text-primary font-medium",
                      isPast && !isActive && "text-amber-800 dark:text-amber-400/85",
                      !isActive && !isPast && "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span
                      className={cn(
                        "w-6 h-6 flex items-center justify-center text-[9px] border rounded font-mono",
                        isActive && "border-primary bg-primary/15",
                        isPast && "border-accent/45 bg-accent/10",
                        !isActive && !isPast && "border-border"
                      )}
                    >
                      {isPast ? "✓" : ch.num}
                    </span>
                    <span className="truncate">{ch.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          </div>
        </motion.div>
      </div>

      {/* Phone: book-style HUD */}
      <div className="fixed bottom-0 left-0 right-0 z-40 xl:hidden md:hidden book-hud border-t border-amber-900/35 bg-[#1a1410]/92 backdrop-blur-md ml-3 mr-1 rounded-tl-xl px-4 py-2.5">
        <div className="flex items-center justify-between gap-3 font-sans text-[10px] font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
          <span className="text-amber-200/90 normal-case tracking-normal">
            <span className="font-mono text-[9px] uppercase tracking-widest text-amber-400/90 block">
              Turning page
            </span>
            <span className="text-xs text-foreground/90">{chapter.label}</span>
          </span>
          <span className="font-mono tabular-nums shrink-0">
            {activeIndex + 1} / {chapters.length}
          </span>
        </div>
        <div className="h-1 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-900 via-amber-600 to-amber-300 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-1.5 text-center font-mono text-[8px] uppercase tracking-[0.2em] text-amber-200/45">
          Swipe up to turn the page
        </p>
      </div>

      {/* Tablet: horizontal journey HUD */}
      <div className="fixed bottom-0 left-0 right-0 z-40 hidden md:block xl:hidden border-t border-border bg-background px-4 py-2.5">
        <div className="flex items-center justify-between font-sans text-[10px] font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
          <span>Walk</span>
          <span className="font-mono tabular-nums">{Math.round(progress)}%</span>
        </div>
        <div className="h-1 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-red-700 via-primary to-amber-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </>
  );
}