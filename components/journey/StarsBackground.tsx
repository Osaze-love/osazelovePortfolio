"use client";

import { useEffect, useMemo, useState } from "react";

export function StarsBackground() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const stars = useMemo(
    () =>
      Array.from({ length: mounted ? 55 : 0 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        duration: `${3 + Math.random() * 4}s`,
        opacity: 0.1 + Math.random() * 0.35,
        delay: `${Math.random() * 3}s`,
      })),
    [mounted]
  );

  return (
    <div className="stars-layer" aria-hidden>
      {stars.map((s) => (
        <span
          key={s.id}
          className="star star-dark"
          style={{
            left: s.left,
            top: s.top,
            animationDuration: s.duration,
            animationDelay: s.delay,
            ["--opacity" as string]: s.opacity,
            ["--duration" as string]: s.duration,
          }}
        />
      ))}
    </div>
  );
}