"use client";

import { useCallback, useEffect, useId, useRef } from "react";

const TRAIL_COUNT = 10;

interface TrailPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface PortraitRevealProps {
  fullReveal: boolean;
  active?: boolean;
}

/**
 * Renders Ayaan's cyber-masked portrait in front by default and smoothly reveals
 * the aligned real-face portrait inside an organic, turbulence-displaced fluid
 * wake with a razor-thin cyan-white rim seam.
 */
export default function PortraitReveal({ fullReveal, active = true }: PortraitRevealProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const revealMaskId = `liquid-reveal-mask-${rawId}`;
  const rimMaskId = `liquid-rim-mask-${rawId}`;
  const outerFilterId = `liquid-displace-outer-${rawId}`;
  const innerFilterId = `liquid-displace-inner-${rawId}`;
  const rimGradId = `liquid-rim-grad-${rawId}`;

  const svgRef = useRef<SVGSVGElement>(null);
  const revealCirclesRef = useRef<(SVGCircleElement | null)[]>([]);
  const rimOuterCirclesRef = useRef<(SVGCircleElement | null)[]>([]);
  const rimInnerCirclesRef = useRef<(SVGCircleElement | null)[]>([]);

  const animState = useRef({
    targetX: 295,
    targetY: 215,
    targetRadius: 0,
    currentRadius: 0,
    hovering: false,
    full: false,
    time: 0,
    trail: Array.from({ length: TRAIL_COUNT }, (): TrailPoint => ({
      x: 295,
      y: 215,
      vx: 0,
      vy: 0,
    })),
  });

  useEffect(() => {
    animState.current.full = fullReveal;
    if (fullReveal) {
      animState.current.targetRadius = 960;
    } else if (!animState.current.hovering) {
      animState.current.targetRadius = 0;
    }
  }, [fullReveal]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const tick = () => {
      const state = animState.current;
      state.time += 0.035;

      const radiusEase = state.full ? 0.13 : state.hovering ? 0.18 : 0.1;
      state.currentRadius += (state.targetRadius - state.currentRadius) * radiusEase;

      if (prefersReducedMotion) {
        for (let i = 0; i < TRAIL_COUNT; i++) {
          state.trail[i].x = state.targetX;
          state.trail[i].y = state.targetY;
        }
      } else {
        const prevHeadX = state.trail[0].x;
        const prevHeadY = state.trail[0].y;
        state.trail[0].x += (state.targetX - state.trail[0].x) * 0.28;
        state.trail[0].y += (state.targetY - state.trail[0].y) * 0.28;
        state.trail[0].vx = state.trail[0].x - prevHeadX;
        state.trail[0].vy = state.trail[0].y - prevHeadY;

        for (let i = 1; i < TRAIL_COUNT; i++) {
          const prev = state.trail[i - 1];
          const curr = state.trail[i];
          const lag = Math.max(0.11, 0.36 - i * 0.026);
          curr.x += (prev.x - curr.x) * lag;
          curr.y += (prev.y - curr.y) * lag;
        }
      }

      const speed = Math.hypot(state.trail[0].vx, state.trail[0].vy);
      const speedBoost = Math.min(28, speed * 0.9);

      for (let i = 0; i < TRAIL_COUNT; i++) {
        const angle = state.time * (1.2 + i * 0.15) + i * 1.45;
        const lobeAmp = state.full || prefersReducedMotion ? 0 : i < 4 ? 16 : 8;
        const ox = Math.cos(angle) * lobeAmp;
        const oy = Math.sin(angle * 1.3) * lobeAmp;

        const cx = (state.trail[i].x + ox).toFixed(1);
        const cy = (state.trail[i].y + oy).toFixed(1);

        const taper = state.full ? 1 : Math.max(0.24, 1 - i * 0.082);
        const baseR = Math.max(0, (state.currentRadius + (i === 0 ? speedBoost : 0)) * taper);

        const revEl = revealCirclesRef.current[i];
        if (revEl) {
          revEl.setAttribute("cx", cx);
          revEl.setAttribute("cy", cy);
          revEl.setAttribute("r", baseR.toFixed(1));
        }

        const outerEl = rimOuterCirclesRef.current[i];
        const innerEl = rimInnerCirclesRef.current[i];
        const showRim = !state.full && baseR > 8;
        if (outerEl && innerEl) {
          outerEl.setAttribute("cx", cx);
          outerEl.setAttribute("cy", cy);
          outerEl.setAttribute("r", showRim ? (baseR + 3).toFixed(1) : "0");

          innerEl.setAttribute("cx", cx);
          innerEl.setAttribute("cy", cy);
          innerEl.setAttribute("r", showRim ? Math.max(0, baseR - 1.5).toFixed(1) : "0");
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updatePointerInSvg = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const svgX = ((clientX - rect.left) / rect.width) * 620;
    const svgY = ((clientY - rect.top) / rect.height) * 1024;

    animState.current.targetX = Math.max(0, Math.min(620, svgX));
    animState.current.targetY = Math.max(0, Math.min(1024, svgY));
    animState.current.hovering = true;
    if (!animState.current.full) {
      animState.current.targetRadius = 138;
    }
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointerInSvg(e.clientX, e.clientY);
    for (let i = 0; i < TRAIL_COUNT; i++) {
      animState.current.trail[i].x = animState.current.targetX;
      animState.current.trail[i].y = animState.current.targetY;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointerInSvg(e.clientX, e.clientY);
  };

  const handlePointerLeave = () => {
    animState.current.hovering = false;
    if (!animState.current.full) {
      animState.current.targetRadius = 0;
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    updatePointerInSvg(e.touches[0].clientX, e.touches[0].clientY);
  };

  return (
    <div
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={handlePointerLeave}
      className="relative h-[350px] w-auto aspect-[620/1024] touch-none select-none cursor-crosshair sm:h-[490px] lg:h-[min(80vh,660px)]"
      aria-label="Interactive masked portrait of Mohammad Ayaan Ali — hover to reveal face"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 620 1024"
        className="h-full w-full overflow-visible drop-shadow-[0_22px_40px_rgba(20,20,19,0.16)]"
        role="img"
        aria-label="Mohammad Ayaan Ali cyber-masked portrait with liquid face reveal"
      >
        <defs>
          <filter
            id={outerFilterId}
            filterUnits="userSpaceOnUse"
            x="-60"
            y="-60"
            width="740"
            height="1144"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.016"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="50"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feGaussianBlur in="displaced" stdDeviation="2.5" />
          </filter>

          <filter
            id={innerFilterId}
            filterUnits="userSpaceOnUse"
            x="-60"
            y="-60"
            width="740"
            height="1144"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.016"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="50"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feGaussianBlur in="displaced" stdDeviation="1" />
          </filter>

          <mask id={revealMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="620" height="1024">
            <rect x="0" y="0" width="620" height="1024" fill="black" />
            <g filter={`url(#${outerFilterId})`}>
              {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
                <circle
                  key={i}
                  ref={(el) => {
                    revealCirclesRef.current[i] = el;
                  }}
                  cx="295"
                  cy="215"
                  r="0"
                  fill="white"
                />
              ))}
            </g>
          </mask>

          <mask id={rimMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="620" height="1024">
            <rect x="0" y="0" width="620" height="1024" fill="black" />
            <g filter={`url(#${innerFilterId})`}>
              {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
                <circle
                  key={`o-${i}`}
                  ref={(el) => {
                    rimOuterCirclesRef.current[i] = el;
                  }}
                  cx="295"
                  cy="215"
                  r="0"
                  fill="white"
                />
              ))}
            </g>
            <g filter={`url(#${innerFilterId})`}>
              {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
                <circle
                  key={`i-${i}`}
                  ref={(el) => {
                    rimInnerCirclesRef.current[i] = el;
                  }}
                  cx="295"
                  cy="215"
                  r="0"
                  fill="black"
                />
              ))}
            </g>
          </mask>

          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#2B59FF" />
          </linearGradient>
        </defs>

        {/* Default Visible Front Layer: Cyber Mask Tactical Portrait */}
        <image
          href="/images/ayaan-mask.png"
          x="0"
          y="0"
          width="620"
          height="1024"
          preserveAspectRatio="xMidYMax meet"
        />

        {/* Revealed Layer on Hover: Real Face Portrait strictly clipped inside mask bounds */}
        <image
          href="/images/ayaan-face.png"
          x="0"
          y="0"
          width="620"
          height="1024"
          preserveAspectRatio="xMidYMax meet"
          mask={`url(#${revealMaskId})`}
        />

        {/* Thin crisp cyan-white seam along organic reveal contour */}
        <rect
          x="0"
          y="0"
          width="620"
          height="1024"
          fill={`url(#${rimGradId})`}
          opacity="0.58"
          mask={`url(#${rimMaskId})`}
          pointerEvents="none"
        />

        {/* One-time subtle opening visor scan glint on page reveal */}
        <rect
          x="165"
          y="145"
          width="260"
          height="18"
          rx="9"
          fill="#38BDF8"
          fillOpacity="0.32"
          className={active ? "animate-visor-glint" : "opacity-0"}
          pointerEvents="none"
        />
      </svg>
    </div>
  );
}
