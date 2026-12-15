"use client";

import { motion } from "framer-motion";

const items = [
  { emoji: "🏮", top: "12%", left: "8%", delay: 0, size: "text-2xl opacity-90" },
  { emoji: "🌸", top: "22%", right: "12%", delay: 1.2, size: "text-xl opacity-85" },
  { emoji: "🏮", top: "55%", left: "5%", delay: 0.6, size: "text-lg opacity-75" },
  { emoji: "🌸", top: "70%", right: "8%", delay: 2, size: "text-xl opacity-80" },
  { emoji: "⚔", top: "40%", right: "4%", delay: 1.5, size: "text-lg text-accent/70" },
];

export function FloatingLoot() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden hidden lg:block" aria-hidden>
      {items.map((item, i) => (
        <motion.span
          key={i}
          className={`absolute ${item.size} opacity-25 dark:opacity-35 select-none floater drop-shadow-[0_0_6px_currentColor]`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            ["--drift-duration" as string]: `${14 + i * 3}s`,
          }}
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay,
          }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </div>
  );
}