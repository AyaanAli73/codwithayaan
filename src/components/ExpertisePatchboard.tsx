"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Cpu, RefreshCw, X } from "lucide-react";
import { BuildMode, STACK_MODULES, StackColumn, StackModule } from "@/data/portfolio";
import { useInViewport, useViewportLayout } from "@/hooks/useViewportOptimize";
import ScrollReveal from "./ScrollReveal";

const BUILD_MODES: { id: BuildMode; label: string; color: string }[] = [
  { id: "all", label: "All Systems (13)", color: "#141413" },
  { id: "3d", label: "3D & WebGL", color: "#F6B93B" },
  { id: "realtime", label: "Real-Time Apps", color: "#F05D3B" },
  { id: "cloud", label: "AI & Cloud", color: "#1D9A6C" },
];

const COLUMNS: { id: StackColumn; label: string; num: string }[] = [
  { id: "interface", label: "Interface & 3D", num: "01" },
  { id: "runtime", label: "Runtime & Data", num: "02" },
  { id: "infra", label: "Cloud & Craft", num: "03" },
];

interface BallLayout {
  short: string;
  size: number;
  xPct: number;
  yPct: number;
  dur: string;
  delay: string;
  lightText?: boolean;
}

const MOBILE_BALLS: Record<string, BallLayout> = {
  nextjs: { short: "Next.js", size: 74, xPct: 20, yPct: 13, dur: "5.4s", delay: "0s", lightText: true },
  react: { short: "React 19", size: 72, xPct: 52, yPct: 12, dur: "6.2s", delay: "-1.2s", lightText: true },
  typescript: { short: "TS", size: 66, xPct: 83, yPct: 15, dur: "5.8s", delay: "-2.4s", lightText: true },
  tailwind: { short: "Tailwind", size: 64, xPct: 16, yPct: 33, dur: "6.5s", delay: "-0.7s", lightText: true },
  threejs: { short: "Three.js", size: 70, xPct: 49, yPct: 32, dur: "5.1s", delay: "-3.1s", lightText: false },
  node: { short: "Node.js", size: 68, xPct: 82, yPct: 35, dur: "6.8s", delay: "-1.8s", lightText: true },
  python: { short: "FastAPI", size: 70, xPct: 22, yPct: 53, dur: "5.6s", delay: "-2.7s", lightText: true },
  postgres: { short: "Postgres", size: 70, xPct: 55, yPct: 52, dur: "6.4s", delay: "-0.4s", lightText: true },
  redis: { short: "Redis", size: 64, xPct: 85, yPct: 56, dur: "5.3s", delay: "-3.5s", lightText: true },
  git: { short: "Git CI", size: 64, xPct: 18, yPct: 74, dur: "6.9s", delay: "-1.1s", lightText: true },
  docker: { short: "Docker", size: 64, xPct: 52, yPct: 72, dur: "5.7s", delay: "-2.2s", lightText: true },
  vercel: { short: "Vercel", size: 64, xPct: 82, yPct: 79, dur: "6.1s", delay: "-0.9s", lightText: true },
  perf: { short: "Perf", size: 62, xPct: 36, yPct: 89, dur: "5.2s", delay: "-2.9s", lightText: false },
};

interface Cable {
  id: string;
  from: string;
  to: string;
  d: string;
  color: string;
}

/**
 * Unique Interactive Engineering Patchboard for 02 / Technical Expertise:
 * - Mobile (< md): Self-contained Floating Skill Balls Arena (zero side scroll,
 *   zero tall list). Tapping any floating ball morph-opens an in-stage inspector
 *   card with a mini dial gauge, wired skill jumps, and production proofs.
 * - Desktop (md+): 3-column hardware matrix wired by live DOM-measured SVG patch
 *   cables side-by-side with the Bauhaus metrology readout.
 */
export default function ExpertisePatchboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewport(sectionRef, "200px", false);
  const layout = useViewportLayout(768);

  const [activeId, setActiveId] = useState<string>("nextjs");
  const [buildMode, setBuildMode] = useState<BuildMode>("all");
  const [mobileInspectedId, setMobileInspectedId] = useState<string | null>(null);
  const [cables, setCables] = useState<Cable[]>([]);

  const boardRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeModule: StackModule = useMemo(
    () => STACK_MODULES.find((m) => m.id === activeId) ?? STACK_MODULES[0],
    [activeId]
  );

  const mobileInspectedModule: StackModule | null = useMemo(
    () =>
      mobileInspectedId
        ? STACK_MODULES.find((m) => m.id === mobileInspectedId) ?? null
        : null,
    [mobileInspectedId]
  );

  const connectedSet = useMemo(() => {
    const s = new Set<string>([activeModule.id]);
    activeModule.connectsTo.forEach((cid) => s.add(cid));
    return s;
  }, [activeModule]);

  const mobileConnections = useMemo(() => {
    const pairs: { id: string; x1: number; y1: number; x2: number; y2: number; from: string; to: string }[] = [];
    const seen = new Set<string>();
    for (const mod of STACK_MODULES) {
      const b1 = MOBILE_BALLS[mod.id];
      if (!b1) continue;
      for (const tid of mod.connectsTo) {
        const key = [mod.id, tid].sort().join("--");
        if (seen.has(key)) continue;
        seen.add(key);
        const b2 = MOBILE_BALLS[tid];
        if (!b2) continue;
        pairs.push({
          id: key,
          x1: b1.xPct,
          y1: b1.yPct,
          x2: b2.xPct,
          y2: b2.yPct,
          from: mod.id,
          to: tid,
        });
      }
    }
    return pairs;
  }, []);

  const computeCables = useCallback(() => {
    const board = boardRef.current;
    if (!board) return;
    const br = board.getBoundingClientRect();
    if (br.width === 0 || br.height === 0) return;

    const nextCables: Cable[] = [];
    const seenPairs = new Set<string>();

    for (const mod of STACK_MODULES) {
      const elA = nodeRefs.current[mod.id];
      if (!elA) continue;
      const ra = elA.getBoundingClientRect();
      const ax = ra.left - br.left + ra.width * 0.5;
      const ay = ra.top - br.top + ra.height * 0.5;

      for (const targetId of mod.connectsTo) {
        const pairKey = [mod.id, targetId].sort().join("--");
        if (seenPairs.has(pairKey)) continue;
        seenPairs.add(pairKey);

        const elB = nodeRefs.current[targetId];
        if (!elB) continue;
        const rb = elB.getBoundingClientRect();
        const bx = rb.left - br.left + rb.width * 0.5;
        const by = rb.top - br.top + rb.height * 0.5;

        const dx = bx - ax;
        let c1x: number;
        let c2x: number;
        if (Math.abs(dx) < 30) {
          const arcDir = ax > br.width * 0.6 ? -64 : 64;
          c1x = ax + arcDir;
          c2x = bx + arcDir;
        } else {
          c1x = ax + dx * 0.5;
          c2x = bx - dx * 0.5;
        }
        const d = `M ${ax.toFixed(1)} ${ay.toFixed(1)} C ${c1x.toFixed(1)} ${ay.toFixed(1)}, ${c2x.toFixed(1)} ${by.toFixed(1)}, ${bx.toFixed(1)} ${by.toFixed(1)}`;

        nextCables.push({
          id: pairKey,
          from: mod.id,
          to: targetId,
          d,
          color: mod.accent,
        });
      }
    }

    setCables(nextCables);
  }, []);

  useLayoutEffect(() => {
    if (layout === "mobile") return;
    computeCables();
  }, [computeCables, buildMode, layout, inView]);

  useEffect(() => {
    if (layout === "mobile") return;
    const board = boardRef.current;
    if (!board) return;
    const ro = new ResizeObserver(() => computeCables());
    ro.observe(board);
    window.addEventListener("resize", computeCables);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", computeCables);
    };
  }, [computeCables, layout]);

  const handleModeSelect = (mode: BuildMode) => {
    setBuildMode(mode);
    if (mode !== "all" && !activeModule.modes.includes(mode)) {
      const firstMatch = STACK_MODULES.find((m) => m.modes.includes(mode));
      if (firstMatch) {
        setActiveId(firstMatch.id);
        if (mobileInspectedId) setMobileInspectedId(firstMatch.id);
      }
    }
  };

  const handleStep = (delta: number, syncMobileModal = false) => {
    const pool =
      buildMode === "all"
        ? STACK_MODULES
        : STACK_MODULES.filter((m) => m.modes.includes(buildMode));
    const currentRef = syncMobileModal && mobileInspectedId ? mobileInspectedId : activeId;
    const idx = pool.findIndex((m) => m.id === currentRef);
    const next = pool[(idx + delta + pool.length) % pool.length] ?? STACK_MODULES[0];
    setActiveId(next.id);
    if (syncMobileModal) setMobileInspectedId(next.id);
  };

  const renderDialValues = (mod: StackModule) => {
    const angle = -90 + (mod.mastery / 100) * 180;
    const r = 56;
    const circ = Math.PI * r;
    const prog = (mod.mastery / 100) * circ;
    return { angle, circ, prog };
  };

  const desktopDial = renderDialValues(activeModule);
  const mobileDial = mobileInspectedModule ? renderDialValues(mobileInspectedModule) : null;

  return (
    <section
      ref={sectionRef}
      id="expertise"
      data-paused={!inView ? "true" : "false"}
      className="cv-auto border-b border-[#DCE3EE] bg-[#EBF0F7]/75 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* HEADER + ARCHITECTURE MODE SWITCHER */}
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-5 border-b-[1.5px] border-[#141413] pb-6 sm:pb-8 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rotate-45 bg-[#2B59FF]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-[#57544D] uppercase">
                  Skills &amp; Stack
                </span>
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#141413] sm:text-5xl">
                How every layer wires together.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Architecture build modes">
              {BUILD_MODES.map((m) => {
                const active = buildMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleModeSelect(m.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold sm:px-4 sm:py-2 ${
                      active ? "btn-studio-primary" : "liquid-glass-chip text-[#57544D]"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: m.color }}
                    />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* MOBILE FLOATING SKILL BALLS ARENA (< md ONLY — ZERO SCROLL, NO HORIZONTAL CAROUSEL) */}
        {layout !== "desktop" && (
        <ScrollReveal delayMs={100} variant="scale" className="mt-8 md:hidden">
          <div className="relative h-[440px] w-full overflow-hidden rounded-3xl border-2 border-[#141413] bg-[#F5F7FB] shadow-[6px_6px_0_#141413]">
            {/* Drafting Grid + Subtle Radar Rings */}
            <div className="pointer-events-none absolute inset-0 bg-drafting-grid opacity-80" />
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <circle cx="50" cy="50" r="24" fill="none" stroke="#141413" strokeOpacity="0.06" strokeWidth="0.4" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="#141413" strokeOpacity="0.06" strokeWidth="0.4" strokeDasharray="1.5 1.5" />

              {mobileConnections.map((line) => {
                const highlight =
                  line.from === activeModule.id || line.to === activeModule.id;
                return (
                  <line
                    key={line.id}
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    stroke={highlight ? activeModule.accent : "#141413"}
                    strokeOpacity={highlight ? 0.55 : 0.08}
                    strokeWidth={highlight ? 0.65 : 0.3}
                    strokeDasharray={highlight ? "1.6 1.6" : undefined}
                  />
                );
              })}
            </svg>

            {/* Top Arena Status Header */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-3 font-mono-tech text-[10px] font-bold text-[#57544D] uppercase">
              <span>TAP ANY BALL TO OPEN</span>
              <span>{STACK_MODULES.length} MODULES</span>
            </div>

            {/* 13 Floating Skill Balls */}
            <div className="relative h-[395px] w-full">
              {STACK_MODULES.map((mod) => {
                const ball = MOBILE_BALLS[mod.id];
                if (!ball) return null;
                const inMode = buildMode === "all" || mod.modes.includes(buildMode);
                const isSelected = mod.id === activeModule.id;

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      setActiveId(mod.id);
                      setMobileInspectedId(mod.id);
                    }}
                    style={
                      {
                        left: `${ball.xPct}%`,
                        top: `${ball.yPct}%`,
                        width: `${ball.size}px`,
                        height: `${ball.size}px`,
                        backgroundColor: inMode ? mod.accent : "#FFFFFF",
                        color: inMode
                          ? ball.lightText
                            ? "#FFFFFF"
                            : "#141413"
                          : "#57544D",
                        "--float-dur": ball.dur,
                        "--float-delay": ball.delay,
                      } as React.CSSProperties
                    }
                    className={`animate-float-orb absolute flex flex-col items-center justify-center rounded-full border-2 border-[#141413] text-center shadow-[3px_3px_0_#141413] transition-[opacity,filter,box-shadow] duration-300 active:scale-90 ${
                      isSelected ? "z-20 ring-2 ring-[#141413] ring-offset-2 ring-offset-[#F5F7FB]" : "z-10"
                    } ${inMode ? "opacity-100" : "opacity-30 grayscale"}`}
                  >
                    <span className="px-1 font-display text-[11px] font-extrabold leading-tight tracking-tight">
                      {ball.short}
                    </span>
                    <span className="mt-0.5 font-mono-tech text-[9px] font-semibold opacity-85">
                      {mod.mastery}%
                    </span>
                  </button>
                );
              })}
            </div>

            {/* IN-STAGE MORPHING INSPECTOR CARD (Only mounted when inspecting a skill so zero idle blur layer hurts scroll FPS) */}
            {mobileInspectedModule && mobileDial && (
              <div
                className="animate-stage-enter absolute inset-0 z-30 flex items-center justify-center bg-[#141413]/30 p-3 backdrop-blur-[2px]"
                onClick={() => setMobileInspectedId(null)}
              >
                <div
                  key={mobileInspectedModule.id}
                  onClick={(e) => e.stopPropagation()}
                  className="animate-pop-card flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#141413] bg-[#FFFFFF] p-4 shadow-[6px_6px_0_#141413]"
                >
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-[#DCE3EE] pb-2.5">
                    <div className="inline-flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full border border-[#141413]"
                        style={{ backgroundColor: mobileInspectedModule.accent }}
                      />
                      <span className="text-xs font-bold text-[#141413]">
                        {mobileInspectedModule.tier} · {mobileInspectedModule.experience}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStep(-1, true)}
                        aria-label="Previous skill"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#141413] bg-[#F5F7FB]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStep(1, true)}
                        aria-label="Next skill"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#141413] bg-[#F5F7FB]"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setMobileInspectedId(null)}
                        aria-label="Close skill detail"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#141413] bg-[#141413] text-[#F5F7FB]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Middle: Mini Dial Gauge + Title + Description */}
                  <div className="my-auto space-y-3 py-2">
                    <div className="flex items-center gap-3.5">
                      <div className="flex shrink-0 flex-col items-center rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] px-2.5 py-2">
                        <svg viewBox="0 0 160 95" className="h-14 w-24 overflow-visible" aria-hidden="true">
                          <path
                            d="M 24 80 A 56 56 0 0 1 136 80"
                            fill="none"
                            stroke="#DCE3EE"
                            strokeWidth="12"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 24 80 A 56 56 0 0 1 136 80"
                            fill="none"
                            stroke={mobileInspectedModule.accent}
                            strokeWidth="12"
                            strokeLinecap="round"
                            strokeDasharray={`${mobileDial.prog.toFixed(1)} ${mobileDial.circ.toFixed(1)}`}
                          />
                          <g transform={`translate(80 80) rotate(${mobileDial.angle})`}>
                            <line x1="0" y1="0" x2="0" y2="-46" stroke="#141413" strokeWidth="3" strokeLinecap="round" />
                            <circle r="6" fill="#141413" />
                            <circle r="2.5" fill="#F6B93B" />
                          </g>
                        </svg>
                        <span className="-mt-1 font-mono-tech text-[11px] font-bold text-[#141413]">
                          {mobileInspectedModule.mastery}/100 · {mobileInspectedModule.tier}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-extrabold leading-tight text-[#141413]">
                          {mobileInspectedModule.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#57544D]">
                          {mobileInspectedModule.detail}
                        </p>
                      </div>
                    </div>

                    {/* Connected Balls Quick Jump */}
                    <div>
                      <div className="mb-1.5 font-mono-tech text-[10px] font-bold tracking-wider text-[#57544D] uppercase">
                        Jump to Connected Ball
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {mobileInspectedModule.connectsTo.map((cid) => {
                          const target = STACK_MODULES.find((m) => m.id === cid);
                          if (!target) return null;
                          return (
                            <button
                              key={cid}
                              type="button"
                              onClick={() => {
                                setActiveId(cid);
                                setMobileInspectedId(cid);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#141413] bg-[#F5F7FB] px-2.5 py-1 text-[11px] font-semibold text-[#141413]"
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: target.accent }}
                              />
                              <span>{target.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Bottom: Shipped In */}
                  <div className="border-t border-[#DCE3EE] pt-2.5">
                    <div className="mb-1.5 font-mono-tech text-[9.5px] font-bold tracking-wider text-[#57544D] uppercase">
                      Shipped In
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {mobileInspectedModule.usedIn.map((proj) => (
                        <a
                          key={proj}
                          href="#work"
                          onClick={() => setMobileInspectedId(null)}
                          className="rounded-md bg-[#141413] px-2 py-1 font-mono-tech text-[10px] font-medium text-[#F5F7FB]"
                        >
                          {proj}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
        )}

        {/* DESKTOP / TABLET DUAL-PANE SIGNAL PATCHBOARD + METROLOGY READOUT (md+) */}
        {layout !== "mobile" && (
        <ScrollReveal delayMs={120} className="mt-10 hidden md:grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT 8 COLS: INTERACTIVE SIGNAL PATCHBOARD */}
          <div
            ref={boardRef}
            className="relative overflow-hidden rounded-3xl border-2 border-[#141413] bg-[#F5F7FB] p-7 shadow-[8px_8px_0_#141413] lg:col-span-8"
          >
            <div className="pointer-events-none absolute inset-0 bg-drafting-grid opacity-75" />

            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            >
              {cables.map((cable) => {
                const isActive =
                  cable.from === activeModule.id || cable.to === activeModule.id;
                return (
                  <path
                    key={cable.id}
                    d={cable.d}
                    fill="none"
                    stroke={isActive ? activeModule.accent : "#141413"}
                    strokeOpacity={isActive ? 0.85 : 0.08}
                    strokeWidth={isActive ? 2.6 : 1.2}
                    strokeDasharray={isActive ? "8 8" : undefined}
                    className={isActive ? "animate-signal-flow" : undefined}
                  />
                );
              })}
            </svg>

            <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#141413]/15 pb-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#141413]">
                <Cpu className="h-4 w-4 text-[#2B59FF]" />
                <span>Architecture Map · Select any tool</span>
              </div>
              <span className="text-xs font-medium text-[#57544D]">
                {activeModule.connectsTo.length} connected tools
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-4 xl:gap-5">
              {COLUMNS.map((col) => {
                const colModules = STACK_MODULES.filter((m) => m.column === col.id);
                return (
                  <div key={col.id} className="space-y-3">
                    <div className="flex items-center justify-between border-b border-[#141413]/15 pb-1.5">
                      <span className="text-[11px] font-bold tracking-wider text-[#57544D] uppercase">
                        {col.label}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {colModules.map((mod) => {
                        const isSelected = mod.id === activeModule.id;
                        const isConnected = connectedSet.has(mod.id);
                        const inMode =
                          buildMode === "all" || mod.modes.includes(buildMode);

                        return (
                          <button
                            key={mod.id}
                            ref={(el) => {
                              nodeRefs.current[mod.id] = el;
                            }}
                            type="button"
                            onClick={() => setActiveId(mod.id)}
                            onPointerEnter={(e) => {
                              if (e.pointerType === "mouse") {
                                setActiveId(mod.id);
                              }
                            }}
                            className={`group relative flex w-full items-center justify-between gap-2 rounded-xl border-[1.5px] px-2.5 py-2 text-left transition-all duration-200 xl:px-3 xl:py-2.5 ${
                              isSelected
                                ? "border-[#141413] bg-[#141413] text-[#F5F7FB] shadow-[3px_3px_0_#F05D3B] -translate-y-0.5"
                                : isConnected && inMode
                                ? "border-[#141413] bg-[#FFFFFF] text-[#141413] shadow-[2px_2px_0_#141413]"
                                : inMode
                                ? "border-[#141413]/20 bg-[#FFFFFF]/80 text-[#141413]/75 hover:border-[#141413] hover:bg-[#FFFFFF]"
                                : "border-[#141413]/10 bg-[#FFFFFF]/40 text-[#57544D]/45 opacity-45"
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className="h-3 w-3 shrink-0 rounded-full border border-[#141413] transition-transform group-hover:scale-110"
                                style={{
                                  backgroundColor: isSelected
                                    ? "#F6B93B"
                                    : isConnected
                                    ? mod.accent
                                    : "#DCE3EE",
                                }}
                              />
                              <div className="min-w-0">
                                <div className="truncate text-xs font-bold tracking-tight xl:text-sm">
                                  {mod.name}
                                </div>
                                <div
                                  className={`truncate text-[11px] ${
                                    isSelected ? "text-[#F5F7FB]/75" : "text-[#57544D]"
                                  }`}
                                >
                                  {mod.experience}
                                </div>
                              </div>
                            </div>

                            {isSelected && (
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#F6B93B]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT 4 COLS: BAUHAUS METROLOGY READOUT CONSOLE */}
          <aside className="flex flex-col justify-between rounded-3xl border-2 border-[#141413] bg-[#FFFFFF] p-6 shadow-[8px_8px_0_#141413] lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-[#DCE3EE] pb-3.5">
                <div className="inline-flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-sm border border-[#141413]"
                    style={{ backgroundColor: activeModule.accent }}
                  />
                  <span className="text-xs font-bold tracking-wide text-[#141413] uppercase">
                    {activeModule.tier}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  className="liquid-glass-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#141413]"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Next</span>
                </button>
              </div>

              <div className="my-5 flex flex-col items-center rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-5">
                <svg viewBox="0 0 160 95" className="h-28 w-44 overflow-visible" aria-hidden="true">
                  <path
                    d="M 24 80 A 56 56 0 0 1 136 80"
                    fill="none"
                    stroke="#DCE3EE"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 24 80 A 56 56 0 0 1 136 80"
                    fill="none"
                    stroke={activeModule.accent}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${desktopDial.prog.toFixed(1)} ${desktopDial.circ.toFixed(1)}`}
                    className="transition-all duration-500 ease-out"
                  />
                  <g
                    transform={`translate(80 80) rotate(${desktopDial.angle})`}
                    className="transition-transform duration-500 ease-out"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="-46"
                      stroke="#141413"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <circle r="6" fill="#141413" />
                    <circle r="2.5" fill="#F6B93B" />
                  </g>
                </svg>

                <div className="-mt-1 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-extrabold text-[#141413]">
                    {activeModule.mastery}
                  </span>
                  <span className="text-xs font-medium text-[#57544D]">
                    / 100 proficiency
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#141413]">
                    {activeModule.name}
                  </h3>
                  <span className="font-mono-tech text-xs font-medium text-[#57544D]">
                    Experience: {activeModule.experience}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#57544D]">
                  {activeModule.detail}
                </p>

                <div className="pt-1.5">
                  <div className="mb-2 font-mono-tech text-[10px] font-bold tracking-wider text-[#57544D] uppercase">
                    Wires Directly With
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeModule.connectsTo.map((cid) => {
                      const target = STACK_MODULES.find((m) => m.id === cid);
                      if (!target) return null;
                      return (
                        <button
                          key={cid}
                          type="button"
                          onClick={() => setActiveId(cid)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#141413]/25 bg-[#F5F7FB] px-2.5 py-1 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#F6B93B]"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: target.accent }}
                          />
                          <span>{target.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-[#DCE3EE] pt-4">
              <div className="mb-2 font-mono-tech text-[10px] font-bold tracking-wider text-[#57544D] uppercase">
                Shipped In Production
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeModule.usedIn.map((proj) => (
                  <a
                    key={proj}
                    href="#work"
                    className="rounded-md border border-[#141413] bg-[#141413] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#F5F7FB] transition-colors hover:bg-[#2B59FF]"
                  >
                    {proj}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </ScrollReveal>
        )}
      </div>
    </section>
  );
}
