"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function PlayerAvatar({ className }: { className?: string }) {
  return (
    <motion.div
      className={`relative anime-portrait w-full ${className ?? ""}`}
    >
      <div className="absolute -top-4 -right-2 z-20 font-sans text-sm md:text-base font-bold tracking-wide px-3 py-1.5 rounded-sm bg-primary text-primary-foreground border border-accent/40 shadow-md">
        LV. 24
      </div>

      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap font-sans text-xs md:text-sm font-medium px-4 py-1.5 rounded-sm bg-card text-foreground border-2 border-primary/30 shadow-lg">
        Full stack engineer
      </div>

      <div className="anime-portrait-frame overflow-hidden w-full max-w-md mx-auto aspect-[3/4] max-h-[min(52vh,24rem)] sm:max-h-[26rem] lg:max-h-[28rem]">
        <Image
          src="/myselfnew.png"
          alt="Portrait of Love osaze"
          width={941}
          height={1672}
          priority
          unoptimized
          className="w-full h-full object-cover object-center"
        />
      </div>
    </motion.div>
  );
}