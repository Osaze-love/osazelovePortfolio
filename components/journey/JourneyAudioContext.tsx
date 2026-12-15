"use client";

import { cn } from "@/lib/utils";
import { Howl, Howler } from "howler";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const AUDIO_SRC = "/whatsappaudio.m4a";

type JourneyAudioContextValue = {
  started: boolean;
  playing: boolean;
  current: number;
  duration: number;
  startFromGesture: () => boolean;
  toggle: () => void;
  seek: (seconds: number) => void;
  rewind: (seconds?: number) => void;
  restart: () => void;
};

const JourneyAudioContext = createContext<JourneyAudioContextValue | null>(null);

export function useJourneyAudio() {
  const ctx = useContext(JourneyAudioContext);
  if (!ctx) {
    throw new Error("useJourneyAudio must be used within JourneyAudioProvider");
  }
  return ctx;
}

export function JourneyAudioProvider({ children }: { children: ReactNode }) {
  const howlRef = useRef<Howl | null>(null);
  const tickRef = useRef<number | null>(null);
  const [started, setStarted] = useState(false);
  const [showGate, setShowGate] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  const startFromGesture = useCallback((): boolean => {
    const sound = howlRef.current;
    if (!sound) return false;

    try {
      Howler.ctx?.resume?.();
    } catch {
      /* ignore */
    }

    const id = sound.play();
    if (id === undefined) return false;

    setStarted(true);
    setShowGate(false);
    return true;
  }, []);

  useEffect(() => {
    Howler.autoUnlock = true;
    Howler.html5PoolSize = 10;

    const sound = new Howl({
      src: [AUDIO_SRC],
      format: ["m4a", "mp4", "aac"],
      html5: true,
      preload: true,
      volume: 1,
      onload: () => {
        const d = sound.duration();
        if (Number.isFinite(d)) setDuration(d);
      },
      onplay: () => setPlaying(true),
      onpause: () => setPlaying(false),
      onstop: () => setPlaying(false),
      onend: () => setPlaying(false),
    });

    howlRef.current = sound;

    const tick = () => {
      if (sound.playing()) {
        const pos = sound.seek() as number;
        if (Number.isFinite(pos)) setCurrent(pos);
      }
      tickRef.current = requestAnimationFrame(tick);
    };
    tickRef.current = requestAnimationFrame(tick);

    return () => {
      if (tickRef.current) cancelAnimationFrame(tickRef.current);
      sound.unload();
      howlRef.current = null;
    };
  }, []);

  const toggle = useCallback(() => {
    const sound = howlRef.current;
    if (!sound || !started) return;
    if (sound.playing()) {
      sound.pause();
      return;
    }
    sound.play();
  }, [started]);

  const seek = useCallback((seconds: number) => {
    const sound = howlRef.current;
    if (!sound || !started) return;
    sound.seek(seconds);
    setCurrent(seconds);
  }, [started]);

  const rewind = useCallback((seconds = 10) => {
    const sound = howlRef.current;
    if (!sound || !started) return;
    const pos = (sound.seek() as number) || 0;
    const next = Math.max(0, pos - seconds);
    sound.seek(next);
    setCurrent(next);
  }, [started]);

  const restart = useCallback(() => {
    if (!started) return;
    seek(0);
    const sound = howlRef.current;
    if (!sound) return;
    if (!sound.playing()) sound.play();
  }, [seek, started]);

  const onBegin = (e: React.PointerEvent) => {
    e.preventDefault();
    startFromGesture();
  };

  return (
    <JourneyAudioContext.Provider
      value={{
        started,
        playing,
        current,
        duration,
        startFromGesture,
        toggle,
        seek,
        rewind,
        restart,
      }}
    >
      <div className={cn(showGate && !started && "pointer-events-none")}>{children}</div>
      {showGate && !started ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md px-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="journey-start-title"
        >
          <div className="anime-window game-panel max-w-md w-full text-center shadow-2xl border border-accent/30 pointer-events-auto">
            <div className="anime-window-title text-xs tracking-[0.2em]">Title</div>
            <div className="anime-window-body p-6 md:p-8 space-y-5">
              <p
                id="journey-start-title"
                className="font-display text-2xl md:text-3xl font-bold text-foreground"
              >
                Press start
              </p>
              <p className="card-body-copy text-sm text-foreground/85">
                Tap below to play the voice note and enter the portfolio.
              </p>
              <button
                type="button"
                onPointerDown={onBegin}
                className={cn(
                  "w-full pixel-corners border-2 border-primary/55 bg-primary/20",
                  "py-4 font-sans font-semibold text-base tracking-wide text-primary",
                  "hover:bg-primary/30 hover:border-accent/45 transition-colors"
                )}
              >
                Begin + audio
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </JourneyAudioContext.Provider>
  );
}