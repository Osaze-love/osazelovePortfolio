"use client";

import { type RefObject, useEffect, useState } from "react";

export function useActiveChapter(sectionIds: string[]) {
  const [active, setActive] = useState(sectionIds[0] ?? "home");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return active;
}

export function useActiveChapterInRoot(
  sectionIds: string[],
  rootRef: RefObject<HTMLElement | null>,
  options?: { bookPages?: boolean }
) {
  const [active, setActive] = useState(sectionIds[0] ?? "home");
  const bookPages = options?.bookPages ?? false;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      {
        root,
        rootMargin: bookPages ? "-5% 0px -38% 0px" : "0px -25% 0px -25%",
        threshold: bookPages ? [0.15, 0.35, 0.55, 0.75] : [0.35, 0.5, 0.65, 0.85],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds, rootRef, bookPages]);

  return active;
}