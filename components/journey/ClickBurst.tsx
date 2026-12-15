"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

type Burst = { id: number; x: number; y: number };

export function ClickBurst() {
  const [bursts, setBursts] = useState<Burst[]>([]);

  const onClick = useCallback((e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a, button, input, textarea")) return;
    const id = Date.now();
    setBursts((b) => [...b.slice(-6), { id, x: e.clientX, y: e.clientY }]);
    setTimeout(() => {
      setBursts((b) => b.filter((x) => x.id !== id));
    }, 700);
  }, []);

  useEffect(() => {
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [onClick]);

  return (
    <AnimatePresence>
      {bursts.map((b) => (
        <motion.span
          key={b.id}
          className="pointer-events-none fixed z-[50] text-lg select-none text-primary"
          style={{ left: b.x - 8, top: b.y - 8 }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2.5, opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65 }}
        >
          ✦
        </motion.span>
      ))}
    </AnimatePresence>
  );
}