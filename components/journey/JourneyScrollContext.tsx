"use client";

import { createContext, useContext, type ReactNode, type RefObject } from "react";

export type JourneyScrollState = {
  scrollRef: RefObject<HTMLDivElement | null | undefined>;
  progress: number;
  isWalking: boolean;
  walkDirection: 1 | -1;
  activeId: string;
  isBookMode: boolean;
};

const JourneyScrollContext = createContext<JourneyScrollState | null>(null);

export function JourneyScrollProvider({
  value,
  children,
}: {
  value: JourneyScrollState;
  children: ReactNode;
}) {
  return (
    <JourneyScrollContext.Provider value={value}>
      {children}
    </JourneyScrollContext.Provider>
  );
}

export function useJourneyScroll() {
  const ctx = useContext(JourneyScrollContext);
  if (!ctx) {
    throw new Error("useJourneyScroll must be used within JourneyScrollProvider");
  }
  return ctx;
}