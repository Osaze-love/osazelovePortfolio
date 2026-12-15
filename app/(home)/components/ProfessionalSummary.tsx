"use client";

import { ChapterHeader } from "@/components/journey/ChapterHeader";
import { GameButton } from "@/components/journey/GameButton";
import { SceneSpotlightCard } from "@/components/journey/SceneSpotlightCard";
import { SectionStage } from "@/components/journey/SectionStage";
import { SCENE_STUDY_GIF_SRC } from "@/lib/character-assets";
import { motion } from "framer-motion";

const highlights = [
  "5+ years professional experience",
  "Next.js · React · TypeScript · .NET",
  "Startup & remote teams",
  "Accessibility & performance",
];

const ProfessionalSummary = () => {
  return (
    <SectionStage id="about" variant="prologue" bleed>
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
        >
          <ChapterHeader
            chapter="01"
            title="Origin Story"
            subtitle="Background, education, and what I care about when building software."
          />
          <p className="card-body-copy max-w-2xl -mt-4">
            I&apos;m a frontend-focused full stack developer with 5+ years of experience.
            I specialize in Next.js, React, TypeScript, C#, and .NET — shipping with small
            teams from prototype to production, with attention to accessibility and
            performance.
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-wide text-accent">
            B.Sc. Computer Science · University of Benin · Pearson IT Specialist
          </p>
          <div className="flex flex-wrap gap-2 mt-6">
            {highlights.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono px-2.5 py-1 rounded-sm border border-border bg-black/20"
              >
                {tag}
              </span>
            ))}
          </div>
          <motion.div
            className="mt-8 space-y-4 max-w-2xl border-l-2 border-accent/40 pl-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="card-body-copy text-sm text-foreground/80">
              <span className="font-mono text-[10px] uppercase text-accent block mb-1">
                Focus
              </span>
              Dashboards, marketing sites, WordPress, Paystack flows, and .NET-backed APIs
              when the product needs them.
            </p>
            <p className="card-body-copy text-sm text-foreground/80">
              <span className="font-mono text-[10px] uppercase text-accent block mb-1">
                Availability
              </span>
              Open to remote roles and contracts worldwide.
            </p>
          </motion.div>
          <div className="mt-8 flex flex-wrap gap-3">
            <GameButton href="#experience" variant="secondary">
              Quest log →
            </GameButton>
            <GameButton href="https://www.linkedin.com/in/osazelove" external>
              LinkedIn ↗
            </GameButton>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-5 w-full"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
        >
          <SceneSpotlightCard
            src={SCENE_STUDY_GIF_SRC}
            label="Leveling up"
            badge="Chapter 01"
            accent="gold"
          />
        </motion.div>
      </div>
    </SectionStage>
  );
};

export default ProfessionalSummary;