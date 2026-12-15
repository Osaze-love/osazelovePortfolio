"use client";

import {
  CHARACTER_FRONT_SRC,
  CHARACTER_WALK_GIF_SRC,
} from "@/lib/character-assets";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "framer-motion";
import { useJourneyScroll } from "./JourneyScrollContext";

export function WalkingCharacter() {
  const { progress, isWalking, walkDirection } = useJourneyScroll();
  const reduceMotion = useReducedMotion();

  const showWalkGif = isWalking && !reduceMotion;
  const leftPct = 6 + progress * 62;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[min(48vh,26rem)] max-md:hidden"
      aria-hidden
    >
      <div className="absolute inset-x-[8%] bottom-3 h-[2px] rounded-full bg-gradient-to-r from-transparent via-accent/35 to-transparent" />

      <div
        className="absolute bottom-2 h-[min(46vh,24rem)] w-[min(36vh,17rem)]"
        style={{ left: `${leftPct}%` }}
      >
        <div
          className={cn(
            "relative h-full w-full flex items-end justify-center",
            showWalkGif && walkDirection > 0 && "scale-x-[-1]"
          )}
        >
          <div
            className={cn(
              "walker-ground",
              showWalkGif ? "walker-ground--step" : "opacity-50"
            )}
          />
          {showWalkGif ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={CHARACTER_WALK_GIF_SRC}
              alt=""
              width={480}
              height={480}
              decoding="async"
              className="character-sprite relative z-[1] h-[calc(100%-0.35rem)] w-full object-contain object-bottom"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={CHARACTER_FRONT_SRC}
              alt=""
              width={640}
              height={960}
              decoding="async"
              className="character-sprite character-sprite--idle relative z-[1] h-[70%] max-h-[21rem] w-auto object-contain object-bottom"
            />
          )}
        </div>
      </div>
    </div>
  );
}