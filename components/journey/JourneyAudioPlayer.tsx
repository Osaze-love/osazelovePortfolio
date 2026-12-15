"use client";

import { AnimeWindow } from "@/components/journey/AnimeWindow";
import { useJourneyAudio } from "@/components/journey/JourneyAudioContext";
import { cn } from "@/lib/utils";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useState } from "react";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function JourneyAudioPlayer() {
  const { started, playing, current, duration, toggle, seek, rewind, restart } = useJourneyAudio();
  const [collapsed, setCollapsed] = useState(false);

  const progressPct =
    Number.isFinite(duration) && duration > 0
      ? Math.min(100, (current / duration) * 100)
      : 0;

  return (
    <>
      {collapsed ? (
        <div
          className={cn(
            "fixed z-[45] font-sans md:hidden",
            "left-3 bottom-[calc(env(safe-area-inset-bottom,0px)+4.35rem)]"
          )}
        >
          <div className="flex items-center gap-0.5 rounded-full border border-amber-500/35 bg-[#1a1410]/94 backdrop-blur-md shadow-lg shadow-black/40 pl-0.5 pr-2.5 py-0.5">
            <button
              type="button"
              disabled={!started}
              onPointerDown={(e) => {
                if (!started) return;
                e.preventDefault();
                e.stopPropagation();
                toggle();
              }}
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent",
                !started && "opacity-45"
              )}
              aria-label={playing ? "Pause voice note" : "Play voice note"}
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="flex min-w-0 flex-col items-start gap-0.5 py-1 pl-1.5 pr-1 text-left"
              aria-label="Expand voice note controls"
            >
              <span className="font-mono text-[9px] uppercase tracking-widest text-amber-400/90 leading-none">
                Voice
              </span>
              <span className="font-mono text-[11px] tabular-nums text-foreground/90 leading-none">
                {formatTime(current)}
                {Number.isFinite(duration) && duration > 0 ? (
                  <span className="text-foreground/45"> / {formatTime(duration)}</span>
                ) : null}
              </span>
              <span className="h-0.5 w-full min-w-[4.5rem] rounded-full bg-white/10 overflow-hidden">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-amber-700 to-amber-300 transition-[width] duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </span>
            </button>
          </div>
        </div>
      ) : null}

      <div
        className={cn(
          "fixed z-[45] font-sans",
          collapsed && "max-md:hidden",
          "left-3 right-3 max-w-sm mx-auto",
          "bottom-[calc(env(safe-area-inset-bottom,0px)+4.75rem)]",
          "md:left-auto md:right-5 md:mx-0 md:bottom-5 md:max-w-[17rem]",
          "xl:bottom-6 xl:right-[14.5rem]"
        )}
      >
        <AnimeWindow
          title="Voice note"
          className="shadow-lg border border-amber-500/20"
          bodyClassName="!p-3"
        >
          {collapsed ? (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="hidden md:flex w-full items-center justify-between gap-2 text-left text-xs text-foreground/90"
            >
              <span className="font-mono tabular-nums">
                {formatTime(current)} / {formatTime(duration)}
              </span>
              <span className="text-accent text-[10px] uppercase tracking-wider">Expand</span>
            </button>
          ) : (
            <div className="space-y-2.5">
              {!started ? (
                <p className="text-[10px] text-center text-foreground/60">
                  Use the start dialog to play audio.
                </p>
              ) : null}

              <AudioControls
                playing={playing}
                disabled={!started}
                onToggle={toggle}
                onRewind={() => rewind(10)}
                onRestart={restart}
                onCollapse={() => setCollapsed(true)}
              />

              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] tabular-nums text-foreground/70 w-9 shrink-0">
                  {formatTime(current)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={Number.isFinite(duration) && duration > 0 ? duration : 100}
                  step={0.1}
                  value={Math.min(current, duration || 0)}
                  onChange={(e) => seek(Number(e.target.value))}
                  className="journey-audio-range flex-1 min-w-0"
                  aria-label="Seek"
                />
                <span className="font-mono text-[10px] tabular-nums text-foreground/70 w-9 shrink-0 text-right">
                  {formatTime(duration)}
                </span>
              </div>
            </div>
          )}
        </AnimeWindow>
      </div>
    </>
  );
}

function AudioControls({
  playing,
  disabled,
  onToggle,
  onRewind,
  onRestart,
  onCollapse,
}: {
  playing: boolean;
  disabled?: boolean;
  onToggle: () => void;
  onRewind: () => void;
  onRestart: () => void;
  onCollapse: () => void;
}) {
  const btn =
    "flex h-9 w-9 items-center justify-center rounded-lg border-2 border-border/60 bg-black/25 text-foreground hover:border-accent/50 hover:text-accent transition-colors";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        disabled={disabled}
        onClick={onRewind}
        className={cn(btn, disabled && "opacity-40 pointer-events-none")}
        aria-label="Back 10 seconds"
        title="-10s"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
      <button
        type="button"
        disabled={disabled}
        onPointerDown={(e) => {
          if (disabled) return;
          e.preventDefault();
          onToggle();
        }}
        className={cn(btn, "h-10 w-10 border-accent/45 bg-accent/10", disabled && "opacity-40")}
        aria-label={playing ? "Pause" : "Play"}
      >
        {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={onRestart}
        className={cn(btn, "text-[9px] font-mono uppercase", disabled && "opacity-40 pointer-events-none")}
      >
        Start
      </button>
      <button
        type="button"
        onClick={onCollapse}
        className="ml-auto text-[9px] font-mono uppercase tracking-wider text-foreground/50 hover:text-accent"
      >
        Hide
      </button>
    </div>
  );
}