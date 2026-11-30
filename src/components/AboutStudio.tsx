"use client";

import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  CloudRain,
  Code2,
  Coffee,
  Compass,
  GraduationCap,
  Monitor,
  Moon,
  RotateCw,
  Sun,
} from "lucide-react";
import { JOURNEY, PROFILE } from "@/data/portfolio";
import { useInViewport } from "@/hooks/useViewportOptimize";
import ScrollReveal from "./ScrollReveal";

interface Chapter {
  id: string;
  tab: string;
  title: string;
  accent: string;
  body: string;
}

const CHAPTERS: Chapter[] = [
  {
    id: "story",
    tab: "01 Who",
    title: "Builder & CS Undergrad from Jodhpur.",
    accent: "#F05D3B",
    body: PROFILE.bio[0],
  },
  {
    id: "craft",
    tab: "02 Craft",
    title: "Multi-app ecosystems & 60 FPS WebGL.",
    accent: "#2B59FF",
    body: PROFILE.bio[1],
  },
  {
    id: "mindset",
    tab: "03 Focus",
    title: "Systems rigor meets tactile UI design.",
    accent: "#1D9A6C",
    body: "Grounded in Data Structures, OS, DBMS, and Networks—turning complex ideas into fast, zero-CLS interfaces and reliable APIs.",
  },
];

type DeskMood = "day" | "rain" | "night";

const DESK_MOODS: { id: DeskMood; label: string; icon: "sun" | "rain" | "moon" }[] = [
  { id: "day", label: "Daylight", icon: "sun" },
  { id: "rain", label: "Rainy Code", icon: "rain" },
  { id: "night", label: "Night Ship", icon: "moon" },
];

interface DeskHotspot {
  id: "rig" | "keyboard" | "coffee" | "window";
  num: string;
  label: string;
  tag: string;
  accent: string;
  summary: string;
}

const DESK_HOTSPOTS: DeskHotspot[] = [
  {
    id: "rig",
    num: "01",
    label: "Dual-Screen Build Rig",
    tag: "NEXT.JS + THREE.JS",
    accent: "#2B59FF",
    summary: "Primary viewport running Next.js App Router & Three.js WebGL scenes alongside live server telemetry and API logs.",
  },
  {
    id: "keyboard",
    num: "02",
    label: "65% Mechanical Deck",
    tag: "FAST ITERATION",
    accent: "#F6B93B",
    summary: "Keyboard-driven development powered by vim motions, strict TypeScript, and rapid component craft.",
  },
  {
    id: "coffee",
    num: "03",
    label: "Dark Roast Brew",
    tag: "DEEP FOCUS FUEL",
    accent: "#F05D3B",
    summary: "Fueling late-night debugging sessions across Redis Pub/Sub streams, PostgreSQL schemas, and orbital shaders.",
  },
  {
    id: "window",
    num: "04",
    label: "Jodhpur Studio Horizon",
    tag: "26.23° N · 73.02° E",
    accent: "#1D9A6C",
    summary: "Working from Jodhpur, Rajasthan and collaborating globally on full-stack products and freelance builds.",
  },
];

interface MilestoneStop {
  year: string;
  label: string;
  accent: string;
  headline: string;
  summary: string;
  tags: string[];
}

const MILESTONES: MilestoneStop[] = [
  {
    year: "2023",
    label: "Foundation",
    accent: "#F05D3B",
    headline: "Started B.Tech CSE & Freelance Engineering",
    summary:
      "Enrolled in B.Tech Computer Science & Engineering at Maulana Azad University, Jodhpur (MAUJ) and began shipping independent freelance web software.",
    tags: ["MAUJ B.Tech", "Freelance Kickoff", "DSA & Systems"],
  },
  {
    year: "2025",
    label: "Systems Scale",
    accent: "#2B59FF",
    headline: "SaaS Platforms, 3D Tools & Security OS",
    summary:
      "Shipped Salora (multi-branch salon SaaS), Royal Stay HMS (3D hotel admin), Hacker Simulator OS, MedClinic Booking, and Solar System 3D.",
    tags: ["Salora", "Royal Stay HMS", "Solar System 3D"],
  },
  {
    year: "2026",
    label: "3D & Multi-App",
    accent: "#F6B93B",
    headline: "House Tour Path Tracer & NucleoVision 3D",
    summary:
      "Built House Tour — Aeralines (GPU path-traced 3D residence), NucleoVision (118-element 3D simulator), and FeastMatrix multi-app food delivery.",
    tags: ["House Tour", "NucleoVision", "345+ Commits"],
  },
  {
    year: "2027",
    label: "Horizon",
    accent: "#1D9A6C",
    headline: "B.Tech CSE Graduation & High-Impact Builds",
    summary:
      "Completing B.Tech CSE at MAUJ while actively taking on select full-stack engineering roles, 3D web projects, and architectural collaborations.",
    tags: ["B.Tech '27", "Open to Work", "Full-Stack + 3D"],
  },
];

/**
 * Interactive Studio Field Guide & 3D Flip Dossier for 03 / About:
 * - Left: Physical 3D-flipping Studio Pass (Front: story reel + stamps; Back: Experience & Education)
 * - Right Top: Live atmosphere-switchable 2D Workstation Diorama (Daylight / Rainy Code / Night Ship)
 * - Right Bottom: Kinetic Career Milestone Ruler (2023 -> 2025 -> 2026 -> 2027)
 */
export default function AboutStudio() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewport(sectionRef, "200px", false);

  const [flipped, setFlipped] = useState(false);
  const [chapterId, setChapterId] = useState<string>(CHAPTERS[0].id);
  const [deskMood, setDeskMood] = useState<DeskMood>("rain");
  const [activeSpotId, setActiveSpotId] = useState<DeskHotspot["id"]>("rig");
  const [milestoneIdx, setMilestoneIdx] = useState<number>(2);
  const [istTime, setIstTime] = useState<string>("--:-- IST");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted.toUpperCase()} IST`);
      } catch {
        setIstTime("JODHPUR, IN");
      }
    };
    updateClock();
    if (!inView) return;
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, [inView]);

  const activeChapter = CHAPTERS.find((c) => c.id === chapterId) ?? CHAPTERS[0];
  const activeSpot = DESK_HOTSPOTS.find((s) => s.id === activeSpotId) ?? DESK_HOTSPOTS[0];
  const activeMilestone = MILESTONES[milestoneIdx] ?? MILESTONES[0];

  const windowSky =
    deskMood === "day"
      ? "#EBF5FF"
      : deskMood === "rain"
      ? "#DCE7E3"
      : "#182235";

  return (
    <section
      ref={sectionRef}
      id="about"
      data-paused={!inView ? "true" : "false"}
      className="cv-auto border-b border-[#DCE3EE] bg-[#F5F7FB] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* SECTION HEADER */}
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-5 border-b-[1.5px] border-[#141413] pb-6 sm:pb-8 md:flex-row md:items-end">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#F6B93B] border border-[#141413]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-[#57544D] uppercase">
                  About Me
                </span>
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#141413] sm:text-5xl">
                The engineer behind the work.
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start rounded-full border-[1.5px] border-[#141413] bg-[#FFFFFF] px-4 py-2 shadow-[2px_2px_0_#141413] md:self-auto">
              <span className="h-2 w-2 rounded-full bg-[#1D9A6C]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#141413]">
                Jodhpur, IN · {istTime}
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* MAIN INTERACTIVE WORKSPACE GRID */}
        <ScrollReveal delayMs={110} className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT 5 COLS: PHYSICAL 3D-FLIPPING STUDIO PASS CARD */}
          <div className="lg:col-span-5">
            <div className="perspective-1200">
              {/* Lanyard Grommet Visual Anchor */}
              <div className="mx-auto mb-[-10px] flex w-24 flex-col items-center relative z-20" aria-hidden="true">
                <div className="h-5 w-8 rounded-t-full border-2 border-b-0 border-[#141413] bg-[#EBF0F7]" />
                <div className="h-3 w-12 rounded-full border-2 border-[#141413] bg-[#F6B93B]" />
              </div>

              <div
                className={`preserve-3d grid transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  flipped ? "rotate-y-180" : ""
                }`}
              >
                {/* FRONT SIDE OF STUDIO PASS */}
                <article className="backface-hidden col-start-1 row-start-1 flex flex-col justify-between rounded-3xl border-2 border-[#141413] bg-[#FFFFFF] p-6 pt-7 shadow-[8px_8px_0_#141413] sm:p-7">
                  <div>
                    {/* Pass Top Identity Bar */}
                    <div className="flex items-center justify-between border-b border-[#DCE3EE] pb-4">
                      <div>
                        <span className="text-[11px] font-bold tracking-wider text-[#57544D] uppercase">
                          Developer Profile
                        </span>
                        <h3 className="mt-0.5 font-display text-xl font-extrabold text-[#141413] sm:text-2xl">
                          {PROFILE.name}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setFlipped(true)}
                        className="btn-studio-outline inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                      >
                        <RotateCw className="h-3.5 w-3.5 text-[#0b1220]" />
                        <span>Credentials</span>
                      </button>
                    </div>

                    {/* 3-Chapter Story Stepper Pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5" role="tablist" aria-label="Bio chapters">
                      {CHAPTERS.map((chap) => {
                        const active = chap.id === activeChapter.id;
                        return (
                          <button
                            key={chap.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setChapterId(chap.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-tech text-[11px] font-semibold ${
                              active ? "btn-studio-primary" : "liquid-glass-chip text-[#57544D]"
                            }`}
                          >
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: chap.accent }}
                            />
                            <span>{chap.tab}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Chapter Content */}
                    <div key={activeChapter.id} className="animate-stage-enter mt-5 space-y-3">
                      <h4 className="font-display text-2xl font-extrabold leading-snug tracking-tight text-[#141413]">
                        {activeChapter.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-[#57544D] sm:text-base">
                        {activeChapter.body}
                      </p>
                    </div>
                  </div>

                  {/* Verified Pass Bottom Stamps */}
                  <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#DCE3EE] pt-5">
                    <div className="rounded-xl border border-[#141413] bg-[#F5F7FB] p-2.5">
                      <div className="font-mono-tech text-[9px] text-[#57544D] uppercase">Freelance</div>
                      <div className="mt-0.5 font-display text-sm font-extrabold text-[#141413]">
                        2023—Now
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#141413] bg-[#F5F7FB] p-2.5">
                      <div className="font-mono-tech text-[9px] text-[#57544D] uppercase">Commits</div>
                      <div className="mt-0.5 font-display text-sm font-extrabold text-[#2B59FF]">
                        345+
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#141413] bg-[#F5F7FB] p-2.5">
                      <div className="font-mono-tech text-[9px] text-[#57544D] uppercase">MAUJ</div>
                      <div className="mt-0.5 font-display text-sm font-extrabold text-[#F05D3B]">
                        B.Tech &apos;27
                      </div>
                    </div>
                  </div>
                </article>

                {/* BACK SIDE OF STUDIO PASS (EXPERIENCE + EDUCATION CREDENTIALS) */}
                <article className="backface-hidden rotate-y-180 col-start-1 row-start-1 flex flex-col justify-between rounded-3xl border-2 border-[#141413] bg-[#141413] p-6 pt-7 text-[#F5F7FB] shadow-[8px_8px_0_#F05D3B] sm:p-7">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#F5F7FB]/15 pb-4">
                      <div>
                        <span className="text-[11px] font-bold tracking-wider text-[#F6B93B] uppercase">
                          Background
                        </span>
                        <h3 className="mt-0.5 font-display text-xl font-extrabold text-[#F5F7FB]">
                          Experience &amp; Degree
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setFlipped(false)}
                        className="btn-studio-outline inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold !text-[#F5F7FB]"
                        style={{ textShadow: "0 1px 4px rgba(0, 0, 0, 0.45)" }}
                      >
                        <RotateCw className="h-3.5 w-3.5 text-[#F5F7FB]" />
                        <span>Bio</span>
                      </button>
                    </div>

                    <div className="mt-5 space-y-5">
                      {JOURNEY.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-[#F5F7FB]/15 bg-[#F5F7FB]/5 p-4 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-bold text-[#F6B93B] uppercase">
                              {item.type === "Experience" ? (
                                <Briefcase className="h-3 w-3 text-[#F05D3B]" />
                              ) : (
                                <GraduationCap className="h-3 w-3 text-[#38BDF8]" />
                              )}
                              {item.type}
                            </span>
                            <span className="font-mono-tech text-[10px] text-[#F5F7FB]/70">
                              {item.period}
                            </span>
                          </div>
                          <h4 className="font-display text-base font-bold text-[#F5F7FB]">
                            {item.title}
                          </h4>
                          <p className="text-xs text-[#F5F7FB]/75">
                            {item.organization}
                          </p>
                          <p className="text-xs leading-relaxed text-[#F5F7FB]/65">
                            {item.points[0]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F5F7FB]/15 pt-4 text-[11px] text-[#F5F7FB]/70">
                    <span>{PROFILE.location}</span>
                    <span className="font-semibold text-[#1D9A6C]">B.Tech CSE &apos;27</span>
                  </div>
                </article>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: INTERACTIVE DESK & TIMELINE */}
          <div className="space-y-6 lg:col-span-7">
            {/* 1. LIVE ATMOSPHERE 2D WORKSTATION DIORAMA */}
            <div className="overflow-hidden rounded-3xl border-2 border-[#141413] bg-[#FFFFFF] shadow-[8px_8px_0_#141413]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-[#141413] bg-[#EBF0F7] px-4 py-3 sm:px-5">
                <span className="text-xs font-bold text-[#141413]">
                  Studio Desk · Click items or switch lighting
                </span>

                {/* Daylight / Rainy Code / Night Ship Liquid Glass Atmosphere Switcher */}
                <div className="liquid-glass-bar inline-flex items-center gap-1 rounded-full p-0.5">
                  {DESK_MOODS.map((m) => {
                    const active = deskMood === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setDeskMood(m.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono-tech text-[10px] font-semibold transition-colors ${
                          active
                            ? "btn-studio-primary"
                            : "text-[#57544D] hover:text-[#141413]"
                        }`}
                      >
                        {m.icon === "sun" && <Sun className="h-3 w-3 text-[#F6B93B]" />}
                        {m.icon === "rain" && <CloudRain className="h-3 w-3 text-[#1D9A6C]" />}
                        {m.icon === "moon" && <Moon className="h-3 w-3 text-[#9B8AFB]" />}
                        <span className="hidden xs:inline sm:inline">{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2D Interactive SVG Desk Illustration */}
              <div
                className="relative bg-drafting-grid px-3 pt-4 pb-2 transition-colors duration-500 sm:px-4 sm:pt-5 sm:pb-3"
                style={{
                  backgroundColor:
                    deskMood === "night"
                      ? "#E1E7F0"
                      : deskMood === "rain"
                      ? "#E8EFF6"
                      : "#F5F7FB",
                }}
              >
                <svg
                  viewBox="0 0 640 250"
                  className="mx-auto h-44 w-full max-w-[600px] sm:h-56 md:h-60"
                  fill="none"
                >
                  {/* Desk Surface Line */}
                  <rect x="30" y="206" width="580" height="16" rx="8" fill="#DCE3EE" stroke="#141413" strokeWidth="2" />

                  {/* HOTSPOT 04: JODHPUR ARCHED WINDOW (Live Day / Rain / Night Sky!) */}
                  <g
                    onClick={() => setActiveSpotId("window")}
                    className="cursor-pointer"
                  >
                    <defs>
                      <clipPath id="jdr-window-clip">
                        <path d="M475 186 V78 C475 44 502 18 535 18 C568 18 595 44 595 78 V186 H475 Z" />
                      </clipPath>
                    </defs>

                    <path
                      d="M475 186 V78 C475 44 502 18 535 18 C568 18 595 44 595 78 V186 H475 Z"
                      fill={windowSky}
                      stroke="#141413"
                      strokeWidth={activeSpotId === "window" ? "3.2" : "2"}
                    />

                    <g clipPath="url(#jdr-window-clip)">
                      {deskMood === "day" && (
                        <>
                          <circle cx="552" cy="68" r="18" fill="#F6B93B" stroke="#141413" strokeWidth="1.8" />
                          <path d="M475 142 L512 115 L550 144 L595 120 V186 H475 Z" fill="#1D9A6C" fillOpacity="0.48" stroke="#141413" strokeWidth="1.5" />
                        </>
                      )}

                      {deskMood === "rain" && (
                        <>
                          <path d="M475 146 L512 120 L550 146 L595 124 V186 H475 Z" fill="#1D9A6C" fillOpacity="0.65" stroke="#141413" strokeWidth="1.5" />
                          {[490, 512, 535, 558, 578].map((rx, idx) => (
                            <line
                              key={rx}
                              x1={rx}
                              y1={36 + (idx % 3) * 18}
                              x2={rx - 6}
                              y2={54 + (idx % 3) * 18}
                              stroke="#2B59FF"
                              strokeWidth="2"
                              strokeLinecap="round"
                              className="animate-rain-fall"
                              style={{ animationDelay: `${idx * 0.22}s` }}
                            />
                          ))}
                        </>
                      )}

                      {deskMood === "night" && (
                        <>
                          <circle cx="555" cy="58" r="14" fill="#F6B93B" />
                          <circle cx="561" cy="53" r="12" fill="#182235" />
                          <circle cx="500" cy="52" r="2.2" fill="#F5F7FB" />
                          <circle cx="520" cy="76" r="1.8" fill="#F5F7FB" />
                          <circle cx="578" cy="86" r="2" fill="#38BDF8" />
                          <path d="M475 148 L512 124 L550 148 L595 126 V186 H475 Z" fill="#0F172A" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1.5" />
                        </>
                      )}
                    </g>

                    {/* Number Pin 04 */}
                    <circle cx="585" cy="36" r="11" fill={activeSpotId === "window" ? "#1D9A6C" : "#FFFFFF"} stroke="#141413" strokeWidth="1.8" />
                    <text x="585" y="40" textAnchor="middle" fill={activeSpotId === "window" ? "#FFFFFF" : "#141413"} fontSize="9" fontFamily="monospace" fontWeight="800">4</text>
                  </g>

                  {/* HOTSPOT 01: DUAL-SCREEN MONITOR RIG */}
                  <g onClick={() => setActiveSpotId("rig")} className="cursor-pointer">
                    <rect x="242" y="166" width="24" height="40" fill="#141413" />
                    <rect x="214" y="198" width="80" height="8" rx="4" fill="#141413" />

                    <rect
                      x="116"
                      y="36"
                      width="276"
                      height="136"
                      rx="14"
                      fill="#141413"
                      stroke={activeSpotId === "rig" ? "#2B59FF" : "#141413"}
                      strokeWidth={activeSpotId === "rig" ? "3.5" : "2"}
                    />
                    <rect x="128" y="48" width="252" height="112" rx="8" fill="#F5F7FB" />

                    <rect x="138" y="58" width="112" height="92" rx="6" fill="#141413" />
                    <rect x="148" y="70" width="54" height="6" rx="3" fill="#F05D3B" />
                    <rect x="148" y="84" width="82" height="6" rx="3" fill="#38BDF8" />
                    <rect x="148" y="98" width="68" height="6" rx="3" fill="#F6B93B" />
                    <rect x="148" y="112" width="76" height="6" rx="3" fill="#1D9A6C" />
                    <rect x="148" y="126" width="44" height="6" rx="3" fill="#9B8AFB" />

                    <rect x="258" y="58" width="112" height="92" rx="6" fill="#FFFFFF" stroke="#141413" strokeWidth="1.5" />
                    <g className="animate-orbit-cw" style={{ transformOrigin: "314px 104px" }}>
                      <ellipse cx="314" cy="104" rx="36" ry="14" transform="rotate(-24 314 104)" stroke="#2B59FF" strokeWidth="1.8" />
                    </g>
                    <ellipse cx="314" cy="104" rx="36" ry="14" transform="rotate(24 314 104)" stroke="#141413" strokeWidth="1.8" />
                    <circle cx="314" cy="104" r="8" fill="#F6B93B" stroke="#141413" strokeWidth="1.5" />

                    {/* Number Pin 01 */}
                    <circle cx="386" cy="40" r="11" fill={activeSpotId === "rig" ? "#2B59FF" : "#FFFFFF"} stroke="#141413" strokeWidth="1.8" />
                    <text x="386" y="44" textAnchor="middle" fill={activeSpotId === "rig" ? "#FFFFFF" : "#141413"} fontSize="9" fontFamily="monospace" fontWeight="800">1</text>
                  </g>

                  {/* HOTSPOT 02: 65% MECHANICAL KEYBOARD */}
                  <g onClick={() => setActiveSpotId("keyboard")} className="cursor-pointer">
                    <rect
                      x="170"
                      y="182"
                      width="174"
                      height="24"
                      rx="6"
                      fill="#FFFFFF"
                      stroke={activeSpotId === "keyboard" ? "#F6B93B" : "#141413"}
                      strokeWidth={activeSpotId === "keyboard" ? "3" : "2"}
                    />
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
                      <rect
                        key={k}
                        x={180 + k * 17}
                        y="188"
                        width="12"
                        height="12"
                        rx="2"
                        fill={k === 0 ? "#F05D3B" : k === 8 ? "#2B59FF" : "#141413"}
                      />
                    ))}
                    <circle cx="348" cy="182" r="10" fill={activeSpotId === "keyboard" ? "#F6B93B" : "#FFFFFF"} stroke="#141413" strokeWidth="1.8" />
                    <text x="348" y="185" textAnchor="middle" fill="#141413" fontSize="9" fontFamily="monospace" fontWeight="800">2</text>
                  </g>

                  {/* HOTSPOT 03: COFFEE MUG WITH ANIMATED STEAM */}
                  <g onClick={() => setActiveSpotId("coffee")} className="cursor-pointer">
                    <path d="M58 144 Q 64 134 58 124" stroke="#F05D3B" strokeWidth="2.2" strokeLinecap="round" className="animate-steam-rise" />
                    <path d="M70 142 Q 76 132 70 122" stroke="#F05D3B" strokeWidth="2.2" strokeLinecap="round" className="animate-steam-rise" style={{ animationDelay: "0.7s" }} />
                    <rect
                      x="44"
                      y="154"
                      width="40"
                      height="52"
                      rx="8"
                      fill="#F05D3B"
                      stroke="#141413"
                      strokeWidth={activeSpotId === "coffee" ? "3.2" : "2"}
                    />
                    <path d="M84 166 H93 C98 166 98 188 93 188 H84" stroke="#141413" strokeWidth="2" />
                    <circle cx="64" cy="180" r="7" fill="#F5F7FB" stroke="#141413" strokeWidth="1.5" />
                    <circle cx="44" cy="154" r="10" fill={activeSpotId === "coffee" ? "#F05D3B" : "#FFFFFF"} stroke="#141413" strokeWidth="1.8" />
                    <text x="44" y="157" textAnchor="middle" fill={activeSpotId === "coffee" ? "#FFFFFF" : "#141413"} fontSize="9" fontFamily="monospace" fontWeight="800">3</text>
                  </g>
                </svg>
              </div>

              {/* Active Desk Hotspot Readout Strip + Quick Pin Pills */}
              <div className="border-t-[1.5px] border-[#141413] bg-[#FFFFFF] px-4 py-4 sm:px-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[#141413] text-[#FFFFFF]"
                      style={{ backgroundColor: activeSpot.accent }}
                    >
                      {activeSpot.id === "rig" && <Monitor className="h-3.5 w-3.5" />}
                      {activeSpot.id === "keyboard" && <Code2 className="h-3.5 w-3.5 text-[#141413]" />}
                      {activeSpot.id === "coffee" && <Coffee className="h-3.5 w-3.5" />}
                      {activeSpot.id === "window" && <Compass className="h-3.5 w-3.5" />}
                    </span>
                    <span className="font-display text-base font-bold text-[#141413]">
                      {activeSpot.label}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#57544D]">
                      · {activeSpot.tag}
                    </span>
                  </div>

                  <div className="flex gap-1">
                    {DESK_HOTSPOTS.map((spot) => (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveSpotId(spot.id)}
                        className={`rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-bold transition-colors ${
                          spot.id === activeSpotId
                            ? "bg-[#141413] text-[#F5F7FB]"
                            : "bg-[#F5F7FB] text-[#57544D] hover:text-[#141413]"
                        }`}
                      >
                        #{spot.num}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[#57544D] sm:text-sm">
                  {activeSpot.summary}
                </p>
              </div>
            </div>

            {/* 2. KINETIC ARCHITECTURAL MILESTONE RULER (2023 -> 2025 -> 2026 -> 2027) */}
            <div className="rounded-3xl border-2 border-[#141413] bg-[#FFFFFF] p-5 shadow-[8px_8px_0_#141413] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <span className="text-xs font-bold tracking-wide text-[#141413] uppercase">
                  Journey · 2023 – 2027
                </span>
                <span className="text-xs font-semibold text-[#57544D]">
                  {activeMilestone.label}
                </span>
              </div>

              {/* Interactive Ruler Track */}
              <div className="relative mb-5 pt-2">
                {/* Base Track Line spanning exact column centers (12.5% to 87.5%) */}
                <div className="absolute left-[12.5%] right-[12.5%] top-6 h-[2px] bg-[#DCE3EE]" aria-hidden="true" />
                <div
                  className="absolute left-[12.5%] top-6 h-[2.5px] bg-[#141413] transition-all duration-400 ease-out"
                  style={{ width: `${(milestoneIdx / (MILESTONES.length - 1)) * 75}%` }}
                  aria-hidden="true"
                />

                <div className="relative z-10 grid grid-cols-4 gap-2">
                  {MILESTONES.map((stop, idx) => {
                    const active = idx === milestoneIdx;
                    const passed = idx <= milestoneIdx;
                    return (
                      <button
                        key={stop.year}
                        type="button"
                        onClick={() => setMilestoneIdx(idx)}
                        className="group flex flex-col items-center gap-1.5 text-center focus:outline-none"
                      >
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#141413] font-mono-tech text-[10px] font-extrabold transition-all duration-300 ${
                            active
                              ? "scale-115 shadow-[2px_2px_0_#141413]"
                              : passed
                              ? "bg-[#141413] text-[#F5F7FB]"
                              : "bg-[#FFFFFF] text-[#57544D] group-hover:bg-[#F5F7FB]"
                          }`}
                          style={
                            active
                              ? { backgroundColor: stop.accent, color: stop.year === "2026" ? "#141413" : "#FFFFFF" }
                              : undefined
                          }
                        >
                          &apos;{stop.year.slice(2)}
                        </span>
                        <span
                          className={`font-mono-tech text-[10px] sm:text-xs font-bold ${
                            active ? "text-[#141413]" : "text-[#57544D]"
                          }`}
                        >
                          {stop.year}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Milestone Content */}
              <div
                key={activeMilestone.year}
                className="animate-stage-enter rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] p-4 space-y-2.5"
              >
                <h3 className="font-display text-lg font-extrabold text-[#141413] sm:text-xl">
                  {activeMilestone.headline}
                </h3>
                <p className="text-xs leading-relaxed text-[#57544D] sm:text-sm">
                  {activeMilestone.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeMilestone.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#141413]/20 bg-[#FFFFFF] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#141413]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
