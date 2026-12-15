"use client";

import { AnimeWindow } from "@/components/journey/AnimeWindow";
import { GameButton } from "@/components/journey/GameButton";
import { SectionStage } from "@/components/journey/SectionStage";
import Link from "next/link";
import { motion } from "framer-motion";
import { SiGithub, SiGmail, SiLinkedin } from "react-icons/si";

const highScores = [
  { label: "Years EXP", score: "5+" },
  { label: "Projects", score: "10+" },
  { label: "Co-op", score: "A+" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <SectionStage id="credits" variant="credits" bleed className="pb-28">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <AnimeWindow title="End of demo" bodyClassName="p-8 md:p-12 text-center">
        <h2 className="text-2xl md:text-4xl font-sans font-bold text-neon">
          Thanks for playing
        </h2>
        <p className="mt-4 text-foreground/75 text-sm md:text-base max-w-md mx-auto">
          Full stack engineer · Open to remote work worldwide.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-3 max-w-sm mx-auto">
          {highScores.map((row) => (
            <div key={row.label} className="py-2 border-b border-amber-500/40">
              <p className="font-mono text-[10px] text-muted-foreground uppercase">{row.label}</p>
              <p className="text-lg font-sans font-bold text-amber-600 dark:text-amber-300">{row.score}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <GameButton href="mailto:loveomobude23@gmail.com" external>
            Send party invite
          </GameButton>
          <GameButton href="#home" variant="secondary">
            New game +
          </GameButton>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          {[
            { Icon: SiLinkedin, href: "https://www.linkedin.com/in/love-osaze-omobude-bab8a71a4" },
            { Icon: SiGithub, href: "https://github.com/Osaze-love" },
            { Icon: SiGmail, href: "mailto:loveomobude23@gmail.com" },
          ].map(({ Icon, href }, i) => (
            <Link
              key={i}
              href={href}
              target="_blank"
              className="p-2.5 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
            >
              <Icon className="w-5 h-5" />
            </Link>
          ))}
        </div>

        <p className="mt-8 font-mono text-[10px] text-muted-foreground">
          © {year} Love osaze · Built with Next.js
        </p>
        </AnimeWindow>
      </motion.div>
    </SectionStage>
  );
};

export default Footer;