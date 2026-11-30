"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ChevronRight, Eye, Github, Linkedin, Mail, Shield } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useInViewport } from "@/hooks/useViewportOptimize";
import ParallaxArtCanvas from "./ParallaxArtCanvas";
import PortraitReveal from "./PortraitReveal";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const inView = useInViewport(heroRef, "120px", true);
  const [fullReveal, setFullReveal] = useState(false);
  const [introReady, setIntroReady] = useState(false);

  useEffect(() => {
    let seenInSession = false;
    try {
      seenInSession = sessionStorage.getItem("ayaan_intro_seen") === "1";
    } catch {
      seenInSession = false;
    }

    if (
      document.documentElement.dataset.introReady === "1" ||
      window.scrollY > 120 ||
      Boolean(window.location.hash) ||
      seenInSession ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIntroReady(true);
      return;
    }

    const onReveal = () => setIntroReady(true);
    window.addEventListener("ayaan:intro-reveal", onReveal, { once: true });
    const safety = setTimeout(() => setIntroReady(true), 850);

    return () => {
      window.removeEventListener("ayaan:intro-reveal", onReveal);
      clearTimeout(safety);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      data-paused={!inView ? "true" : "false"}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden border-b border-[#DCE3EE] bg-[#F5F7FB] pt-16 sm:pt-18"
    >
      {/* LAYER 0: Multi-layer 2D colorful geometric & pattern parallax art */}
      <ParallaxArtCanvas containerRef={heroRef} active={introReady} inView={inView} />

      {/* Visually hidden accessible H1 for screen readers & SEO */}
      <h1 className="sr-only">
        Code With Ayaan (codewithayaan) — Mohammad Ayaan Ali (Ayaan Ali) | {PROFILE.role} &amp; 3D Web Engineer in {PROFILE.location}
      </h1>

      {/* MAIN STAGE */}
      <div
        className={`relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 sm:px-8 ${
          introReady ? "animate-hero-camera" : "opacity-0 scale-[1.035]"
        }`}
      >
        <div className="relative flex flex-col items-center">
          {/* Portrait + Giant Backdrop Title Wrapper */}
          <div className="relative flex w-full items-end justify-center">
            {/* Giant Full-Viewport Cinematic Backdrop Typography passing cleanly BEHIND the portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[23%] z-0 w-[98vw] -translate-x-1/2 -translate-y-1/2 text-center opacity-90 [text-shadow:0_0_2px_rgba(20,20,19,0.24)] select-none sm:top-[32%] md:opacity-100 md:blur-[1.1px] md:[text-shadow:none] lg:top-[45%]"
            >
              <div
                className={`${introReady ? "animate-hero-text-up" : "opacity-0"} font-display text-[clamp(3.15rem,13.6vw,9rem)] font-extrabold leading-[0.84] tracking-[-0.045em] text-[#141413] uppercase`}
                style={{ animationDelay: "60ms" }}
              >
                Mohammad
              </div>
              <div
                className={`${introReady ? "animate-hero-text-up" : "opacity-0"} font-display text-[clamp(3.9rem,17.4vw,13.2rem)] font-extrabold leading-[0.82] tracking-[-0.055em] text-[#141413] uppercase whitespace-nowrap`}
                style={{ animationDelay: "150ms" }}
              >
                Ayaan Ali
              </div>
              <div
                className={`${introReady ? "animate-hero-text-up" : "opacity-0"} mt-2 font-display text-[clamp(1rem,4.7vw,4.1rem)] font-bold tracking-[0.12em] uppercase sm:tracking-[0.14em]`}
                style={{
                  WebkitTextStroke: "1.4px rgba(20, 20, 19, 0.52)",
                  color: "transparent",
                  animationDelay: "240ms",
                }}
              >
                Full Stack · 3D Web · Systems
              </div>
            </div>

            {/* Dead-Center Cutout Portrait (touches bottom edge seamlessly on both mobile & desktop) */}
            <div
              className={`${introReady ? "animate-hero-rise" : "opacity-0"} relative z-10 flex justify-center`}
              style={{ animationDelay: "120ms" }}
            >
              <PortraitReveal fullReveal={fullReveal} active={introReady} />
            </div>
          </div>

          {/* DESKTOP BOTTOM-LEFT DOCK: Role Caption + Studio Buttons */}
          <div
            className={`${introReady ? "animate-hero-rise" : "opacity-0"} hidden lg:flex lg:flex-col lg:items-start lg:gap-3 lg:absolute lg:bottom-7 lg:left-0 lg:z-30`}
            style={{ animationDelay: "300ms" }}
          >
            <div className="liquid-glass-chip cursor-default inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F05D3B]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] font-medium tracking-wider text-[#141413] uppercase">
                Full Stack Engineer · Jodhpur
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="btn-studio-primary group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-tight sm:text-[15px]"
              >
                <span>Explore Work</span>
                <ChevronRight className="h-4 w-4 text-[#0b1220] transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-studio-outline inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight"
              >
                <Mail className="h-4 w-4 text-[#0b1220]" />
                <span>Get in Touch</span>
              </a>
            </div>
          </div>

          {/* DESKTOP BOTTOM-RIGHT DOCK: Hover Hint + Peek Toggle + Social Circles */}
          <div
            className={`${introReady ? "animate-hero-rise" : "opacity-0"} hidden lg:flex lg:flex-col lg:items-end lg:gap-3 lg:absolute lg:bottom-7 lg:right-0 lg:z-30`}
            style={{ animationDelay: "360ms" }}
          >
            <button
              type="button"
              onClick={() => setFullReveal((prev) => !prev)}
              className="btn-studio-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-tight"
            >
              {fullReveal ? (
                <>
                  <Shield className="h-3.5 w-3.5 text-[#0b1220]" />
                  <span>Back to Cyber Mask</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5 text-[#0b1220]" />
                  <span>Hover mask or Peek Face</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="btn-studio-circle flex h-12 w-12 items-center justify-center rounded-full"
              >
                <Github className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="btn-studio-circle flex h-12 w-12 items-center justify-center rounded-full"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email"
                className="btn-studio-circle flex h-12 w-12 items-center justify-center rounded-full"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* MOBILE / TABLET FLOATING DOCK over bottom edge so portrait touches screen bottom flush */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-16px] bottom-0 z-20 h-44 bg-gradient-to-t from-[#F5F7FB]/85 via-[#F5F7FB]/35 to-transparent lg:hidden"
          />
          <div
            className={`${introReady ? "animate-hero-rise" : "opacity-0"} absolute inset-x-0 bottom-5 z-30 flex flex-col items-center gap-2.5 sm:bottom-7 sm:gap-3 lg:hidden`}
            style={{ animationDelay: "260ms" }}
          >
            <div className="liquid-glass-chip cursor-default inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F05D3B]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] font-medium tracking-wider text-[#141413] uppercase">
                Full Stack Engineer · Jodhpur
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#work"
                className="btn-studio-primary group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-tight"
              >
                <span>Explore Work</span>
                <ArrowDownRight className="h-4 w-4 text-[#0b1220] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={() => setFullReveal((prev) => !prev)}
                className="btn-studio-outline inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-tight"
              >
                {fullReveal ? (
                  <>
                    <Shield className="h-4 w-4 text-[#0b1220]" />
                    <span>Cyber Mask</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4 text-[#0b1220]" />
                    <span>Peek Face</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="btn-studio-circle flex h-11 w-11 items-center justify-center rounded-full"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="btn-studio-circle flex h-11 w-11 items-center justify-center rounded-full"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email"
                className="btn-studio-circle flex h-11 w-11 items-center justify-center rounded-full"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
