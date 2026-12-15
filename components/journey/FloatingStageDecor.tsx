"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { BOOK_VIEWPORT_MQ } from "@/lib/book-scroll";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Binary,
  BookOpen,
  Boxes,
  Code2,
  Compass,
  Cpu,
  Crown,
  Database,
  Flame,
  Gamepad2,
  Gem,
  GitBranch,
  Globe,
  Heart,
  Layers,
  Mail,
  Map,
  MousePointer2,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Swords,
  Target,
  Terminal,
  Trophy,
  Wrench,
  Zap,
} from "lucide-react";

export type StageDecorVariant =
  | "default"
  | "prologue"
  | "quests"
  | "arsenal"
  | "vault"
  | "credits";

type FloatingIcon = {
  Icon: LucideIcon;
  x: string;
  y: string;
  size: number;
  delay: number;
  rotate?: number;
};

const SETS: Record<StageDecorVariant, FloatingIcon[]> = {
  default: [
    { Icon: Gamepad2, x: "5%", y: "10%", size: 38, delay: 0, rotate: -10 },
    { Icon: Sparkles, x: "92%", y: "12%", size: 34, delay: 0.3 },
    { Icon: Star, x: "88%", y: "38%", size: 30, delay: 0.55 },
    { Icon: Rocket, x: "8%", y: "42%", size: 36, delay: 0.15, rotate: 6 },
    { Icon: Crown, x: "78%", y: "72%", size: 34, delay: 0.7 },
    { Icon: Flame, x: "6%", y: "78%", size: 32, delay: 0.45 },
    { Icon: Target, x: "48%", y: "6%", size: 28, delay: 0.85 },
    { Icon: Zap, x: "94%", y: "58%", size: 30, delay: 0.25 },
  ],
  prologue: [
    { Icon: BookOpen, x: "6%", y: "14%", size: 36, delay: 0.1 },
    { Icon: Globe, x: "90%", y: "10%", size: 38, delay: 0.4 },
    { Icon: Heart, x: "84%", y: "36%", size: 32, delay: 0.2 },
    { Icon: Sparkles, x: "10%", y: "40%", size: 30, delay: 0.65 },
    { Icon: Star, x: "76%", y: "76%", size: 34, delay: 0.5 },
    { Icon: Crown, x: "8%", y: "80%", size: 30, delay: 0.35 },
    { Icon: Flame, x: "52%", y: "8%", size: 28, delay: 0.8 },
    { Icon: Trophy, x: "93%", y: "62%", size: 32, delay: 0.15 },
  ],
  quests: [
    { Icon: Map, x: "5%", y: "12%", size: 40, delay: 0, rotate: -5 },
    { Icon: Compass, x: "91%", y: "14%", size: 38, delay: 0.35 },
    { Icon: Swords, x: "86%", y: "40%", size: 34, delay: 0.55 },
    { Icon: Shield, x: "7%", y: "38%", size: 36, delay: 0.2 },
    { Icon: Target, x: "74%", y: "78%", size: 32, delay: 0.45 },
    { Icon: Rocket, x: "9%", y: "82%", size: 34, delay: 0.7 },
    { Icon: Flame, x: "50%", y: "5%", size: 28, delay: 0.85 },
    { Icon: Star, x: "94%", y: "58%", size: 30, delay: 0.25 },
  ],
  arsenal: [
    { Icon: Code2, x: "5%", y: "11%", size: 36, delay: 0.1 },
    { Icon: Terminal, x: "90%", y: "9%", size: 38, delay: 0.4 },
    { Icon: Cpu, x: "85%", y: "35%", size: 40, delay: 0.25 },
    { Icon: Wrench, x: "8%", y: "36%", size: 32, delay: 0.55 },
    { Icon: Binary, x: "48%", y: "6%", size: 30, delay: 0.75 },
    { Icon: Database, x: "78%", y: "74%", size: 34, delay: 0.35 },
    { Icon: GitBranch, x: "6%", y: "78%", size: 32, delay: 0.6 },
    { Icon: Boxes, x: "92%", y: "60%", size: 30, delay: 0.15 },
    { Icon: MousePointer2, x: "62%", y: "84%", size: 28, delay: 0.85 },
  ],
  vault: [
    { Icon: Gem, x: "6%", y: "10%", size: 38, delay: 0 },
    { Icon: Trophy, x: "90%", y: "12%", size: 36, delay: 0.35 },
    { Icon: Layers, x: "84%", y: "38%", size: 32, delay: 0.6 },
    { Icon: Zap, x: "7%", y: "42%", size: 34, delay: 0.2 },
    { Icon: GitBranch, x: "46%", y: "5%", size: 30, delay: 0.5 },
    { Icon: Crown, x: "76%", y: "76%", size: 36, delay: 0.45 },
    { Icon: Star, x: "8%", y: "80%", size: 32, delay: 0.7 },
    { Icon: Rocket, x: "93%", y: "58%", size: 34, delay: 0.15 },
    { Icon: Sparkles, x: "55%", y: "88%", size: 28, delay: 0.8 },
  ],
  credits: [
    { Icon: Mail, x: "7%", y: "16%", size: 38, delay: 0.15 },
    { Icon: Star, x: "89%", y: "12%", size: 34, delay: 0.45 },
    { Icon: Heart, x: "82%", y: "38%", size: 36, delay: 0.3 },
    { Icon: Sparkles, x: "10%", y: "42%", size: 30, delay: 0.6 },
    { Icon: Crown, x: "74%", y: "78%", size: 32, delay: 0.5 },
    { Icon: Globe, x: "8%", y: "82%", size: 34, delay: 0.25 },
    { Icon: Trophy, x: "50%", y: "7%", size: 28, delay: 0.75 },
    { Icon: Gem, x: "94%", y: "62%", size: 30, delay: 0.35 },
  ],
};

const ICON_CLASS: Record<StageDecorVariant, string> = {
  default: "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]",
  prologue: "text-amber-100 drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]",
  quests: "text-sky-50 drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]",
  arsenal: "text-emerald-50 drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]",
  vault: "text-amber-950 drop-shadow-[0_1px_4px_rgba(255,255,255,0.5)] dark:text-amber-100 dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]",
  credits: "text-indigo-50 drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]",
};

type FloatingStageDecorProps = {
  variant: StageDecorVariant;
  className?: string;
};

export function FloatingStageDecor({ variant, className }: FloatingStageDecorProps) {
  const reduceMotion = useReducedMotion();
  const compact = useMediaQuery(BOOK_VIEWPORT_MQ);
  const icons = SETS[variant];
  const floatY = compact ? 5 : 14;
  const floatScale = compact ? 1.03 : 1.06;

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden z-0", className)}
      aria-hidden
    >
      {icons.map(({ Icon, x, y, size, delay, rotate = 0 }, i) => (
        <motion.div
          key={`${variant}-${i}`}
          className="absolute float-icon-bubble"
          style={{ left: x, top: y }}
          initial={{ opacity: 0.85, y: 0, rotate, scale: 1 }}
          animate={
            reduceMotion
              ? { opacity: 0.9, y: 0, rotate, scale: 1 }
              : {
                  opacity: [0.78, 1, 0.78],
                  y: [0, -floatY, 0],
                  rotate: [rotate, rotate + (compact ? 4 : 8), rotate],
                  scale: [1, floatScale, 1],
                }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 4.2 + i * 0.35,
                  delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <Icon
            size={compact ? Math.max(11, Math.round(size * 0.32)) : size}
            strokeWidth={compact ? 1.85 : 2.25}
            className={cn(ICON_CLASS[variant])}
          />
        </motion.div>
      ))}
    </div>
  );
}