"use client";

import { useEffect, useState } from "react";

export type ViewportMode = "both" | "mobile" | "desktop";

/**
 * Tracks whether a target element is within (or near) the viewport so off-screen
 * infinite CSS animations and scroll listeners can pause automatically.
 */
export function useInViewport(
  ref: React.RefObject<HTMLElement | null>,
  rootMargin = "180px",
  initial = false
): boolean {
  const [inView, setInView] = useState(initial);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}

/**
 * Resolves the active responsive branch on the client (`"mobile"` vs `"desktop"`)
 * while preserving `"both"` during SSR/initial hydration to avoid mismatches
 * and keep SEO HTML intact.
 */
export function useViewportLayout(minWidthPx: number): ViewportMode {
  const [mode, setMode] = useState<ViewportMode>("both");

  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${minWidthPx}px)`);
    const sync = () => setMode(mql.matches ? "desktop" : "mobile");
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, [minWidthPx]);

  return mode;
}
