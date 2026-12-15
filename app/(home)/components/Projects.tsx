"use client";

import { ChapterHeader } from "@/components/journey/ChapterHeader";
import { GameCard } from "@/components/journey/GameCard";
import { MarqueeRow } from "@/components/journey/MarqueeRow";
import { SectionStage } from "@/components/journey/SectionStage";
import { DirectionAwareHover } from "@/components/ui/direction-aware-hover";
import { cn } from "@/lib/utils";

type Rarity = "legendary" | "epic" | "rare";

const mainProjects: {
  title: string;
  link: string;
  cover: string;
  tags: string[];
  description: string;
  badge: string | null;
  rarity: Rarity;
}[] = [
  {
    title: "Sippy Website",
    link: "https://www.sippy.life/",
    cover: "/newsippy.jpeg",
    tags: ["Next.js", "Paystack", "CRUD", "Collaborative"],
    description:
      "Modern UI on Next.js with an existing codebase. Team quest with three devs — CRUD and Paystack integration.",
    badge: null,
    rarity: "legendary",
  },
  {
    title: "Molavikhaus",
    link: "https://www.molavikhaus.com/",
    cover: "/molavikhaus.jpeg",
    tags: ["Next.js", "Vibe Coded", "Admin", "Paystack"],
    description:
      "Hotel platform: guest site + admin dashboard. Backend hooks and payment flow.",
    badge: "✨ Vibe Coded",
    rarity: "epic",
  },
  {
    title: "Miracle Portfolio",
    link: "https://miracle-bello.vercel.app/",
    cover: "/miraclebellz.png",
    tags: ["Next.js", "Animations"],
    description:
      "Social media manager portfolio with bold type, smooth scroll, conversion-focused layout.",
    badge: "✨ Vibe Coded",
    rarity: "epic",
  },
  {
    title: "Nuyew Tech Academy",
    link: "https://www.nuyew.academy/",
    cover: "/nuyew.jpeg",
    tags: ["WordPress", "Career Platform", "CMS"],
    description:
      "WordPress build for a UK tech career academy — pathways, funding, student support.",
    badge: null,
    rarity: "rare",
  },
  {
    title: "Kradle Africa",
    link: "https://kradleafrica.com/",
    cover: "/kradleImage.png",
    tags: ["Next.js", "Responsive UI", "Production"],
    description:
      "Company site with responsive layout, clear IA, and polished production UX.",
    badge: null,
    rarity: "rare",
  },
];

const rarityAccent: Record<Rarity, "gold" | "jade" | "default"> = {
  legendary: "gold",
  epic: "jade",
  rare: "default",
};

const rarityLabel: Record<Rarity, string> = {
  legendary: "★ Legendary",
  epic: "◆ Epic",
  rare: "● Rare",
};

function ProjectSlide({
  project,
  featured,
}: {
  project: (typeof mainProjects)[0];
  featured?: boolean;
}) {
  return (
    <GameCard
      accent={rarityAccent[project.rarity]}
      innerClassName="!p-0"
      className={cn(
        featured ? "w-[90vw] md:w-[min(72rem,calc(100vw-8rem))]" : "w-[82vw] md:w-[520px]"
      )}
    >
      <div className="overflow-hidden rounded-[10px]">
      <div className="grid md:grid-cols-2 gap-0">
        <div className="relative min-h-[200px] md:min-h-[280px] bg-gradient-to-br from-black/40 to-primary/15">
          <DirectionAwareHover
            imageUrl={project.cover}
            className="w-full h-full min-h-[200px] md:min-h-[280px]"
            imageClassName="object-cover"
          >
            <span className="font-sans font-bold text-xl text-white drop-shadow-md">{project.title}</span>
          </DirectionAwareHover>
        </div>
        <div className="p-6 md:p-8 flex flex-col justify-center bg-background border-t md:border-t-0 md:border-l border-border/50">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wide">
            <span className="text-amber-700 dark:text-amber-300 font-semibold">{rarityLabel[project.rarity]}</span>
            {project.badge && (
              <span className="text-primary">{project.badge}</span>
            )}
          </div>
          <h3 className="mt-3 text-2xl font-sans font-bold text-foreground">{project.title}</h3>
          <p className="mt-3 card-body-copy !text-sm md:!text-base text-foreground/85 flex-1">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-1 rounded-md bg-muted/90 text-foreground/80 border border-border"
              >
                {tag}
              </span>
            ))}
          </div>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center py-3 font-sans text-sm font-semibold tracking-wide rounded-sm border-2 border-primary/50 bg-primary/20 text-foreground hover:bg-primary/30 transition-all"
          >
            Enter dungeon →
          </a>
        </div>
      </div>
      </div>
    </GameCard>
  );
}

const Projects = () => {
  return (
    <SectionStage id="projects" variant="vault" bleed>
      <ChapterHeader
        chapter="04"
        title="Treasure Vault"
        subtitle="Projects scroll continuously — hover to pause."
      />

      <MarqueeRow className="-mx-5 md:-mx-8 py-2" durationSec={64}>
        {mainProjects.map((p) => (
          <ProjectSlide key={p.title} project={p} featured />
        ))}
      </MarqueeRow>

      <p className="mt-6 text-center font-mono text-xs text-muted-foreground">
        {mainProjects.length} treasures in the vault
      </p>
    </SectionStage>
  );
};

export default Projects;