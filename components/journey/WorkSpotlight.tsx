"use client";

import { ChapterHeader } from "@/components/journey/ChapterHeader";
import { GameButton } from "@/components/journey/GameButton";
import { GameCard } from "@/components/journey/GameCard";
import { SceneSpotlightCard } from "@/components/journey/SceneSpotlightCard";
import { SectionStage } from "@/components/journey/SectionStage";
import { SCENE_PLANNING_GIF_SRC } from "@/lib/character-assets";
import type { JourneyProject } from "@/lib/projects-data";
import Image from "next/image";
import { motion } from "framer-motion";

const accent: Record<JourneyProject["rarity"], "gold" | "jade" | "default"> = {
  legendary: "gold",
  epic: "jade",
  rare: "default",
};

export function WorkSpotlight({
  project,
  vaultAccent = 0,
}: {
  project: JourneyProject;
  vaultAccent?: 0 | 1 | 2;
}) {
  return (
    <SectionStage id={project.slug} variant="vault" vaultAccent={vaultAccent} bleed>
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
        >
          <ChapterHeader
            chapter={project.chapter}
            title={project.title}
            subtitle={project.category}
          />
          <p className="card-body-copy max-w-2xl -mt-4">{project.story}</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-wide text-accent">
            {project.outcome}
          </p>
          <div className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono px-2.5 py-1 rounded-sm border border-border bg-black/20"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <GameButton href={project.link} external>
              Open case ↗
            </GameButton>
            <GameButton href="#credits" variant="secondary">
              Keep walking →
            </GameButton>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-5 flex w-full flex-col items-center gap-5"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
        >
          <GameCard accent={accent[project.rarity]} className="w-full" innerClassName="!p-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px]">
              <Image
                src={project.cover}
                alt=""
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              {project.badge && (
                <span className="absolute top-3 left-3 font-mono text-[10px] uppercase px-2 py-1 rounded-sm bg-primary/90 text-primary-foreground">
                  {project.badge}
                </span>
              )}
            </div>
          </GameCard>

          {project.characterSrc && (
            <div className="relative h-[min(28vh,11rem)] w-full max-w-[14rem] mx-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.characterSrc}
                alt=""
                className="h-full w-full object-contain object-bottom drop-shadow-lg"
              />
            </div>
          )}
        </motion.div>
      </div>
    </SectionStage>
  );
}

export function ProjectsIntro() {
  return (
    <SectionStage id="projects-intro" variant="vault" bleed>
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
        >
          <ChapterHeader
            chapter="04"
            title="Work on the path"
            subtitle="Shipped projects along the journey."
          />
        </motion.div>
        <motion.div
          className="lg:col-span-5 w-full"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
        >
          <SceneSpotlightCard
            src={SCENE_PLANNING_GIF_SRC}
            label="Next build"
            badge="Vault"
            accent="jade"
          />
        </motion.div>
      </div>
    </SectionStage>
  );
}