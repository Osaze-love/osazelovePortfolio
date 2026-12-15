"use client";

import { AnimeWindow } from "@/components/journey/AnimeWindow";
import { GameCard } from "@/components/journey/GameCard";
import type { ExperienceItem } from "@/lib/experience-data";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";

const workModeStyles: Record<string, string> = {
  Remote: "text-emerald-400 border-emerald-500/35 bg-emerald-500/15",
  Hybrid: "text-amber-400 border-amber-500/35 bg-amber-500/15",
  "On-site": "text-sky-400 border-sky-500/35 bg-sky-500/15",
};

type ExperienceQuestDeckProps = {
  experiences: ExperienceItem[];
};

export function ExperienceQuestDeck({ experiences }: ExperienceQuestDeckProps) {
  const [active, setActive] = useState(0);
  const exp = experiences[active];
  const missionNum = experiences.length - active;
  const atStart = active === 0;
  const atEnd = active === experiences.length - 1;

  const go = useCallback(
    (dir: -1 | 1) => {
      setActive((i) => Math.min(experiences.length - 1, Math.max(0, i + dir)));
    },
    [experiences.length]
  );

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-4 md:gap-5 flex-1 min-h-0 justify-center">
      <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-widest opacity-80">
        <span className="text-accent">Mission briefing</span>
        <span>
          {String(active + 1).padStart(2, "0")} / {String(experiences.length).padStart(2, "0")}
        </span>
      </div>

      <div className="relative flex items-stretch gap-2 md:gap-3">
        <button
          type="button"
          aria-label="Previous mission"
          disabled={atEnd}
          onClick={() => go(1)}
          className={cn(
            "hidden sm:flex shrink-0 self-center w-10 h-10 rounded-xl border-2 items-center justify-center transition-colors",
            atEnd
              ? "border-border/30 text-foreground/25 cursor-not-allowed"
              : "border-border/50 bg-black/30 hover:border-accent/50 hover:text-accent"
          )}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${exp.company}-${active}`}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.99 }}
              transition={{ duration: 0.25 }}
            >
              <GameCard
                accent="crimson"
                className="overflow-hidden min-h-[min(58vh,28rem)] sm:min-h-[min(62vh,30rem)]"
                innerClassName="!p-0 flex flex-col min-h-[inherit]"
              >
                <div
                  className={cn(
                    "relative h-36 sm:h-44 md:h-48 w-full shrink-0 bg-gradient-to-br",
                    exp.logo ? "bg-card" : exp.accent
                  )}
                >
                  {exp.logo ? (
                    <Image
                      src={exp.logo}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 36rem"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute top-3 right-3 font-mono text-xs text-amber-300 bg-black/55 px-2.5 py-1 rounded-lg border border-amber-500/35">
                    {exp.xp}
                  </div>
                  <div className="absolute bottom-3 left-4 right-4">
                    <p className="font-mono text-[10px] uppercase text-accent mb-0.5">
                      Mission {missionNum}
                    </p>
                    <h3 className="font-display text-lg sm:text-2xl font-bold text-white leading-tight drop-shadow-md">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-white/90 mt-0.5">{exp.company}</p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col min-h-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span>
                      {exp.flag} {exp.location}
                    </span>
                    <span className="hidden sm:inline opacity-40">·</span>
                    <span className="text-xs opacity-75">{exp.date}</span>
                    <span
                      className={cn(
                        "text-[10px] px-2 py-0.5 rounded border uppercase font-mono",
                        workModeStyles[exp.workMode]
                      )}
                    >
                      {exp.workMode}
                    </span>
                  </div>

                  <AnimeWindow
                    title="Objectives"
                    className="flex-1 min-h-0 flex flex-col"
                    bodyClassName="!p-4 sm:!p-5 flex-1 min-h-[min(26vh,13.5rem)] sm:min-h-[min(28vh,15rem)] max-h-[min(34vh,17rem)] overflow-y-auto journey-panel-scroll space-y-2.5"
                  >
                    {exp.details.map((d, di) => (
                      <p key={d} className="flex gap-2 text-sm leading-relaxed opacity-90">
                        <span className="font-mono text-primary text-xs shrink-0">
                          {String(di + 1).padStart(2, "0")}
                        </span>
                        {d}
                      </p>
                    ))}
                  </AnimeWindow>
                </div>
              </GameCard>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          aria-label="Next mission"
          disabled={atStart}
          onClick={() => go(-1)}
          className={cn(
            "hidden sm:flex shrink-0 self-center w-10 h-10 rounded-xl border-2 items-center justify-center transition-colors",
            atStart
              ? "border-border/30 text-foreground/25 cursor-not-allowed"
              : "border-border/50 bg-black/30 hover:border-accent/50 hover:text-accent"
          )}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex sm:hidden justify-center gap-3">
        <button
          type="button"
          disabled={atEnd}
          onClick={() => go(1)}
          className={cn(
            "flex-1 max-w-[8rem] py-2 rounded-lg border-2 font-mono text-xs uppercase",
            atEnd ? "border-border/30 opacity-40" : "border-border/50 bg-black/25"
          )}
        >
          Older
        </button>
        <button
          type="button"
          disabled={atStart}
          onClick={() => go(-1)}
          className={cn(
            "flex-1 max-w-[8rem] py-2 rounded-lg border-2 font-mono text-xs uppercase",
            atStart ? "border-border/30 opacity-40" : "border-border/50 bg-black/25"
          )}
        >
          Newer
        </button>
      </div>

      <motion.nav
        aria-label="Jump to mission"
        data-wheel-lock
        className="flex gap-2.5 overflow-x-auto pb-1 journey-panel-scroll snap-x justify-start sm:justify-center px-0.5"
      >
        {experiences.map((item, i) => {
          const selected = i === active;
          const num = experiences.length - i;
          return (
            <button
              key={`${item.company}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-current={selected ? "true" : undefined}
              title={`${item.role} · ${item.company}`}
              className={cn(
                "snap-center shrink-0 flex flex-col items-center gap-1.5 transition-transform",
                selected && "scale-105"
              )}
            >
              <span
                className={cn(
                  "relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 overflow-hidden transition-all",
                  selected
                    ? "border-accent shadow-[0_0_18px_rgba(212,168,67,0.35)] ring-2 ring-accent/30"
                    : "border-border/45 opacity-75 hover:opacity-100 hover:border-primary/40"
                )}
              >
                {item.logo ? (
                  <Image src={item.logo} alt="" fill unoptimized className="object-cover" />
                ) : (
                  <span
                    className={cn(
                      "absolute inset-0 flex items-center justify-center text-sm font-bold text-white bg-gradient-to-br",
                      item.accent
                    )}
                  >
                    {item.initials}
                  </span>
                )}
              </span>
              <span
                className={cn(
                  "font-mono text-[9px] tabular-nums",
                  selected ? "text-accent" : "text-foreground/50"
                )}
              >
                {String(num).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </motion.nav>
    </div>
  );
}