import {
  FloatingStageDecor,
  type StageDecorVariant,
} from "@/components/journey/FloatingStageDecor";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const stageSurface: Record<SectionVariant, string> = {
  default: "stage-surface--default",
  prologue: "stage-surface--prologue",
  quests: "stage-surface--quests",
  arsenal: "stage-surface--arsenal",
  vault: "stage-surface--vault",
  credits: "stage-surface--credits",
};

const vaultAccentClass = [
  "stage-surface--vault",
  "stage-surface--vault-a1",
  "stage-surface--vault-a2",
] as const;

export type SectionVariant = StageDecorVariant;

type SectionStageProps = {
  id?: string;
  variant?: SectionVariant;
  /** Cycles vault project panel hues (0–2). Ignored outside `vault`. */
  vaultAccent?: 0 | 1 | 2;
  className?: string;
  children: ReactNode;
  bleed?: boolean;
  /** Full-viewport horizontal journey panel */
  panel?: boolean;
  /** Panel spans N viewports of horizontal scroll (sticky content) */
  scrollSpan?: number;
  /** Subtle floating chapter icons */
  decor?: boolean;
};

export function SectionStage({
  id,
  variant = "default",
  vaultAccent = 0,
  className,
  children,
  bleed,
  panel = true,
  scrollSpan = 1,
  decor = true,
}: SectionStageProps) {
  const span = Math.max(1, scrollSpan);
  const surfaceClass =
    variant === "vault"
      ? vaultAccentClass[vaultAccent] ?? vaultAccentClass[0]
      : stageSurface[variant];

  return (
    <section
      id={id}
      className={cn(
        panel
          ? "journey-panel book-page relative shrink-0 overflow-hidden border-r border-border/30 max-md:book-page--spread max-md:w-full max-md:min-h-[100dvh] max-md:h-auto max-md:border-r-0 max-md:snap-start max-md:snap-always max-md:scroll-mt-0 h-[100dvh]"
          : "relative py-20 md:py-28",
        panel && span === 1 && "w-screen max-md:w-full",
        surfaceClass,
        bleed ? "xl:pr-56" : "",
        className
      )}
      style={panel && span > 1 ? { width: `${span * 100}vw` } : undefined}
    >
      {decor && <FloatingStageDecor variant={variant} />}
      <div
        className={cn(
          "relative z-[1]",
          panel && span > 1 && "sticky left-0 top-0 w-screen",
          panel && "h-full max-md:h-auto max-md:min-h-[inherit]",
          panel && "pb-[min(28vh,15rem)] pt-4 max-md:pb-[calc(env(safe-area-inset-bottom,0px)+6.25rem)] max-md:pt-10"
        )}
      >
        <div
          className={cn(
            bleed
              ? "max-w-[100rem] mx-auto px-5 md:px-8 lg:px-10"
              : "max-w-6xl mx-auto px-5 md:px-8",
            panel && "min-h-full flex flex-col",
            panel && span === 1 && "justify-center max-md:justify-start py-6 md:py-10",
            panel && span > 1 && "justify-start py-3 md:py-5",
            surfaceClass && "stage-ink"
          )}
        >
          {children}
        </div>
      </div>
    </section>
  );
}