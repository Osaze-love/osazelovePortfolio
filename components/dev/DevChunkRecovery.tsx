"use client";

import { useEffect } from "react";

const STORAGE_KEY = "osaze-dev-chunk-reload";

/**
 * Dev-only: if HMR invalidates chunks while the tab still has old HTML, reload once.
 */
export function DevChunkRecovery() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const clearFlag = window.setTimeout(() => {
      sessionStorage.removeItem(STORAGE_KEY);
    }, 8000);

    const reloadOnce = () => {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      sessionStorage.setItem(STORAGE_KEY, "1");
      const url = new URL(window.location.href);
      url.searchParams.set("_dev", String(Date.now()));
      window.location.replace(url.toString());
    };

    const isChunkUrl = (src: string) =>
      src.includes("/_next/static/") &&
      (src.includes("/chunks/") || src.includes("/css/"));

    const onError = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLScriptElement)) return;
      if (!isChunkUrl(target.src ?? "")) return;
      reloadOnce();
    };

    const onRejection = (event: PromiseRejectionEvent) => {
      const msg = String(event.reason?.message ?? event.reason ?? "");
      if (!/chunk|failed to fetch dynamically imported module/i.test(msg)) return;
      reloadOnce();
    };

    window.addEventListener("error", onError, true);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.clearTimeout(clearFlag);
      window.removeEventListener("error", onError, true);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return null;
}