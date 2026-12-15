"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ComponentProps, ReactNode } from "react";

type GameButtonProps = {
  href: string;
  variant?: "primary" | "secondary";
  external?: boolean;
} & Omit<ComponentProps<typeof motion.a>, "href">;

export function GameButton({
  href,
  variant = "primary",
  external,
  className,
  children,
  ...props
}: GameButtonProps) {
  const base =
    "relative overflow-hidden inline-flex items-center justify-center px-6 py-3 font-sans font-semibold text-sm tracking-wide transition-all pixel-corners before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:-translate-x-full hover:before:animate-button-shine";
  const variants = {
    primary:
      "bg-primary/15 text-primary border-2 border-primary/55 hover:bg-primary/25 hover:border-accent/45 hover:shadow-[0_0_28px_rgba(196,30,58,0.25)]",
    secondary:
      "bg-muted/50 text-foreground/90 border-2 border-border hover:border-accent/55 hover:bg-muted hover:shadow-[0_0_20px_rgba(212,168,67,0.12)]",
  };

  const isExternal =
    external ||
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.endsWith(".pdf");

  return (
    <motion.a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={cn(base, variants[variant], className)}
      {...props}
    >
      <span className="relative z-10">{children as ReactNode}</span>
    </motion.a>
  );
}