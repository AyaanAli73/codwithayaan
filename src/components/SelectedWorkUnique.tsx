"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Globe, Layers } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { useInViewport, useViewportLayout } from "@/hooks/useViewportOptimize";
import ProjectArtwork from "./ProjectArtwork";
import ScrollReveal from "./ScrollReveal";

const CATEGORIES = [
  "All",
  "Simulators & 3D",
  "Full Stack & Systems",
  "Business & SaaS",
] as const;

/**
 * Architectural Exhibition Folio showcase for 01 / Selected Work:
 * - Mobile (< lg): Interactive 3D Stacked Card Deck with back-peeking layers,
 *   touch swipe left/right navigation, quick numbered index pills, and Overview/Specs switch.
 * - Desktop (lg+): Interactive numbered spine ledger (left) + sticky live Exhibition Stage
 *   with animated 2D schematics, Overview/Architecture mode switch, real metrics strip,
 *   and keyed entrance transitions.
 */
export default function SelectedWorkUnique() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewport(sectionRef, "200px", false);
  const layout = useViewportLayout(1024);

  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [detailTab, setDetailTab] = useState<"overview" | "architecture">("overview");
  const touchStartX = useRef<number | null>(null);

  const visibleProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const activeIndex = Math.max(
    0,
    visibleProjects.findIndex((p) => p.id === activeId)
  );
  const activeProject = visibleProjects[activeIndex] ?? visibleProjects[0];
  const nextProject1 =
    visibleProjects.length > 1
      ? visibleProjects[(activeIndex + 1) % visibleProjects.length]
      : null;
  const nextProject2 =
    visibleProjects.length > 2
      ? visibleProjects[(activeIndex + 2) % visibleProjects.length]
      : null;

  const handleCategoryChange = (category: (typeof CATEGORIES)[number]) => {
    setSelectedCategory(category);
    const nextList =
      category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category);
    if (nextList.length > 0 && !nextList.some((p) => p.id === activeId)) {
      setActiveId(nextList[0].id);
    }
  };

  const stepProject = (delta: number) => {
    if (visibleProjects.length === 0) return;
    const nextIdx = (activeIndex + delta + visibleProjects.length) % visibleProjects.length;
    setActiveId(visibleProjects[nextIdx].id);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 42) {
      stepProject(deltaX < 0 ? 1 : -1);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      data-paused={!inView ? "true" : "false"}
      className="cv-auto border-b border-[#DCE3EE] bg-[#F5F7FB] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* SECTION HEADER */}
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-5 border-b-[1.5px] border-[#141413] pb-6 sm:pb-8 md:flex-row md:items-end">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F05D3B]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-[#57544D] uppercase">
                  Selected Work
                </span>
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#141413] sm:text-5xl">
                Built like systems, not templates.
              </h2>
            </div>

            {/* Crisp Tactile Category Switcher */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(category)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold sm:px-4 sm:py-2 ${
                      active ? "btn-studio-primary" : "liquid-glass-chip text-[#57544D]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* MOBILE UNIQUE 3D STACKED EXHIBITION CARD DECK (< lg) */}
        {layout !== "desktop" && (
        <ScrollReveal delayMs={100} variant="scale" className="mt-7 lg:hidden">
          {/* Quick Index Selector + Swipe Controls */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {visibleProjects.map((p, idx) => {
                const isCurr = p.id === activeProject.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveId(p.id)}
                    aria-label={`View project ${p.title}`}
                    className={`flex h-7 min-w-7 items-center justify-center rounded-full px-2 font-mono-tech text-[10px] font-bold ${
                      isCurr
                        ? "btn-studio-primary scale-105"
                        : "liquid-glass-chip text-[#141413]/80"
                    }`}
                  >
                    <span
                      className="mr-1 inline-block h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: p.accent }}
                    />
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => stepProject(-1)}
                aria-label="Previous project"
                className="btn-studio-circle flex h-8 w-8 items-center justify-center rounded-full"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepProject(1)}
                aria-label="Next project"
                className="btn-studio-primary flex h-8 w-8 items-center justify-center rounded-full"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 3D Layered Physical Card Stack (Swipe left/right) */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative pb-6 pt-1"
          >
            {/* Back Card +2 */}
            {nextProject2 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-3 bottom-1 z-0 rounded-3xl border-2 border-[#141413] bg-[#EBF0F7] translate-y-3 rotate-[2deg]"
                style={{ borderColor: "#141413" }}
              >
                <div
                  className="h-3 w-full rounded-t-[22px] border-b border-[#141413]"
                  style={{ backgroundColor: nextProject2.accent }}
                />
              </div>
            )}

            {/* Back Card +1 */}
            {nextProject1 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-1 top-2 bottom-3 z-10 rounded-3xl border-2 border-[#141413] bg-[#F5F7FB] translate-y-1.5 -rotate-[1.6deg]"
              >
                <div
                  className="h-3 w-full rounded-t-[22px] border-b border-[#141413]"
                  style={{ backgroundColor: nextProject1.accent }}
                />
              </div>
            )}

            {/* Active Front Exhibition Card */}
            <article
              key={activeProject.id}
              className="animate-deck-flip relative z-20 overflow-hidden rounded-3xl border-2 border-[#141413] bg-[#FFFFFF] shadow-[6px_6px_0_#141413]"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between border-b-[1.5px] border-[#141413] bg-[#EBF0F7] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-[#141413]"
                    style={{ backgroundColor: activeProject.accent }}
                  />
                  <span className="text-xs font-semibold text-[#141413]">
                    {activeIndex + 1} of {visibleProjects.length}
                  </span>
                </div>

                {/* Overview vs Specs Liquid Glass Switcher */}
                <div className="liquid-glass-bar inline-flex items-center rounded-full p-0.5">
                  <button
                    type="button"
                    onClick={() => setDetailTab("overview")}
                    className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold transition-colors ${
                      detailTab === "overview" ? "btn-studio-primary" : "text-[#57544D]"
                    }`}
                  >
                    Brief
                  </button>
                  <button
                    type="button"
                    onClick={() => setDetailTab("architecture")}
                    className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold transition-colors ${
                      detailTab === "architecture" ? "btn-studio-primary" : "text-[#57544D]"
                    }`}
                  >
                    Specs
                  </button>
                </div>
              </div>

              {/* Animated 2D Artwork */}
              <ProjectArtwork
                projectId={activeProject.id}
                accent={activeProject.accent}
                highlight={activeProject.highlight}
              />

              {/* Body */}
              <div className="space-y-4 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#141413]">
                      {activeProject.title}
                    </h3>
                    <p className="text-xs font-medium text-[#57544D]">
                      {activeProject.subtitle}
                    </p>
                  </div>
                  <span className="rounded-md border border-[#141413]/25 bg-[#F5F7FB] px-2 py-0.5 font-mono-tech text-[11px] font-bold text-[#141413]">
                    {activeProject.year}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {activeProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] px-2 py-2 text-center"
                    >
                      <div className="font-mono-tech text-[9px] text-[#57544D] uppercase">
                        {m.label}
                      </div>
                      <div className="mt-0.5 font-display text-xs font-extrabold text-[#141413]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-[#57544D]">
                  {detailTab === "overview"
                    ? activeProject.summary
                    : activeProject.architecture}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#141413]/20 bg-[#F5F7FB] px-2.5 py-1 font-mono-tech text-[10.5px] text-[#141413]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(activeProject.githubUrl || activeProject.liveUrl) && (
                  <div className="flex flex-wrap gap-2.5 border-t border-[#DCE3EE] pt-3.5">
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-studio-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold"
                      >
                        <Github className="h-3.5 w-3.5 text-[#0b1220]" />
                        <span>Source Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-studio-outline inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold"
                      >
                        <Globe className="h-3.5 w-3.5 text-[#2B59FF]" />
                        <span>Live App</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          </div>
        </ScrollReveal>
        )}

        {/* DESKTOP EXHIBITION SPLIT STAGE: LEFT SPINE LEDGER + RIGHT STICKY VIEWPORT (lg+) */}
        {layout !== "mobile" && (
        <ScrollReveal delayMs={120} className="mt-10 hidden lg:grid grid-cols-12 items-start gap-8">
          {/* LEFT: INTERACTIVE PROJECT SPINES */}
          <div className="col-span-5 divide-y-[1.5px] divide-[#141413]/15 border-y-[1.5px] border-[#141413]">
            {visibleProjects.map((project, idx) => {
              const isSelected = activeProject.id === project.id;

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") {
                      setActiveId(project.id);
                    }
                  }}
                  className={`group flex w-full items-center justify-between gap-4 px-4 py-5 text-left transition-all duration-200 ${
                    isSelected
                      ? "bg-[#141413] text-[#F5F7FB] pl-5"
                      : "bg-transparent text-[#141413] hover:bg-[#EBF0F7] hover:pl-5"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-[#141413] font-mono-tech text-xs font-bold transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: isSelected ? project.accent : "#FFFFFF",
                        color: isSelected ? "#FFFFFF" : "#141413",
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <div className="truncate font-display text-xl font-bold tracking-tight">
                        {project.title}
                      </div>
                      <p
                        className={`truncate text-xs ${
                          isSelected ? "text-[#F5F7FB]/75" : "text-[#57544D]"
                        }`}
                      >
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`font-mono-tech text-[11px] ${
                        isSelected ? "text-[#F6B93B]" : "text-[#57544D]"
                      }`}
                    >
                      {project.year}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform ${
                        isSelected
                          ? "translate-x-0.5 text-[#F6B93B]"
                          : "text-[#57544D] group-hover:translate-x-1"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: STICKY LIVE EXHIBITION FOLIO STAGE */}
          <div className="col-span-7 sticky top-24">
            <article className="overflow-hidden rounded-3xl border-2 border-[#141413] bg-[#FFFFFF] shadow-[8px_8px_0_#141413]">
              <div className="flex items-center justify-between border-b-[1.5px] border-[#141413] bg-[#EBF0F7] px-6 py-3.5">
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full border border-[#141413]"
                    style={{ backgroundColor: activeProject.accent }}
                  />
                  <span className="text-xs font-semibold text-[#141413]">
                    {activeIndex + 1} of {visibleProjects.length} · {activeProject.category}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {visibleProjects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setActiveId(p.id)}
                        title={p.title}
                        className={`h-2 rounded-full transition-all ${
                          p.id === activeProject.id
                            ? "w-5 bg-[#141413]"
                            : "w-2 bg-[#141413]/20 hover:bg-[#141413]/50"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepProject(-1)}
                      aria-label="Previous project"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border-[1.5px] border-[#141413] bg-[#FFFFFF] text-[#141413] transition-colors hover:bg-[#F6B93B]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepProject(1)}
                      aria-label="Next project"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border-[1.5px] border-[#141413] bg-[#FFFFFF] text-[#141413] transition-colors hover:bg-[#F6B93B]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <ProjectArtwork
                projectId={activeProject.id}
                accent={activeProject.accent}
                highlight={activeProject.highlight}
              />

              <div key={activeProject.id} className="animate-stage-enter space-y-5 p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-3xl font-extrabold tracking-tight text-[#141413]">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#57544D]">
                      {activeProject.subtitle}
                    </p>
                  </div>

                  <div className="liquid-glass-bar inline-flex items-center rounded-full p-1">
                    <button
                      type="button"
                      onClick={() => setDetailTab("overview")}
                      className={`rounded-full px-3 py-1 font-mono-tech text-[11px] font-semibold transition-colors ${
                        detailTab === "overview"
                          ? "btn-studio-primary"
                          : "text-[#57544D] hover:text-[#141413]"
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailTab("architecture")}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono-tech text-[11px] font-semibold transition-colors ${
                        detailTab === "architecture"
                          ? "btn-studio-primary"
                          : "text-[#57544D] hover:text-[#141413]"
                      }`}
                    >
                      <Layers className="h-3 w-3" />
                      <span>Specs</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {activeProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[#141413]/15 bg-[#F5F7FB] px-3.5 py-2.5"
                    >
                      <div className="font-mono-tech text-[10px] tracking-wider text-[#57544D] uppercase">
                        {m.label}
                      </div>
                      <div className="mt-0.5 font-display text-base font-extrabold text-[#141413]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="min-h-[52px] text-sm leading-relaxed text-[#57544D] sm:text-base">
                  {detailTab === "overview"
                    ? activeProject.summary
                    : activeProject.architecture}
                </p>

                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#141413]/20 bg-[#F5F7FB] px-3 py-1 font-mono-tech text-xs font-medium text-[#141413]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE3EE] pt-5">
                  {(activeProject.githubUrl || activeProject.liveUrl) ? (
                    <div className="flex flex-wrap items-center gap-3">
                      {activeProject.githubUrl && (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-studio-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                        >
                          <Github className="h-4 w-4 text-[#0b1220]" />
                          <span>View Source Code</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}

                      {activeProject.liveUrl && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-studio-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                        >
                          <Globe className="h-4 w-4 text-[#2B59FF]" />
                          <span>Open Live App</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  ) : (
                    <span className="text-xs font-medium text-[#57544D]">
                      Private client build
                    </span>
                  )}

                  <span className="text-xs font-semibold text-[#57544D]">
                    Built in {activeProject.year}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </ScrollReveal>
        )}
      </div>
    </section>
  );
}
