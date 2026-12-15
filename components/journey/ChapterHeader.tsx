"use client";

import { motion } from "framer-motion";

type ChapterHeaderProps = {
  chapter: string;
  title: string;
  subtitle?: string;
};

export function ChapterHeader({ chapter, title, subtitle }: ChapterHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      className="text-center mb-10 md:mb-12"
    >
      <p className="font-sans text-xs md:text-sm opacity-80 tracking-[0.2em] uppercase font-medium">
        Chapter {chapter}
      </p>
      <h2 className="mt-2 text-2xl md:text-4xl font-display font-bold tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm md:text-base opacity-85 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-6 flex items-center justify-center">
        <span className="h-px w-24 md:w-32 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      </div>
    </motion.div>
  );
}