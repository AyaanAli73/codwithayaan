"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type PreloaderPhase = "loading" | "splitting" | "done";

/**
 * Dual-shutter Optical Aperture preloader & synchronized scene reveal:
 * - Preloads the Hero cyber-mask & face cutouts + web fonts.
 * - Draws a precision Bauhaus orbital ring around a frosted center medallion.
 * - Splits into top & bottom drafting shutters while dispatching `ayaan:intro-reveal`
 *   so Hero & Navbar animate in unison as the curtain parts.
 */
export default function Preloader() {
  const [phase, setPhase] = useState<PreloaderPhase>("loading");
  const triggeredRef = useRef(false);
  const doneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startSplit = useCallback((instant = false) => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;

    document.documentElement.dataset.introReady = "1";
    try {
      sessionStorage.setItem("ayaan_intro_seen", "1");
    } catch {
      // Ignore storage access errors in private contexts
    }
    window.dispatchEvent(new CustomEvent("ayaan:intro-reveal"));

    if (instant) {
      setPhase("done");
      return;
    }

    setPhase("splitting");
    doneTimerRef.current = setTimeout(() => {
      setPhase("done");
    }, 500);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seenInSession = false;
    try {
      seenInSession = sessionStorage.getItem("ayaan_intro_seen") === "1";
    } catch {
      seenInSession = false;
    }

    if (reducedMotion || window.scrollY > 120 || Boolean(window.location.hash) || seenInSession) {
      startSplit(true);
      return;
    }

    let cancelled = false;
    const minCadence = new Promise<void>((resolve) => setTimeout(resolve, 320));
    const maxCap = new Promise<void>((resolve) => setTimeout(resolve, 680));

    const preloadImage = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new window.Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
        if (img.complete) resolve();
      });

    // Only wait on the primary above-the-fold WebP cutout; fonts swap non-blockingly
    const maskReady = preloadImage("/images/ayaan-mask.webp");

    Promise.all([minCadence, Promise.race([maskReady, maxCap])]).then(() => {
      if (!cancelled) startSplit(false);
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") startSplit(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKeyDown);
      if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
    };
  }, [startSplit]);

  if (phase === "done") return null;

  const isSplitting = phase === "splitting";

  return (
    <div
      aria-hidden="true"
      onClick={() => startSplit(false)}
      className={`fixed inset-0 z-[100] select-none overflow-hidden ${
        isSplitting ? "pointer-events-none" : "cursor-pointer"
      }`}
    >
      {/* TOP SHUTTER CURTAIN */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[#F5F7FB] transition-transform duration-[480ms] ease-[cubic-bezier(0.83,0,0.17,1)] will-change-transform ${
          isSplitting ? "-translate-y-[104%]" : "translate-y-0"
        }`}
      >
        <div className="pointer-events-none absolute inset-0 bg-drafting-grid opacity-75" />
        <div className="pointer-events-none absolute inset-0 bg-studio-lines opacity-65" />
        {/* Bottom parting edge accent rule */}
        <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#141413]/15" />
        <div className="mx-auto flex h-full max-w-7xl items-start justify-between px-4 pt-6 sm:px-8 sm:pt-8">
          <span className="text-xs font-semibold tracking-wider text-[#57544D] uppercase">
            Portfolio
          </span>
          <span className="text-xs font-medium text-[#57544D]">
            Jodhpur · India
          </span>
        </div>
      </div>

      {/* BOTTOM SHUTTER CURTAIN */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[#F5F7FB] transition-transform duration-[480ms] ease-[cubic-bezier(0.83,0,0.17,1)] will-change-transform ${
          isSplitting ? "translate-y-[104%]" : "translate-y-0"
        }`}
      >
        <div className="pointer-events-none absolute inset-0 bg-drafting-grid opacity-75" />
        <div className="pointer-events-none absolute inset-0 bg-studio-lines opacity-65" />
        <div className="absolute inset-x-0 top-0 h-[1.5px] bg-[#141413]/15" />

        {/* Subtle Skip trigger on bottom right */}
        <div className="mx-auto flex h-full max-w-7xl items-end justify-between px-4 pb-6 sm:px-8 sm:pb-8">
          <span className="text-xs font-medium text-[#57544D]">
            Full Stack · 3D Web
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              startSplit(false);
            }}
            className="btn-studio-outline pointer-events-auto rounded-full px-4 py-1.5 text-xs font-semibold"
          >
            Skip
          </button>
        </div>
      </div>

      {/* CENTER EXPANDING IRIS RIPPLE WHEN SHUTTERS PART */}
      {isSplitting && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="animate-iris-ripple h-44 w-44 rounded-full border-2 border-[#2B59FF]/50 sm:h-52 sm:w-52" />
        </div>
      )}

      {/* DEAD-CENTER OPTICAL APERTURE MEDALLION */}
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out ${
          isSplitting ? "scale-90 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <div
          className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full sm:h-52 sm:w-52"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.86), rgba(248,250,253,0.52))",
            boxShadow:
              "inset 1.5px 1.5px 0 #FFFFFF, inset -1.5px -1.5px 0 rgba(255,255,255,0.6), 0 24px 48px -12px rgba(15, 23, 42, 0.22)",
          }}
        >
          {/* Animated Precision Orbital Ring + 4 Bauhaus Shapes */}
          <svg
            viewBox="0 0 180 180"
            className="absolute inset-0 h-full w-full -rotate-90"
            fill="none"
          >
            <defs>
              <linearGradient id="apertureGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2B59FF" />
                <stop offset="50%" stopColor="#F05D3B" />
                <stop offset="100%" stopColor="#1D9A6C" />
              </linearGradient>
            </defs>
            <circle
              cx="90"
              cy="90"
              r="74"
              stroke="rgba(20,20,19,0.08)"
              strokeWidth="2.5"
            />
            <circle
              cx="90"
              cy="90"
              r="74"
              stroke="url(#apertureGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="465"
              className="animate-aperture-draw"
            />
          </svg>

          {/* Wordmark + 4 Geometric Accent Dots */}
          <div className="relative z-10 flex flex-col items-center gap-2 text-center">
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#141413] sm:text-3xl">
              AYAAN<span className="text-[#F05D3B]">.</span>
            </span>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F05D3B]" />
              <span className="h-2 w-2 rounded-[2px] bg-[#2B59FF]" />
              <span className="h-2 w-2 rotate-45 bg-[#1D9A6C]" />
              <span className="h-2 w-2 rounded-full bg-[#F6B93B]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
