"use client";

import { AnimeWindow } from "@/components/journey/AnimeWindow";
import { GameButton } from "@/components/journey/GameButton";
import { PlayerAvatar } from "@/components/journey/PlayerAvatar";
import { ParallaxHero } from "@/components/journey/ParallaxHero";
import { TiltCard } from "@/components/journey/TiltCard";
import { motion } from "framer-motion";

const playerStats = [
  { label: "HP", name: "Experience", value: "5+", fill: 88 },
  { label: "MP", name: "Stack depth", value: "Full", fill: 92 },
  { label: "STR", name: "Projects", value: "10+", fill: 85 },
  { label: "LUK", name: "Teams", value: "8+", fill: 78 },
];

const HeroSection = () => {
  return (
    <motion.div
      className="flex flex-col justify-center relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <ParallaxHero>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-14 items-stretch lg:items-center">
          <div className="w-full lg:flex-[1.05] min-w-0">
            <TiltCard>
              <AnimeWindow title="Character Profile" bodyClassName="p-6 md:p-8 lg:p-10">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="font-sans text-xs text-accent tracking-[0.25em] uppercase font-medium mb-3">
                    Press start
                  </p>

                  <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-[3rem] font-display font-bold leading-tight">
                    <span className="text-foreground/90">The journey of</span>
                    <br />
                    <span className="text-neon">Love osaze</span>
                  </h1>

                  <div className="mt-5 game-card-inner !p-4 max-w-xl">
                    <p className="card-body-copy">
                      Frontend-focused full stack engineer — Next.js, React, TypeScript,
                      C#, .NET. MVP → production, with clean UI and solid teamwork.
                    </p>
                  </div>

                  <div className="mt-7 space-y-3 max-w-md">
                    {playerStats.map((stat, i) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.06 }}
                      >
                        <div className="flex justify-between font-mono text-xs mb-1">
                          <span className="text-primary font-bold">{stat.label}</span>
                          <span className="text-foreground/75">
                            {stat.name} ·{" "}
                            <span className="text-accent font-semibold">{stat.value}</span>
                          </span>
                        </div>
                        <div className="rpg-stat-bar h-2.5">
                          <motion.div
                            className="rpg-stat-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${stat.fill}%` }}
                            transition={{ duration: 0.9, delay: 0.3 + i * 0.08 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <GameButton href="#about">Begin journey</GameButton>
                    <GameButton href="/Lovecv.pdf" variant="secondary" external>
                      Save file (CV)
                    </GameButton>
                  </div>
                </motion.div>
              </AnimeWindow>
            </TiltCard>
          </div>

          <motion.div
            className="w-full lg:flex-1 flex flex-col items-center lg:items-end shrink-0"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <div className="w-full max-w-[min(100%,26rem)] sm:max-w-xl md:max-w-2xl lg:max-w-[28rem] xl:max-w-3xl">
              <PlayerAvatar />
            </div>
            <p className="mt-4 text-center lg:text-right text-sm text-foreground/75 max-w-md font-medium">
              Scroll normally — the path moves with you.
            </p>
          </motion.div>
        </div>

        <p className="mt-8 text-sm text-muted-foreground text-center lg:text-left font-mono tracking-wide">
          → Scroll through About · Quests · Skills · Work · Contact
        </p>
      </ParallaxHero>
    </motion.div>
  );
};

export default HeroSection;