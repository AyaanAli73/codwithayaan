"use client";

import { useEffect } from "react";

const GLASS_SELECTOR =
  ".btn-studio-primary, .btn-studio-outline, .btn-studio-circle, .liquid-glass-chip";

/**
 * Lightweight 60fps cursor-specular tracker for all Apple Liquid Glass buttons.
 * Updates CSS custom properties directly on hovered controls with zero React re-renders.
 */
export default function LiquidGlassController() {
  useEffect(() => {
    // Skip cursor-specular listener completely on touch-only mobile devices
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let activeEl: HTMLElement | null = null;

    const clearActive = () => {
      if (activeEl) {
        activeEl.style.removeProperty("--lg-o");
        activeEl = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const target =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>(GLASS_SELECTOR)
          : null;

      if (!target) {
        clearActive();
        return;
      }

      if (activeEl && activeEl !== target) {
        activeEl.style.removeProperty("--lg-o");
      }

      activeEl = target;
      const rect = target.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      target.style.setProperty("--lg-x", `${x.toFixed(1)}%`);
      target.style.setProperty("--lg-y", `${y.toFixed(1)}%`);
      target.style.setProperty("--lg-o", "1");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointercancel", clearActive, { passive: true });
    window.addEventListener("blur", clearActive);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointercancel", clearActive);
      window.removeEventListener("blur", clearActive);
      clearActive();
    };
  }, []);

  return null;
}
