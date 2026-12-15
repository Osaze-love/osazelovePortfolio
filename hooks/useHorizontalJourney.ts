"use client";

import { chapters } from "@/lib/journey-data";
import { useActiveChapterInRoot } from "@/hooks/useActiveChapter";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  BOOK_VIEWPORT_MQ,
  isBookViewport,
  scrollBookSection,
} from "@/lib/book-scroll";
import Lenis from "lenis";
import { useCallback, useEffect, useRef, useState } from "react";

const INPUT_ACTIVE_MS = 140;

export function useHorizontalJourney() {
  const isBookMode = useMediaQuery(BOOK_VIEWPORT_MQ);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const lastScrollTop = useRef(0);
  const scrollRaf = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [isWalking, setIsWalking] = useState(false);
  const [walkDirection, setWalkDirection] = useState<1 | -1>(1);
  const lastInputAt = useRef(0);
  const rafSync = useRef<number | null>(null);

  const sectionIds = chapters.map((c) => c.id);
  const activeId = useActiveChapterInRoot(sectionIds, wrapperRef, {
    bookPages: isBookMode,
  });

  const getScrollEdges = useCallback((instance: Lenis) => {
    const rawLimit = instance.limit as number | { x?: number } | undefined;
    const limit =
      typeof rawLimit === "number" ? rawLimit : (rawLimit?.x ?? 0);
    const scroll = instance.scroll;
    return {
      atStart: scroll <= 1,
      atEnd: limit > 0 && scroll >= limit - 1,
    };
  }, []);

  const isBlockedAtEdge = useCallback(
    (instance: Lenis, delta: number) => {
      const { atStart, atEnd } = getScrollEdges(instance);
      if (atStart && delta < 0) return true;
      if (atEnd && delta > 0) return true;
      return false;
    },
    [getScrollEdges]
  );

  const syncWalkState = useCallback(
    (instance: Lenis) => {
      const { atStart, atEnd } = getScrollEdges(instance);
      const inputFresh = Date.now() - lastInputAt.current < INPUT_ACTIVE_MS;

      if (!inputFresh) {
        setIsWalking(false);
        return;
      }

      const v = instance.velocity;
      if (atEnd && v >= 0) {
        setIsWalking(false);
        return;
      }
      if (atStart && v <= 0) {
        setIsWalking(false);
        return;
      }

      const moving = Math.abs(v) > 0.02;
      setIsWalking(moving);
      if (moving) setWalkDirection(v > 0 ? 1 : -1);
    },
    [getScrollEdges]
  );

  const syncBookProgress = useCallback((wrapper: HTMLDivElement) => {
    const max = wrapper.scrollHeight - wrapper.clientHeight;
    const next = max > 0 ? wrapper.scrollTop / max : 0;
    setProgress(next);

    if (scrollRaf.current) cancelAnimationFrame(scrollRaf.current);
    const prevTop = lastScrollTop.current;
    lastScrollTop.current = wrapper.scrollTop;
    const delta = wrapper.scrollTop - prevTop;
    if (Math.abs(delta) > 0.5) {
      lastInputAt.current = Date.now();
      setWalkDirection(delta > 0 ? 1 : -1);
      setIsWalking(true);
      scrollRaf.current = requestAnimationFrame(() => {
        if (Date.now() - lastInputAt.current >= INPUT_ACTIVE_MS) {
          setIsWalking(false);
        }
      });
    }
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    if (isBookViewport()) {
      const onScroll = () => syncBookProgress(wrapper);
      onScroll();
      wrapper.addEventListener("scroll", onScroll, { passive: true });
      return () => wrapper.removeEventListener("scroll", onScroll);
    }

    const lenis = new Lenis({
      wrapper,
      content,
      orientation: "horizontal",
      gestureOrientation: "vertical",
      smoothWheel: true,
      lerp: 0.14,
      wheelMultiplier: 1,
      touchMultiplier: 1.35,
      syncTouch: true,
      syncTouchLerp: 0.12,
      autoRaf: true,
      prevent: (node) => Boolean(node.closest("[data-wheel-lock]")),
    });

    lenisRef.current = lenis;

    lenis.on("virtual-scroll", (data) => {
      const delta =
        Math.abs(data.deltaY) >= Math.abs(data.deltaX) ? data.deltaY : data.deltaX;
      if (delta === 0) return;
      if (isBlockedAtEdge(lenis, delta)) {
        lastInputAt.current = 0;
        setIsWalking(false);
        return;
      }
      lastInputAt.current = Date.now();
      setWalkDirection(delta > 0 ? 1 : -1);
    });

    lenis.on("scroll", (instance: Lenis) => {
      setProgress(instance.progress);
      syncWalkState(instance);
    });

    const tick = () => {
      const l = lenisRef.current;
      if (l) syncWalkState(l);
      rafSync.current = requestAnimationFrame(tick);
    };
    rafSync.current = requestAnimationFrame(tick);

    return () => {
      if (rafSync.current) cancelAnimationFrame(rafSync.current);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isBookMode, isBlockedAtEdge, getScrollEdges, syncWalkState, syncBookProgress]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    const wrapper = wrapperRef.current;
    if (!el || !wrapper) return;

    if (isBookViewport()) {
      scrollBookSection(wrapper, el);
      return;
    }

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(el, { offset: 0, lock: false });
    } else {
      el.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  }, []);

  const scrollBookPage = useCallback(
    (dir: 1 | -1) => {
      const idx = sectionIds.indexOf(activeId);
      const next = sectionIds[Math.min(sectionIds.length - 1, Math.max(0, idx + dir))];
      if (next) scrollToSection(next);
    },
    [activeId, sectionIds, scrollToSection]
  );

  useEffect(() => {
    const onHash = () => {
      const raw = window.location.hash.replace("#", "");
      if (raw) scrollToSection(raw);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [scrollToSection]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      if (isBookViewport()) {
        if (e.key === "ArrowDown" || e.key === "PageDown") {
          e.preventDefault();
          scrollBookPage(1);
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
          e.preventDefault();
          scrollBookPage(-1);
        }
        return;
      }

      const lenis = lenisRef.current;
      if (!lenis) return;
      const step = Math.max(320, wrapper.clientWidth * 0.85);
      if (e.key === "ArrowRight") {
        e.preventDefault();
        if (isBlockedAtEdge(lenis, step)) return;
        lastInputAt.current = Date.now();
        setWalkDirection(1);
        setIsWalking(true);
        lenis.scrollTo(lenis.scroll + step);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (isBlockedAtEdge(lenis, -step)) return;
        lastInputAt.current = Date.now();
        setWalkDirection(-1);
        setIsWalking(true);
        lenis.scrollTo(lenis.scroll - step);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isBookMode, isBlockedAtEdge, scrollBookPage]);

  return {
    wrapperRef,
    contentRef,
    progress,
    isWalking,
    walkDirection,
    activeId,
    isBookMode,
  };
}