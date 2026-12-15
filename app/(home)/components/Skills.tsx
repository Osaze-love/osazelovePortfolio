"use client";

import { AnimeWindow } from "@/components/journey/AnimeWindow";
import { GameCard } from "@/components/journey/GameCard";
import { SceneCharacter } from "@/components/journey/SceneCharacter";
import {
  SCENE_BRAINSTORM_GIF_SRC,
  SCENE_DESK_GIF_SRC,
  SCENE_PLANNING_GIF_SRC,
  SCENE_STUDY_GIF_SRC,
  CHARACTER_TYPING_GIF_SRC,
} from "@/lib/character-assets";
import { ChapterHeader } from "@/components/journey/ChapterHeader";
import { SectionStage } from "@/components/journey/SectionStage";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const loadoutScene: Record<string, { src: string; label: string }> = {
  "Core Languages": { src: SCENE_STUDY_GIF_SRC, label: "Deep practice" },
  ".NET Stack": { src: SCENE_DESK_GIF_SRC, label: "Backend build" },
  Frameworks: { src: SCENE_PLANNING_GIF_SRC, label: "Shipping UI" },
  "State & Data": { src: SCENE_BRAINSTORM_GIF_SRC, label: "Architecture" },
  "Auth & Services": { src: CHARACTER_TYPING_GIF_SRC, label: "Integrations" },
  "DevOps & Tools": { src: SCENE_DESK_GIF_SRC, label: "Deploy & ship" },
};

const skillTree = [
  {
    category: "Core Languages",
    icon: "💎",
    skills: [
      { name: "JavaScript (ES6+)", level: 92, tip: "Daily driver for UI and APIs" },
      { name: "TypeScript", level: 88, tip: "Strict types in production apps" },
      { name: "C#", level: 82, tip: "Services, APIs, and game-like logic" },
    ],
  },
  {
    category: ".NET Stack",
    icon: "🎯",
    skills: [
      { name: ".NET", level: 80, tip: "Modern .NET runtime & tooling" },
      { name: "ASP.NET Core", level: 76, tip: "REST APIs and backend services" },
    ],
  },
  {
    category: "Frameworks",
    icon: "⚡",
    skills: [
      { name: "Next.js", level: 90, tip: "App router, SSR, production sites" },
      { name: "React.js", level: 91, tip: "Components, hooks, design systems" },
      { name: "Tailwind CSS", level: 93, tip: "Rapid UI with consistent tokens" },
      { name: "SASS", level: 78, tip: "Legacy and modular stylesheets" },
      { name: "Shadcn UI", level: 85, tip: "Accessible component primitives" },
      { name: "Socket.io", level: 72, tip: "Real-time features" },
    ],
  },
  {
    category: "State & Data",
    icon: "🧠",
    skills: [
      { name: "Redux Toolkit", level: 80, tip: "Predictable global state" },
      { name: "React Query", level: 70, tip: "Server state & caching" },
    ],
  },
  {
    category: "Auth & Services",
    icon: "🔐",
    skills: [
      { name: "Firebase / Firestore", level: 82, tip: "Auth, realtime DB, hosting" },
      { name: "NextAuth", level: 78, tip: "Session-based auth flows" },
      { name: "Clerk", level: 75, tip: "User management integrations" },
    ],
  },
  {
    category: "DevOps & Tools",
    icon: "🛠️",
    skills: [
      { name: "Git / GitHub", level: 90, tip: "PR reviews & team workflows" },
      { name: "Vercel", level: 88, tip: "Deploy previews & production" },
      { name: "REST APIs", level: 86, tip: "Integration across stacks" },
      { name: "Paystack", level: 84, tip: "Payments in African markets" },
      { name: "Agile Workflow", level: 85, tip: "Sprints, standups, shipping" },
    ],
  },
];

const MAX_SKILL_ROWS = Math.max(...skillTree.map((g) => g.skills.length));
/** Fixed block height so loadout switches don't resize the panel */
const SKILL_ROW_SLOT_CLASS = "min-h-[4.5rem]";

const Skills = () => {
  const [tab, setTab] = useState(0);
  const [loadoutPaused, setLoadoutPaused] = useState(false);
  const active = skillTree[tab];
  const scene =
    loadoutScene[active.category] ?? {
      src: CHARACTER_TYPING_GIF_SRC,
      label: "Grinding XP",
    };

  useEffect(() => {
    if (loadoutPaused || skillTree.length <= 1) return;
    const id = window.setInterval(() => {
      setTab((t) => (t + 1) % skillTree.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [loadoutPaused]);

  return (
    <SectionStage id="skills" variant="arsenal" bleed>
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-start mb-6">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <ChapterHeader
            chapter="03"
            title="Arsenal"
            subtitle="Choose a loadout — each tab swaps the skill rails and the scene."
          />
        </motion.div>
        <motion.div
          className="lg:col-span-5 flex justify-center w-full"
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <GameCard accent="jade" className="w-full max-w-sm" innerClassName="!p-4">
            <SceneCharacter
              key={scene.src}
              src={scene.src}
              className="h-[min(26vh,12rem)] w-full"
              label={scene.label}
            />
          </GameCard>
        </motion.div>
      </div>

      <div
        onMouseEnter={() => setLoadoutPaused(true)}
        onMouseLeave={() => setLoadoutPaused(false)}
      >
      <div className="flex gap-2 overflow-x-auto pb-3 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {skillTree.map((group, i) => (
          <button
            key={group.category}
            type="button"
            onClick={() => setTab(i)}
            className={cn(
              "snap-start shrink-0 px-4 py-2.5 rounded-full font-mono text-xs uppercase border transition-all",
              tab === i
                ? "bg-primary/20 border-2 border-primary text-foreground scale-105"
                : "border border-border text-foreground/60 hover:border-primary/40"
            )}
          >
            {group.icon} {group.category}
          </button>
        ))}
      </div>

      <motion.div
        key={active.category}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="mt-6 flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-stretch"
      >
        <GameCard accent="gold" className="lg:col-span-4 min-h-[28rem] h-full">
          <div className="relative z-[1] flex flex-col justify-center items-start !p-6 md:!p-8 min-h-[28rem]">
            <span className="text-5xl">{active.icon}</span>
            <h3 className="mt-4 text-2xl font-sans font-bold">{active.category}</h3>
            <p className="mt-2 text-sm text-foreground/75">
              {active.skills.length} skills equipped
            </p>
            <p className="mt-6 font-mono text-[10px] text-muted-foreground uppercase">
              Loadout {tab + 1} / {skillTree.length}
            </p>
            <SceneCharacter
              key={`loadout-${active.category}`}
              src={scene.src}
              className="mt-6 h-[min(20vh,9rem)] w-full"
              label={scene.label}
            />
          </div>
        </GameCard>

        <AnimeWindow
          title="Skill Levels"
          className="lg:col-span-8 min-h-[28rem] h-full flex flex-col"
          bodyClassName="space-y-5 p-6 md:p-8 flex-1 flex flex-col"
        >
          {active.skills.map((skill, si) => (
            <div key={skill.name} className={cn("group", SKILL_ROW_SLOT_CLASS)}>
              <div className="flex justify-between text-sm font-mono mb-2">
                <span className="text-foreground/80">{skill.name}</span>
                <span className="text-primary">{skill.level}</span>
              </div>
              <div className="h-3 rounded-full bg-muted overflow-hidden relative">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-red-700 via-primary to-amber-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.7, delay: si * 0.05 }}
                />
              </div>
              <p className="mt-1.5 text-xs text-foreground/65">{skill.tip}</p>
            </div>
          ))}
          {Array.from({ length: MAX_SKILL_ROWS - active.skills.length }).map((_, i) => (
            <div key={`skill-slot-${i}`} className={SKILL_ROW_SLOT_CLASS} aria-hidden />
          ))}
        </AnimeWindow>
      </motion.div>
      </div>
    </SectionStage>
  );
};

export default Skills;