"use client";

export function AnimeSpeedLines() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-[0.14] dark:opacity-25"
      aria-hidden
    >
      <div className="absolute inset-0 anime-speed-lines" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[140vmax] h-[140vmax] rounded-full border-[1px] border-cyan-500/20" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[100vmax] h-[100vmax] rounded-full border-[1px] border-fuchsia-500/15" />
    </div>
  );
}