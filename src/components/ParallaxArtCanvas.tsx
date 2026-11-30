"use client";

import { useEffect, useRef } from "react";

interface ParallaxArtCanvasProps {
  containerRef: React.RefObject<HTMLElement | null>;
  active?: boolean;
  inView?: boolean;
}

/**
 * Multi-layer 2D Bauhaus / Risograph-inspired geometric vector artwork.
 * Orchestrated symmetrically/dynamically around the centered portrait so
 * colorful patterns and shapes frame the silhouette with GPU-accelerated
 * pointer + scroll parallax while pausing work off-screen.
 */
export default function ParallaxArtCanvas({
  containerRef,
  active = true,
  inView = true,
}: ParallaxArtCanvasProps) {
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);
  const layer4Ref = useRef<HTMLDivElement>(null);
  const inViewRef = useRef(inView);
  inViewRef.current = inView;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollY = window.scrollY;
    let rafId = 0;

    const applyTransforms = () => {
      const s = Math.min(scrollY, 900);
      if (layer1Ref.current) {
        layer1Ref.current.style.transform = `translate3d(${(currentX * 10).toFixed(2)}px, ${(currentY * 8 - s * 0.05).toFixed(2)}px, 0)`;
      }
      if (layer2Ref.current) {
        layer2Ref.current.style.transform = `translate3d(${(currentX * 22).toFixed(2)}px, ${(currentY * 18 - s * 0.12).toFixed(2)}px, 0)`;
      }
      if (layer3Ref.current) {
        layer3Ref.current.style.transform = `translate3d(${(currentX * 34).toFixed(2)}px, ${(currentY * 26 - s * 0.19).toFixed(2)}px, 0)`;
      }
      if (layer4Ref.current) {
        layer4Ref.current.style.transform = `translate3d(${(currentX * -42).toFixed(2)}px, ${(currentY * -30 - s * 0.26).toFixed(2)}px, 0)`;
      }
    };

    const tick = () => {
      rafId = 0;
      if (!inViewRef.current) return;

      if (isFinePointer) {
        currentX += (targetX - currentX) * 0.085;
        currentY += (targetY - currentY) * 0.085;
      } else {
        currentX = 0;
        currentY = 0;
      }

      applyTransforms();

      if (isFinePointer && (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002)) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId && inViewRef.current) rafId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isFinePointer || e.pointerType !== "mouse" || !inViewRef.current) return;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      scheduleTick();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    };

    const handleScroll = () => {
      if (!inViewRef.current) return;
      scrollY = window.scrollY;
      if (scrollY < window.innerHeight + 160) {
        scheduleTick();
      }
    };

    const container = containerRef.current;
    if (isFinePointer) {
      container?.addEventListener("pointermove", handlePointerMove, { passive: true });
      container?.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }
    window.addEventListener("scroll", handleScroll, { passive: true });

    applyTransforms();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      container?.removeEventListener("pointermove", handlePointerMove);
      container?.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [containerRef]);

  const layerWillChange = inView ? "md:will-change-transform" : "";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${
        active ? "animate-hero-art-bloom" : "opacity-0"
      }`}
    >
      {/* Base Architectural Drafting Grids */}
      <div className="absolute inset-0 bg-drafting-grid opacity-70" />
      <div className="absolute inset-0 bg-studio-lines opacity-65" />

      {/* Subtle cinematic optical lens focus falloff around outer perimeter */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 68% at 50% 48%, transparent 45%, rgba(235, 240, 247, 0.55) 100%)",
        }}
      />

      {/* LAYER 1 (FAR): Central Bauhaus Arch Backdrop & Compass Rings — soft cinematic DoF */}
      <div ref={layer1Ref} className={`absolute inset-0 opacity-85 md:opacity-90 ${layerWillChange}`}>
        <svg
          className="absolute left-1/2 top-[10%] h-[420px] w-[580px] -translate-x-1/2 blur-[2px] md:blur-[3.5px] sm:top-[12%] sm:h-[680px] sm:w-[980px]"
          viewBox="0 0 980 680"
          fill="none"
        >
          {/* Large Warm Saffron Arch centered behind portrait */}
          <path
            d="M270 680 V310 C270 188 368 90 490 90 C612 90 710 188 710 310 V680 H270 Z"
            fill="#F6B93B"
            fillOpacity="0.28"
          />
          {/* Compass Drafting Circles around center */}
          <circle
            cx="490"
            cy="340"
            r="285"
            stroke="#141413"
            strokeOpacity="0.11"
            strokeWidth="1.5"
          />
          <circle
            cx="490"
            cy="340"
            r="225"
            stroke="#141413"
            strokeOpacity="0.09"
            strokeWidth="1.5"
            strokeDasharray="8 8"
          />
          {/* Mint Stepped Architectural Silhouette (Right-of-Center) */}
          <path
            d="M660 560 H740 V490 H810 V420 H890 V660 H660 V560 Z"
            fill="#1D9A6C"
            fillOpacity="0.2"
          />
          {/* Soft Lavender Quarter-Circle (Left-of-Center) */}
          <path
            d="M110 250 A140 140 0 0 1 250 110 L250 250 Z"
            fill="#9B8AFB"
            fillOpacity="0.24"
          />
          {/* Soft Corner Color Accents behind Hero Liquid Glass Button Docks */}
          <circle cx="95" cy="595" r="95" fill="#F05D3B" fillOpacity="0.16" />
          <circle cx="175" cy="615" r="70" fill="#2B59FF" fillOpacity="0.14" />
          <circle cx="885" cy="590" r="90" fill="#2B59FF" fillOpacity="0.15" />
          <circle cx="810" cy="620" r="65" fill="#1D9A6C" fillOpacity="0.15" />
        </svg>
      </div>

      {/* LAYER 2 (MIDGROUND): Colorful SVG Pattern Fills — gentle lens softness */}
      <div ref={layer2Ref} className={`absolute inset-0 ${layerWillChange}`}>
        <svg
          className="absolute left-1/2 top-[6%] h-[430px] w-[660px] -translate-x-1/2 opacity-80 md:blur-[1.6px] sm:top-[8%] sm:h-[700px] sm:w-[1140px] lg:opacity-95"
          viewBox="0 0 1140 700"
          fill="none"
        >
          <defs>
            <pattern
              id="coral-stripes-c"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <rect width="12" height="12" fill="#F5F7FB" />
              <rect width="5.5" height="12" fill="#F05D3B" />
            </pattern>
            <pattern id="lavender-dots-c" width="14" height="14" patternUnits="userSpaceOnUse">
              <rect width="14" height="14" fill="#9B8AFB" fillOpacity="0.25" />
              <circle cx="7" cy="7" r="2.6" fill="#2B59FF" />
            </pattern>
            <pattern id="saffron-checks-c" width="24" height="24" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" fill="#F6B93B" />
              <rect x="12" width="12" height="12" fill="#F5F7FB" />
              <rect y="12" width="12" height="12" fill="#F5F7FB" />
              <rect x="12" y="12" width="12" height="12" fill="#F6B93B" />
            </pattern>
          </defs>

          {/* Striped Coral Semicircle behind left shoulder */}
          <path
            d="M275 300 A105 105 0 0 1 485 300 Z"
            fill="url(#coral-stripes-c)"
            stroke="#141413"
            strokeWidth="2"
          />

          {/* Halftone Dotted Circle behind right shoulder */}
          <circle
            cx="755"
            cy="245"
            r="74"
            fill="url(#lavender-dots-c)"
            stroke="#141413"
            strokeWidth="2"
          />

          {/* Cobalt Architectural Arch Pill behind right torso */}
          <path
            d="M665 385 C665 338 745 338 745 385 V555 H665 V385 Z"
            fill="#2B59FF"
            stroke="#141413"
            strokeWidth="2"
          />
          <circle cx="705" cy="395" r="16" fill="#F5F7FB" stroke="#141413" strokeWidth="2" />

          {/* Checkerboard 2D Square behind left waist/hip */}
          <g transform="translate(345 450) rotate(-10)">
            <rect
              width="86"
              height="86"
              rx="14"
              fill="url(#saffron-checks-c)"
              stroke="#141413"
              strokeWidth="2"
            />
          </g>
        </svg>
      </div>

      {/* LAYER 3 (MID-HIGH): Wavy Vector Ribbons, Orbital Motifs & Stepped Pills */}
      <div ref={layer3Ref} className={`absolute inset-0 ${layerWillChange}`}>
        <svg
          className="absolute left-1/2 top-[8%] h-[420px] w-[660px] -translate-x-1/2 opacity-75 md:blur-[0.7px] sm:top-[10%] sm:h-[680px] sm:w-[1140px] lg:opacity-100"
          viewBox="0 0 1140 680"
          fill="none"
        >
          {/* Mint Geometric Wave Ribbon crossing behind upper torso */}
          <path
            d="M295 365 Q 335 328, 375 365 T 455 365 T 535 365"
            stroke="#1D9A6C"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M295 365 Q 335 328, 375 365 T 455 365 T 535 365"
            stroke="#141413"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="4 6"
            fill="none"
          />

          {/* Playful Lavender Triangle Flag */}
          <path
            d="M360 150 L414 178 L360 206 Z"
            fill="#9B8AFB"
            stroke="#141413"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* 2D Atomic Orbital Motif (Upper-Right of Portrait) */}
          <g transform="translate(760 140)">
            <ellipse rx="56" ry="19" transform="rotate(-28)" stroke="#141413" strokeWidth="1.8" fill="none" />
            <ellipse rx="56" ry="19" transform="rotate(28)" stroke="#2B59FF" strokeWidth="1.8" fill="none" />
            <circle r="11" fill="#F6B93B" stroke="#141413" strokeWidth="1.8" />
            <circle cx="48" cy="-16" r="5" fill="#F05D3B" stroke="#141413" strokeWidth="1.4" />
            <circle cx="-44" cy="22" r="5" fill="#1D9A6C" stroke="#141413" strokeWidth="1.4" />
          </g>

          {/* Stacked Coral & Saffron Capsules (Lower-Right of Portrait) */}
          <g transform="translate(730 515)">
            <rect x="0" y="30" width="112" height="22" rx="11" fill="#F05D3B" stroke="#141413" strokeWidth="2" />
            <rect x="22" y="0" width="90" height="22" rx="11" fill="#F6B93B" stroke="#141413" strokeWidth="2" />
          </g>
        </svg>
      </div>

      {/* LAYER 4 (FOREGROUND MICRO-ACCENTS): Counter-moving Sparkles & Drafting Crosshairs */}
      <div ref={layer4Ref} className={`absolute inset-0 ${layerWillChange}`}>
        <svg
          className="absolute left-1/2 top-[6%] h-[430px] w-[660px] -translate-x-1/2 opacity-80 sm:top-[8%] sm:h-[700px] sm:w-[1140px] lg:opacity-100"
          viewBox="0 0 1140 700"
          fill="none"
        >
          {/* 4-Point Coral Sparkle Star (Upper-Left of Portrait Head) */}
          <path
            d="M425 85 L432 104 L451 111 L432 118 L425 137 L418 118 L399 111 L418 104 Z"
            fill="#F05D3B"
            stroke="#141413"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Cobalt Sparkle Star (Right Margin of Portrait) */}
          <path
            d="M840 315 L845 329 L859 334 L845 339 L840 353 L835 339 L821 334 L835 329 Z"
            fill="#2B59FF"
            stroke="#141413"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Rotating Dashed Mint Badge Ring */}
          <g transform="translate(715 95)">
            <circle
              r="28"
              stroke="#141413"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              className="animate-slow-spin origin-center"
            />
            <circle r="7" fill="#1D9A6C" stroke="#141413" strokeWidth="1.6" />
          </g>

          {/* Concentric 2D Color Pill (Left Upper Frame) */}
          <g transform="translate(278 215) rotate(-7)">
            <rect width="98" height="30" rx="15" fill="#F5F7FB" stroke="#141413" strokeWidth="1.8" />
            <circle cx="18" cy="15" r="6" fill="#F05D3B" stroke="#141413" strokeWidth="1.4" />
            <circle cx="39" cy="15" r="6" fill="#F6B93B" stroke="#141413" strokeWidth="1.4" />
            <circle cx="60" cy="15" r="6" fill="#1D9A6C" stroke="#141413" strokeWidth="1.4" />
            <circle cx="80" cy="15" r="4.5" fill="#2B59FF" />
          </g>

          {/* Architectural Crosshairs */}
          <g stroke="#141413" strokeWidth="2" strokeLinecap="round">
            <line x1="255" y1="530" x2="275" y2="530" />
            <line x1="265" y1="520" x2="265" y2="540" />

            <line x1="875" y1="505" x2="891" y2="505" />
            <line x1="883" y1="497" x2="883" y2="513" />
          </g>
        </svg>
      </div>

      {/* Light edge softening so outer copy stays crisp while colorful 2D art shines behind Liquid Glass */}
      <div
        className="hidden lg:block absolute inset-y-0 left-0 w-[16%]"
        style={{
          background:
            "linear-gradient(90deg, rgba(245, 247, 251,0.36) 0%, rgba(245, 247, 251,0) 100%)",
        }}
      />
      <div
        className="hidden lg:block absolute inset-y-0 right-0 w-[16%]"
        style={{
          background:
            "linear-gradient(270deg, rgba(245, 247, 251,0.36) 0%, rgba(245, 247, 251,0) 100%)",
        }}
      />
    </div>
  );
}
