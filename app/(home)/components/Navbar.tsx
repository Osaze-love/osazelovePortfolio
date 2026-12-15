"use client";

import { chapters } from "@/lib/journey-data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import { SiGithub, SiGmail, SiLinkedin } from "react-icons/si";

const socials = [
  {
    link: "https://www.linkedin.com/in/love-osaze-omobude-bab8a71a4",
    label: "LinkedIn",
    icon: SiLinkedin,
  },
  {
    link: "https://github.com/Osaze-love",
    label: "Github",
    icon: SiGithub,
  },
  {
    link: "mailto:loveomobude23@gmail.com",
    label: "Gmail",
    icon: SiGmail,
  },
];

const Navbar = ({ className }: { className?: string }) => {
  const navChapters = chapters.filter((c) =>
    ["about", "experience", "skills", "projects-intro", "credits"].includes(c.id)
  );

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "anime-nav mb-6 md:mb-8 flex flex-col sm:flex-row justify-between items-center gap-4 font-sans text-xs uppercase tracking-wider",
        className
      )}
    >
      <Link
        href="#home"
        className="nav-brand text-xl md:text-2xl font-sans font-bold hover:text-primary transition-colors"
      >
        <span className="text-primary">▶</span> Love
        <span className="text-accent">osaze</span>
      </Link>

      <div className="hidden lg:flex items-center gap-5">
        {navChapters.map((ch) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className="nav-chapter-link transition-colors font-sans font-medium normal-case text-sm"
          >
            Ch.{ch.num}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-3">
        {socials.map((social) => {
          const Icon = social.icon;
          return (
            <Link
              href={social.link}
              key={social.label}
              aria-label={social.label}
              target="_blank"
              className="nav-social-icon p-2 rounded-lg border border-border hover:border-primary/40 transition-all"
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden />
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
};

export default Navbar;