"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

const TRAIL_COUNT = 10;
const MOBILE_TRAIL_COUNT = 5;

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
 * Renders Ayaan's cyber-masked portrait in front by default with an opening
 * biometric visor scan + reticle lock, and smoothly reveals the real-face
 * portrait inside the signature feTurbulence-displaced liquid wake with cyan rim.
 * Uses WebP cutouts, lazy-prefetches the hidden face layer after hero reveal,
 * halves SVG filter passes, and scales down trail density on coarse touch devices.
 */
export default function PortraitReveal({ fullReveal, active = true }: PortraitRevealProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const revealMaskId = `liquid-reveal-mask-${rawId}`;
  const rimMaskId = `liquid-rim-mask-${rawId}`;
  const outerFilterId = `liquid-displace-outer-${rawId}`;
  const innerFilterId = `liquid-displace-inner-${rawId}`;
  const rimGradId = `liquid-rim-grad-${rawId}`;
  const scanBeamGradId = `cyber-scan-grad-${rawId}`;
  const maskClipId = `portrait-mask-clip-${rawId}`;

  const [showFaceLayer, setShowFaceLayer] = useState(fullReveal);
  const [fullSettled, setFullSettled] = useState(false);
  const [isCoarse, setIsCoarse] = useState(false);
  const [scanDone, setScanDone] = useState(false);

  const svgRef = useRef<SVGSVGElement>(null);
  const revealCirclesRef = useRef<(SVGCircleElement | null)[]>([]);
  const rimOuterCirclesRef = useRef<(SVGCircleElement | null)[]>([]);
  const rimInnerCirclesRef = useRef<(SVGCircleElement | null)[]>([]);
  const scheduleLoopRef = useRef<() => void>(() => {});
  const isCoarseRef = useRef(false);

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
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    isCoarseRef.current = coarse;
    setIsCoarse(coarse);
  }, []);

  // Warm the hidden real-face WebP lazily after the hero is active so initial load isn't contended
  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    const warmFace = () => {
      if (cancelled) return;
      const img = new window.Image();
      img.src = "/images/ayaan-face.webp";
    };

    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) {
      const id = ric(warmFace, { timeout: 1500 });
      return () => {
        cancelled = true;
        (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
      };
    }
    const t = setTimeout(warmFace, 700);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [active]);

  // Cleanly unmount the one-shot opening scan laser overlay after it finishes
  useEffect(() => {
    if (!active || scanDone) return;
    const t = setTimeout(() => setScanDone(true), 1950);
    return () => clearTimeout(t);
  }, [active, scanDone]);

  useEffect(() => {
    animState.current.full = fullReveal;
    if (fullReveal) {
      setShowFaceLayer(true);
      animState.current.targetRadius = 960;
      scheduleLoopRef.current();
    } else {
      setFullSettled(false);
      if (!animState.current.hovering) {
        animState.current.targetRadius = 0;
        scheduleLoopRef.current();
      }
    }
  }, [fullReveal]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      const state = animState.current;
      state.time += 0.035;

      const radiusEase = state.full ? 0.13 : state.hovering ? 0.18 : 0.1;
      state.currentRadius += (state.targetRadius - state.currentRadius) * radiusEase;

      const activeCount = isCoarseRef.current ? MOBILE_TRAIL_COUNT : TRAIL_COUNT;

      if (prefersReducedMotion) {
        for (let i = 0; i < activeCount; i++) {
          state.trail[i].x = state.targetX;
          state.trail[i].y = state.targetY;
          state.trail[i].vx = 0;
          state.trail[i].vy = 0;
        }
      } else {
        const prevHeadX = state.trail[0].x;
        const prevHeadY = state.trail[0].y;
        state.trail[0].x += (state.targetX - state.trail[0].x) * 0.28;
        state.trail[0].y += (state.targetY - state.trail[0].y) * 0.28;
        state.trail[0].vx = state.trail[0].x - prevHeadX;
        state.trail[0].vy = state.trail[0].y - prevHeadY;

        for (let i = 1; i < activeCount; i++) {
          const prev = state.trail[i - 1];
          const curr = state.trail[i];
          const lag = Math.max(0.11, 0.36 - i * 0.026);
          curr.x += (prev.x - curr.x) * lag;
          curr.y += (prev.y - curr.y) * lag;
        }
      }

      const speed = Math.hypot(state.trail[0].vx, state.trail[0].vy);
      const speedBoost = Math.min(28, speed * 0.9);

      for (let i = 0; i < activeCount; i++) {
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

      const settling = Math.abs(state.targetRadius - state.currentRadius) > 0.35;
      const fullDone = state.full && state.currentRadius >= 954;
      const keepGoing = !fullDone && ((state.hovering && !prefersReducedMotion) || settling);

      if (keepGoing) {
        rafId = requestAnimationFrame(tick);
      } else if (fullDone) {
        setFullSettled(true);
      } else if (!state.hovering && !state.full && state.currentRadius <= 0.35) {
        state.currentRadius = 0;
        setShowFaceLayer(false);
      }
    };

    scheduleLoopRef.current = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (animState.current.full || animState.current.hovering) {
      scheduleLoopRef.current();
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      scheduleLoopRef.current = () => {};
    };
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
    setShowFaceLayer(true);
    if (!animState.current.full) {
      animState.current.targetRadius = 138;
    }
    scheduleLoopRef.current();
  }, []);

  const seedTrailAtTarget = () => {
    for (let i = 0; i < TRAIL_COUNT; i++) {
      animState.current.trail[i].x = animState.current.targetX;
      animState.current.trail[i].y = animState.current.targetY;
      animState.current.trail[i].vx = 0;
      animState.current.trail[i].vy = 0;
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    updatePointerInSvg(e.clientX, e.clientY);
    seedTrailAtTarget();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    updatePointerInSvg(e.clientX, e.clientY);
  };

  const handlePointerLeave = (e?: React.PointerEvent<HTMLDivElement>) => {
    if (e && e.pointerType !== "mouse") return;
    animState.current.hovering = false;
    if (!animState.current.full) {
      animState.current.targetRadius = 0;
    }
    scheduleLoopRef.current();
  };

  const endTouch = () => {
    animState.current.hovering = false;
    if (!animState.current.full) {
      animState.current.targetRadius = 0;
    }
    scheduleLoopRef.current();
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    updatePointerInSvg(e.touches[0].clientX, e.touches[0].clientY);
    seedTrailAtTarget();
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
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={endTouch}
      onTouchCancel={endTouch}
      className="relative h-[68svh] min-h-[440px] max-h-[640px] w-auto aspect-[620/1024] touch-none select-none cursor-crosshair sm:h-[75svh] sm:max-h-[720px] lg:h-[min(82vh,690px)] lg:max-h-none"
      aria-label="Interactive masked portrait of Mohammad Ayaan Ali — hover or touch and drag to reveal face"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 620 1024"
        className="h-full w-full overflow-visible lg:drop-shadow-[0_22px_40px_rgba(20,20,19,0.16)]"
        role="img"
        aria-label="Mohammad Ayaan Ali cyber-masked portrait with liquid face reveal"
      >
        <defs>
          {showFaceLayer && (
            <>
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
                  numOctaves={isCoarse ? 1 : 2}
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

              <mask id={revealMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="620" height="1024">
                <rect x="0" y="0" width="620" height="1024" fill="black" />
                <g filter={`url(#${outerFilterId})`}>
                  {Array.from({ length: isCoarse ? MOBILE_TRAIL_COUNT : TRAIL_COUNT }).map((_, i) => (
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

              {!fullReveal && (
                <>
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
                      numOctaves={isCoarse ? 1 : 2}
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

                  <mask id={rimMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="620" height="1024">
                    <rect x="0" y="0" width="620" height="1024" fill="black" />
                    <g filter={`url(#${innerFilterId})`}>
                      {Array.from({ length: isCoarse ? MOBILE_TRAIL_COUNT : TRAIL_COUNT }).map((_, i) => (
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
                      {Array.from({ length: isCoarse ? MOBILE_TRAIL_COUNT : TRAIL_COUNT }).map((_, i) => (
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
                </>
              )}
            </>
          )}

          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#2B59FF" />
          </linearGradient>

          <linearGradient id={scanBeamGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="72%" stopColor="#38BDF8" stopOpacity="0.34" />
            <stop offset="96%" stopColor="#E0F2FE" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
          </linearGradient>

          <clipPath id={maskClipId}>
            <rect x="75" y="18" width="470" height="980" rx="28" />
          </clipPath>
        </defs>

        {/* Default Visible Front Layer: Cyber Mask Tactical Portrait */}
        <image
          href="/images/ayaan-mask.webp"
          x="0"
          y="0"
          width="620"
          height="1024"
          preserveAspectRatio="xMidYMax meet"
        />

        {/* Revealed Layer: Only mounted while active/animating */}
        {showFaceLayer && (
          <>
            <image
              href="/images/ayaan-face.webp"
              x="0"
              y="0"
              width="620"
              height="1024"
              preserveAspectRatio="xMidYMax meet"
              mask={fullSettled ? undefined : `url(#${revealMaskId})`}
            />

            {/* Thin crisp cyan-white seam along organic reveal contour */}
            {!fullReveal && (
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
            )}
          </>
        )}

        {/* Opening Biometric Cyber-Visor Laser Sweep & Target Lock Reticle */}
        {active && !scanDone && (
          <g clipPath={`url(#${maskClipId})`} pointerEvents="none">
            <g className="animate-cyber-scan-beam">
              <rect
                x="90"
                y="0"
                width="440"
                height="92"
                fill={`url(#${scanBeamGradId})`}
              />
              <line
                x1="96"
                y1="91"
                x2="524"
                y2="91"
                stroke="#E0F2FE"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="130"
                y1="91"
                x2="490"
                y2="91"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>

            <g
              transform="translate(298 182)"
              style={{ transformOrigin: "298px 182px" }}
              className="animate-visor-lock"
              onAnimationEnd={() => setScanDone(true)}
            >
              <circle
                r="74"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.65"
                strokeWidth="1.8"
                strokeDasharray="10 8"
              />
              <circle
                r="50"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.72"
                strokeWidth="1.4"
              />
              <path
                d="M-86 -34 V-52 H-64 M64 -52 H86 V-34 M-86 34 V52 H-64 M64 52 H86 V34"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line x1="-102" y1="0" x2="-74" y2="0" stroke="#E0F2FE" strokeWidth="2" strokeLinecap="round" />
              <line x1="74" y1="0" x2="102" y2="0" stroke="#E0F2FE" strokeWidth="2" strokeLinecap="round" />
              <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
