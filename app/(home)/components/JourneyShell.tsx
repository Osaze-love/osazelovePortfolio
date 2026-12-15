"use client";

import { CursorGlow } from "@/components/journey/CursorGlow";
import { JourneyHUD } from "@/components/journey/JourneyHUD";
import { JourneyScrollProvider } from "@/components/journey/JourneyScrollContext";
import { MulanBackdrop } from "@/components/journey/MulanBackdrop";
import { StarsBackground } from "@/components/journey/StarsBackground";
import { BookMobileChrome } from "@/components/journey/BookMobileChrome";
import { JourneyAudioPlayer } from "@/components/journey/JourneyAudioPlayer";
import { JourneyAudioProvider } from "@/components/journey/JourneyAudioContext";
import { WalkingCharacter } from "@/components/journey/WalkingCharacter";
import { useHorizontalJourney } from "@/hooks/useHorizontalJourney";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export default function JourneyShell({ children }: { children: ReactNode }) {
  const {
    wrapperRef,
    contentRef,
    progress,
    isWalking,
    walkDirection,
    activeId,
    isBookMode,
  } = useHorizontalJourney();

  return (
    <JourneyAudioProvider>
    <JourneyScrollProvider
      value={{
        scrollRef: wrapperRef,
        progress,
        isWalking,
        walkDirection,
        activeId,
        isBookMode,
      }}
    >
      <div
        className={cn(
          "journey-root relative h-[100dvh] w-full overflow-hidden text-foreground",
          "max-md:journey-root--book"
        )}
      >
        <MulanBackdrop />
        <div className="fixed inset-0 bg-game-grid pointer-events-none z-0 opacity-35 max-md:opacity-10 dark:opacity-20" />
        <StarsBackground />
        <CursorGlow />
        <div className="fixed inset-0 scanlines opacity-[0.05] dark:opacity-[0.07] pointer-events-none z-[1]" />
        <WalkingCharacter />
        <BookMobileChrome activeId={activeId} />
        <JourneyHUD activeId={activeId} progress={progress * 100} />
        <JourneyAudioPlayer />

        <div
          ref={wrapperRef}
          className="lenis-wrapper journey-book-scroll relative z-10 h-full w-full max-md:overflow-x-hidden max-md:overflow-y-auto md:overflow-hidden"
        >
          <div
            ref={contentRef}
            id="journey-track"
            className="lenis-content flex min-h-0 flex-nowrap max-md:h-auto max-md:w-full max-md:flex-col md:h-full md:w-max md:flex-row"
          >
            {children}
          </div>
        </div>
      </div>
    </JourneyScrollProvider>
    </JourneyAudioProvider>
  );
}