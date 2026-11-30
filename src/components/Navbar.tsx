"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

const NAV_SHAPES = [
  { color: "#F05D3B", shape: "circle", short: "Work" },
  { color: "#2B59FF", shape: "square", short: "Skills" },
  { color: "#F6B93B", shape: "triangle", short: "About" },
  { color: "#1D9A6C", shape: "diamond", short: "Contact" },
] as const;

function NavShapeIcon({
  color,
  shape,
}: {
  color: string;
  shape: "circle" | "square" | "triangle" | "diamond";
}) {
  if (shape === "circle") {
    return (
      <span
        className="inline-block h-2 w-2 rounded-full border border-[#141413]"
        style={{ backgroundColor: color }}
      />
    );
  }
  if (shape === "square") {
    return (
      <span
        className="inline-block h-2 w-2 rounded-[2px] border border-[#141413]"
        style={{ backgroundColor: color }}
      />
    );
  }
  if (shape === "diamond") {
    return (
      <span
        className="inline-block h-2 w-2 rotate-45 border border-[#141413]"
        style={{ backgroundColor: color }}
      />
    );
  }
  return (
    <svg width="9" height="9" viewBox="0 0 10 10" className="inline-block shrink-0" aria-hidden="true">
      <polygon
        points="5,1 9,9 1,9"
        fill={color}
        stroke="#141413"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Dual-state editorial navigation:
 * - At top (scrollY <= 72): seamlessly blended borderless typography across the paper margin.
 * - On scroll (scrollY > 72): splits cleanly into TWO lightweight floating light-paper
 *   islands (left identity + live section ticker & circular scroll ring; right nav pills + Hire CTA),
 *   leaving the center viewport wide open while scrolling.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#work");
  const [copied, setCopied] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const [lensStyle, setLensStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const [isGliding, setIsGliding] = useState(false);
  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const tabListRef = useRef<HTMLUListElement | null>(null);
  const tabItemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const manualLockUntilRef = useRef(0);
  const glideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevSectionRef = useRef(activeSection);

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

  const ringR = 14;
  const ringC = 2 * Math.PI * ringR;

  useEffect(() => {
    let rafId = 0;
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const measureMaxScroll = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 72;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0;
      if (progressCircleRef.current) {
        progressCircleRef.current.style.strokeDashoffset = String(ringC - (pct / 100) * ringC);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measureMaxScroll();
            onScroll();
          })
        : null;
    ro?.observe(document.documentElement);

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measureMaxScroll, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measureMaxScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [ringC]);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualLockUntilRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const dockActive = scrolled || mobileOpen;

  const syncLens = useCallback(() => {
    const listEl = tabListRef.current;
    const activeEl = tabItemRefs.current[activeSection];
    if (!listEl || !activeEl) return;
    const listRect = listEl.getBoundingClientRect();
    const tabRect = activeEl.getBoundingClientRect();
    setLensStyle({
      left: tabRect.left - listRect.left,
      width: tabRect.width,
      opacity: 1,
    });
  }, [activeSection]);

  const handleNavSelect = (href: string) => {
    manualLockUntilRef.current = Date.now() + 820;
    setActiveSection(href);
  };

  useEffect(() => {
    if (!dockActive || !window.matchMedia("(min-width: 768px)").matches) {
      prevSectionRef.current = activeSection;
      setIsGliding(false);
      return;
    }

    if (prevSectionRef.current !== activeSection) {
      prevSectionRef.current = activeSection;
      setIsGliding(false);
      if (glideTimerRef.current) clearTimeout(glideTimerRef.current);
      requestAnimationFrame(() => {
        setIsGliding(true);
        glideTimerRef.current = setTimeout(() => setIsGliding(false), 460);
      });
    }

    const raf = requestAnimationFrame(syncLens);
    const listEl = tabListRef.current;
    const ro = typeof ResizeObserver !== "undefined" && listEl ? new ResizeObserver(syncLens) : null;
    if (ro && listEl) ro.observe(listEl);
    window.addEventListener("resize", syncLens);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("resize", syncLens);
    };
  }, [dockActive, activeSection, syncLens]);

  useEffect(() => {
    return () => {
      if (glideTimerRef.current) clearTimeout(glideTimerRef.current);
    };
  }, []);

  const activeIdx = Math.max(
    0,
    NAV_LINKS.findIndex((l) => l.href === activeSection)
  );
  const activeBadge = NAV_SHAPES[activeIdx] ?? NAV_SHAPES[0];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pointer-events-none transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        dockActive ? "px-3 pt-3 sm:px-6 sm:pt-4" : "px-4 pt-2 sm:px-8 sm:pt-3"
      } ${dockActive ? "opacity-100" : introReady ? "animate-nav-enter" : "opacity-0"}`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-3"
      >
        {/* LEFT NODE: Bare blended wordmark at top -> Apple Liquid Glass Telemetry Pill on scroll */}
        <div
          className={`pointer-events-auto flex items-center transition-[padding,gap] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            dockActive
              ? "liquid-glass-bar gap-2.5 rounded-full py-1.5 pl-2 pr-3.5"
              : "gap-2 bg-transparent py-2 px-0 border border-transparent shadow-none"
          }`}
        >
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="group inline-flex items-center gap-2 focus:outline-none"
          >
            <span
              aria-hidden="true"
              className={`relative flex items-center justify-center overflow-hidden transition-all duration-500 ${
                dockActive ? "h-8 w-8 opacity-100 scale-100" : "h-0 w-0 opacity-0 scale-75"
              }`}
            >
              {/* Circular 360° SVG Scroll Progress Ring */}
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 32 32">
                <circle
                  cx="16"
                  cy="16"
                  r={ringR}
                  fill="none"
                  stroke="rgba(20,20,19,0.12)"
                  strokeWidth="2"
                />
                <circle
                  ref={progressCircleRef}
                  cx="16"
                  cy="16"
                  r={ringR}
                  fill="none"
                  stroke={activeBadge.color}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray={ringC}
                  strokeDashoffset={ringC}
                  className="transition-[stroke] duration-150"
                />
              </svg>
              <span
                className="h-2.5 w-2.5 rounded-full transition-colors duration-300"
                style={{ backgroundColor: activeBadge.color }}
              />
            </span>

            <span className="font-display text-base font-extrabold tracking-tight text-[#141413]">
              AYAAN<span className="text-[#F05D3B]">.</span>
            </span>
          </a>

          {dockActive ? (
            <span className="inline-flex items-center gap-1.5 border-l border-[#141413]/15 pl-2.5 text-xs font-semibold text-[#57544D]">
              <NavShapeIcon color={activeBadge.color} shape={activeBadge.shape} />
              <span>{activeBadge.short}</span>
            </span>
          ) : (
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#57544D] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D9A6C]" />
              Available
            </span>
          )}
        </div>

        {/* CENTER LINKS (ONLY AT TOP — fades cleanly into right split island on scroll!) */}
        {!dockActive && (
          <ul className="pointer-events-auto hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link, idx) => {
              const shapeMeta = NAV_SHAPES[idx % NAV_SHAPES.length];
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => handleNavSelect(link.href)}
                    className="group inline-flex items-center gap-1.5 py-1 text-xs font-semibold tracking-tight text-[#141413]/75 transition-colors hover:text-[#141413]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      style={{ backgroundColor: shapeMeta.color }}
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}

        {/* RIGHT NODE: Underlined Email at top -> Split Apple Liquid Glass Navigation & Action Dock on scroll */}
        <div
          className={`pointer-events-auto relative flex items-center transition-[padding,gap] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            dockActive
              ? "liquid-glass-bar gap-1.5 rounded-full p-1.5"
              : "bg-transparent p-0 border border-transparent shadow-none"
          }`}
        >
          {dockActive ? (
            <>
              {/* Desktop Compact Links with iOS 26 Gliding Liquid Water Lens */}
              <ul ref={tabListRef} className="relative hidden md:flex items-center gap-0.5 mr-0.5">
                <li
                  aria-hidden="true"
                  className="liquid-glass-lens-track top-0 bottom-0 left-0 pointer-events-none"
                  style={{
                    width: `${lensStyle.width}px`,
                    transform: `translate3d(${lensStyle.left}px, 0, 0)`,
                    opacity: lensStyle.opacity,
                  }}
                >
                  <span
                    className={`liquid-glass-lens block h-full w-full ${
                      isGliding ? "is-gliding" : ""
                    }`}
                  />
                </li>
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeSection === link.href;
                  const shapeMeta = NAV_SHAPES[idx % NAV_SHAPES.length];
                  return (
                    <li key={link.href} className="relative z-10">
                      <a
                        ref={(el) => {
                          tabItemRefs.current[link.href] = el;
                        }}
                        href={link.href}
                        onClick={() => handleNavSelect(link.href)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-opacity duration-200 ${
                          isActive
                            ? "text-[#0b1220] opacity-100"
                            : "text-[#0b1220] opacity-60 hover:opacity-100"
                        }`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full transition-transform duration-200"
                          style={{
                            backgroundColor: isActive ? shapeMeta.color : "rgba(20,20,19,0.28)",
                          }}
                        />
                        <span>{link.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* Quick Copy Email Liquid Glass Chip */}
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                className="liquid-glass-chip hidden lg:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-tech text-[11px] font-medium"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#1D9A6C]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 text-[#57544D]" />
                    <span>Email</span>
                  </>
                )}
              </button>

              {/* Crystal Liquid Glass Hire Trigger */}
              <a
                href="#contact"
                onClick={() => handleNavSelect("#contact")}
                className="btn-studio-primary hidden md:inline-flex group items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-tight"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#0b1220] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </>
          ) : (
            <a
              href={`mailto:${PROFILE.email}`}
              className="hidden md:inline-flex group items-center gap-1 font-mono-tech text-[11px] font-medium text-[#141413]/80 underline decoration-[#141413]/25 underline-offset-4 transition-colors hover:text-[#141413] hover:decoration-[#F05D3B]"
            >
              <span>{PROFILE.email}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#F05D3B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}

          {/* Mobile Circular Liquid Glass Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="btn-studio-circle inline-flex h-8 w-8 items-center justify-center rounded-full md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Floating Frosted Drawer (zero transform/opacity animation wrapping backdrop-filter = instant Frame-1 blur) */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2.5 max-w-md md:hidden">
          <div className="apple-drawer-panel rounded-3xl p-4">
            <ul className="animate-drawer-slide space-y-1.5">
              {NAV_LINKS.map((link, idx) => {
                const shapeMeta = NAV_SHAPES[idx % NAV_SHAPES.length];
                const isActive = activeSection === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => {
                        handleNavSelect(link.href);
                        setMobileOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-transform active:scale-[0.98] ${
                        isActive
                          ? "bg-[#FFFFFF] text-[#0b1220] shadow-[inset_1px_1px_0_#FFFFFF,0_6px_14px_-4px_rgba(15,23,42,0.14)]"
                          : "bg-white/55 text-[#0b1220]/80 hover:bg-white/85 hover:text-[#0b1220]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <NavShapeIcon color={shapeMeta.color} shape={shapeMeta.shape} />
                        <span>{link.label}</span>
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isActive ? "text-[#F05D3B]" : "text-[#57544D]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="animate-drawer-slide mt-3 flex flex-col gap-2.5 border-t border-[#141413]/10 pt-3">
              <a
                href={`mailto:${PROFILE.email}`}
                onClick={() => setMobileOpen(false)}
                className="font-mono-tech text-xs text-[#57544D]"
              >
                {PROFILE.email}
              </a>
              <a
                href="#contact"
                onClick={() => {
                  handleNavSelect("#contact");
                  setMobileOpen(false);
                }}
                className="btn-studio-primary inline-flex items-center justify-center gap-2 rounded-full !bg-white px-4 py-2.5 text-sm font-semibold text-[#0b1220]"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
