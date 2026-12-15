"use client";

import { chapters } from "@/lib/journey-data";

type BookMobileChromeProps = {
  activeId: string;
};

export function BookMobileChrome({ activeId }: BookMobileChromeProps) {
  const index = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeId)
  );
  const chapter = chapters[index] ?? chapters[0];
  const page = index + 1;
  const total = chapters.length;

  return (
    <>
      <div className="book-spine pointer-events-none fixed inset-y-0 left-0 z-[25] w-[14px] md:hidden" aria-hidden />
      <div className="book-edge-glint pointer-events-none fixed inset-y-4 right-0 w-[3px] z-[25] md:hidden" aria-hidden />
      <div className="pointer-events-none fixed top-[env(safe-area-inset-top,0px)] left-4 right-4 z-[25] flex justify-between items-start pt-2 md:hidden">
        <div className="book-ribbon font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-sm">
          Ch. {chapter.num}
        </div>
        <span className="book-page-count font-mono text-[9px] tabular-nums opacity-80 pt-1">
          {page} / {total}
        </span>
      </div>
    </>
  );
}