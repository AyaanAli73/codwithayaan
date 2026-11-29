"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

const SAMPLE_POINTS = 28;
const DROPLET_COUNT = 4;

interface DropletState {
  x: number;
  y: number;
  r: number;
}

interface PortraitRevealProps {
  fullReveal: boolean;
  active?: boolean;
  onToggleReveal?: () => void;
}

function pointsToClosedSmoothPath(pts: [number, number][]): string {
  const n = pts.length;
  if (n < 3) return "";
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)} ${cp2x.toFixed(1)} ${cp2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

/**
 * Interactive cyber-mask -> real-face reveal with a 60fps harmonic liquid-water
 * wave contour, directional fluid wake, trailing droplets, and works natively
 * on both desktop hover and mobile touch/drag.
 */
export default function PortraitReveal({
  fullReveal,
  active = true,
  onToggleReveal,
}: PortraitRevealProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const revealMaskId = `liquid-reveal-mask-${rawId}`;
  const rimGradId = `liquid-rim-grad-${rawId}`;
  const scanBeamGradId = `cyber-scan-grad-${rawId}`;
  const maskClipId = `portrait-mask-clip-${rawId}`;

  const [showFaceLayer, setShowFaceLayer] = useState(fullReveal);

  const svgRef = useRef<SVGSVGElement>(null);
  const liquidMaskPathRef = useRef<SVGPathElement>(null);
  const liquidRimOuterRef = useRef<SVGPathElement>(null);
  const liquidRimCoreRef = useRef<SVGPathElement>(null);
  const dropletMaskRefs = useRef<(SVGCircleElement | null)[]>([]);
  const dropletRimRefs = useRef<(SVGCircleElement | null)[]>([]);
  const scheduleLoopRef = useRef<() => void>(() => {});

  const touchMetaRef = useRef({
    downX: 0,
    downY: 0,
    moved: false,
    scrollCanceled: false,
  });

  const animState = useRef({
    targetX: 295,
    targetY: 205,
    headX: 295,
    headY: 205,
    vx: 0,
    vy: 0,
    velAngle: 0,
    smoothSpeed: 0,
    targetRadius: 0,
    currentRadius: 0,
    hovering: false,
    touchDragging: false,
    full: false,
    time: 0,
    droplets: Array.from({ length: DROPLET_COUNT }, (): DropletState => ({
      x: 295,
      y: 205,
      r: 0,
    })),
  });

  useEffect(() => {
    animState.current.full = fullReveal;
    if (fullReveal) {
      setShowFaceLayer(true);
      animState.current.targetRadius = 1220;
      scheduleLoopRef.current();
    } else if (!animState.current.hovering && !animState.current.touchDragging) {
      animState.current.targetRadius = 0;
      scheduleLoopRef.current();
    }
  }, [fullReveal]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      const s = animState.current;
      s.time += 0.045;

      const interacting = s.hovering || s.touchDragging;
      const radiusEase = s.full ? 0.085 : interacting ? 0.16 : 0.12;
      s.currentRadius += (s.targetRadius - s.currentRadius) * radiusEase;

      const prevX = s.headX;
      const prevY = s.headY;
      const headEase = prefersReducedMotion ? 1 : interacting ? 0.24 : 0.14;
      s.headX += (s.targetX - s.headX) * headEase;
      s.headY += (s.targetY - s.headY) * headEase;

      const rawVx = s.headX - prevX;
      const rawVy = s.headY - prevY;
      s.vx += (rawVx - s.vx) * 0.28;
      s.vy += (rawVy - s.vy) * 0.28;

      const instSpeed = Math.hypot(s.vx, s.vy);
      s.smoothSpeed += (instSpeed - s.smoothSpeed) * 0.2;
      if (instSpeed > 0.35) {
        s.velAngle = Math.atan2(s.vy, s.vx);
      }

      // Update trailing satellite droplets behind water puddle
      for (let d = 0; d < DROPLET_COUNT; d++) {
        const prevNode = d === 0 ? { x: s.headX, y: s.headY } : s.droplets[d - 1];
        const drop = s.droplets[d];
        const lag = Math.max(0.09, 0.22 - d * 0.035);
        drop.x += (prevNode.x - drop.x) * lag;
        drop.y += (prevNode.y - drop.y) * lag;

        const targetDropR =
          !s.full && interacting && s.currentRadius > 20
            ? Math.max(7, (24 - d * 4.5) * Math.min(1.35, 0.65 + s.smoothSpeed * 0.045))
            : 0;
        drop.r += (targetDropR - drop.r) * 0.16;

        const maskDot = dropletMaskRefs.current[d];
        const rimDot = dropletRimRefs.current[d];
        const showDrop = drop.r > 1.2 && !s.full;
        if (maskDot && rimDot) {
          const cxStr = drop.x.toFixed(1);
          const cyStr = drop.y.toFixed(1);
          const rStr = showDrop ? drop.r.toFixed(1) : "0";
          maskDot.setAttribute("cx", cxStr);
          maskDot.setAttribute("cy", cyStr);
          maskDot.setAttribute("r", rStr);

          rimDot.setAttribute("cx", cxStr);
          rimDot.setAttribute("cy", cyStr);
          rimDot.setAttribute("r", showDrop ? (drop.r + 1).toFixed(1) : "0");
          rimDot.setAttribute("opacity", showDrop ? "0.75" : "0");
        }
      }

      // Compute harmonic liquid water contour around current head point
      if (s.currentRadius > 0.4) {
        const edgeBlend = s.full
          ? Math.max(0, 1 - Math.max(0, s.currentRadius - 720) / 220)
          : 1;
        const speedWake = prefersReducedMotion ? 0 : Math.min(54, s.smoothSpeed * 2.2) * edgeBlend;
        const waveAmp = prefersReducedMotion
          ? 0
          : (s.full
              ? Math.min(38, 12 + s.currentRadius * 0.055)
              : Math.min(26, 10 + s.currentRadius * 0.075 + s.smoothSpeed * 0.45)) * edgeBlend;

        const pts: [number, number][] = [];
        for (let i = 0; i < SAMPLE_POINTS; i++) {
          const theta = (i / SAMPLE_POINTS) * Math.PI * 2;
          const dirDot = Math.cos(theta - s.velAngle);
          const wake = dirDot < 0 ? Math.abs(dirDot) * speedWake : dirDot * speedWake * 0.25;
          const wave =
            Math.sin(theta * 3 + s.time * 2.1) * waveAmp +
            Math.cos(theta * 5 - s.time * 2.8) * (waveAmp * 0.48) +
            Math.sin(theta * 7 + s.time * 3.5) * (waveAmp * 0.22);

          const r = Math.max(0, s.currentRadius + wake + wave);
          pts.push([s.headX + Math.cos(theta) * r, s.headY + Math.sin(theta) * r]);
        }

        const pathD = pointsToClosedSmoothPath(pts);
        liquidMaskPathRef.current?.setAttribute("d", pathD);

        const showRim = s.currentRadius > 6 && (!s.full || s.currentRadius < 1120);
        const rimOpacity = showRim
          ? (s.full ? Math.min(0.85, Math.max(0, (1120 - s.currentRadius) / 160)) : 0.85).toFixed(2)
          : "0";

        if (liquidRimOuterRef.current && liquidRimCoreRef.current) {
          liquidRimOuterRef.current.setAttribute("d", pathD);
          liquidRimCoreRef.current.setAttribute("d", pathD);
          liquidRimOuterRef.current.setAttribute("opacity", showRim ? (Number(rimOpacity) * 0.35).toFixed(2) : "0");
          liquidRimCoreRef.current.setAttribute("opacity", rimOpacity);
        }
      } else {
        liquidMaskPathRef.current?.setAttribute("d", "");
        liquidRimOuterRef.current?.setAttribute("opacity", "0");
        liquidRimCoreRef.current?.setAttribute("opacity", "0");
      }

      const settling =
        Math.abs(s.targetRadius - s.currentRadius) > 0.5 ||
        Math.abs(s.targetX - s.headX) > 0.5 ||
        Math.abs(s.targetY - s.headY) > 0.5 ||
        s.smoothSpeed > 0.25;

      const fullDone = s.full && s.currentRadius >= 1205;
      const keepGoing = (interacting && !prefersReducedMotion) || (settling && !fullDone);

      if (keepGoing) {
        rafId = requestAnimationFrame(tick);
      } else if (!s.full && !interacting && s.currentRadius <= 0.5) {
        s.currentRadius = 0;
        setShowFaceLayer(false);
      }
    };

    scheduleLoopRef.current = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (animState.current.full || animState.current.hovering || animState.current.touchDragging) {
      scheduleLoopRef.current();
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      scheduleLoopRef.current = () => {};
    };
  }, []);

  const mapToSvg = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    const x = Math.max(0, Math.min(620, ((clientX - rect.left) / rect.width) * 620));
    const y = Math.max(0, Math.min(1024, ((clientY - rect.top) / rect.height) * 1024));
    return { x, y };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const pt = mapToSvg(e.clientX, e.clientY);
    if (!pt) return;
    animState.current.targetX = pt.x;
    animState.current.targetY = pt.y;
    animState.current.headX = pt.x;
    animState.current.headY = pt.y;
    for (const d of animState.current.droplets) {
      d.x = pt.x;
      d.y = pt.y;
    }
    animState.current.hovering = true;
    setShowFaceLayer(true);
    if (!animState.current.full) {
      animState.current.targetRadius = 136;
    }
    scheduleLoopRef.current();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    const pt = mapToSvg(e.clientX, e.clientY);
    if (!pt) return;

    touchMetaRef.current = {
      downX: e.clientX,
      downY: e.clientY,
      moved: false,
      scrollCanceled: false,
    };

    animState.current.targetX = pt.x;
    animState.current.targetY = pt.y;
    if (animState.current.currentRadius < 4) {
      animState.current.headX = pt.x;
      animState.current.headY = pt.y;
      for (const d of animState.current.droplets) {
        d.x = pt.x;
        d.y = pt.y;
      }
    }
    animState.current.touchDragging = true;
    setShowFaceLayer(true);
    if (!animState.current.full) {
      animState.current.targetRadius = 148;
    }
    scheduleLoopRef.current();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      const pt = mapToSvg(e.clientX, e.clientY);
      if (!pt) return;
      animState.current.targetX = pt.x;
      animState.current.targetY = pt.y;
      animState.current.hovering = true;
      setShowFaceLayer(true);
      if (!animState.current.full) {
        animState.current.targetRadius = 136;
      }
      scheduleLoopRef.current();
      return;
    }

    if (!animState.current.touchDragging || touchMetaRef.current.scrollCanceled) return;
    const dx = Math.abs(e.clientX - touchMetaRef.current.downX);
    const dy = Math.abs(e.clientY - touchMetaRef.current.downY);
    if (dx > 10 || dy > 10) touchMetaRef.current.moved = true;

    const pt = mapToSvg(e.clientX, e.clientY);
    if (!pt) return;
    animState.current.targetX = pt.x;
    animState.current.targetY = pt.y;
    scheduleLoopRef.current();
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      animState.current.hovering = false;
      if (!animState.current.full) {
        animState.current.targetRadius = 0;
      }
      scheduleLoopRef.current();
      return;
    }

    const wasTap =
      e.type === "pointerup" && !touchMetaRef.current.moved && !touchMetaRef.current.scrollCanceled;
    animState.current.touchDragging = false;

    if (wasTap && onToggleReveal) {
      onToggleReveal();
      return;
    }

    if (!animState.current.full) {
      animState.current.targetRadius = 0;
    }
    scheduleLoopRef.current();
  };

  return (
    <div
      onPointerEnter={handlePointerEnter}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerLeave={handlePointerUpOrCancel}
      onPointerCancel={(e) => {
        touchMetaRef.current.scrollCanceled = true;
        handlePointerUpOrCancel(e);
      }}
      className="relative h-[68svh] min-h-[440px] max-h-[640px] w-auto aspect-[620/1024] touch-pan-y select-none cursor-crosshair sm:h-[75svh] sm:max-h-[720px] lg:h-[min(82vh,690px)] lg:max-h-none"
      aria-label="Interactive masked portrait of Mohammad Ayaan Ali — hover or touch to reveal face in liquid water"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 620 1024"
        className="h-full w-full overflow-visible lg:drop-shadow-[0_22px_40px_rgba(20,20,19,0.16)]"
        role="img"
        aria-label="Mohammad Ayaan Ali cyber-masked portrait with liquid water face reveal"
      >
        <defs>
          <mask id={revealMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="620" height="1024">
            <rect x="0" y="0" width="620" height="1024" fill="black" />
            <path ref={liquidMaskPathRef} d="" fill="white" />
            {Array.from({ length: DROPLET_COUNT }).map((_, i) => (
              <circle
                key={`dm-${i}`}
                ref={(el) => {
                  dropletMaskRefs.current[i] = el;
                }}
                cx="295"
                cy="205"
                r="0"
                fill="white"
              />
            ))}
          </mask>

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
          href="/images/ayaan-mask.png"
          x="0"
          y="0"
          width="620"
          height="1024"
          preserveAspectRatio="xMidYMax meet"
        />

        {/* Revealed Real Face clipped through 60fps organic water wave contour */}
        {showFaceLayer && (
          <>
            <image
              href="/images/ayaan-face.png"
              x="0"
              y="0"
              width="620"
              height="1024"
              preserveAspectRatio="xMidYMax meet"
              mask={`url(#${revealMaskId})`}
            />

            {/* Luminous Water Surface Meniscus Rim (outer halo + crisp cyan-white crest) */}
            <path
              ref={liquidRimOuterRef}
              d=""
              fill="none"
              stroke="#38BDF8"
              strokeWidth="11"
              strokeLinejoin="round"
              opacity="0"
              pointerEvents="none"
            />
            <path
              ref={liquidRimCoreRef}
              d=""
              fill="none"
              stroke={`url(#${rimGradId})`}
              strokeWidth="3.2"
              strokeLinejoin="round"
              opacity="0"
              pointerEvents="none"
            />
            {Array.from({ length: DROPLET_COUNT }).map((_, i) => (
              <circle
                key={`dr-${i}`}
                ref={(el) => {
                  dropletRimRefs.current[i] = el;
                }}
                cx="295"
                cy="205"
                r="0"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2"
                opacity="0"
                pointerEvents="none"
              />
            ))}
          </>
        )}

        {/* Opening Biometric Cyber-Visor Laser Sweep & Target Lock Reticle */}
        {active && (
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
