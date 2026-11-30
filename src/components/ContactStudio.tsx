"use client";

import { useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useInViewport } from "@/hooks/useViewportOptimize";
import ScrollReveal from "./ScrollReveal";

type InquiryType =
  | "Full-Stack Web App"
  | "3D / Interactive WebGL"
  | "Multi-App Platform"
  | "Hiring / Role";
type TimelineType = "ASAP" | "2–4 Weeks" | "1–3 Months" | "Flexible";

const INQUIRY_OPTIONS: {
  id: InquiryType;
  short: string;
  accent: string;
  stampLabel: string;
}[] = [
  { id: "Full-Stack Web App", short: "Full-Stack App", accent: "#2B59FF", stampLabel: "Web App" },
  { id: "3D / Interactive WebGL", short: "3D & WebGL", accent: "#F6B93B", stampLabel: "3D / Web" },
  { id: "Multi-App Platform", short: "Multi-App System", accent: "#F05D3B", stampLabel: "Platform" },
  { id: "Hiring / Role", short: "Full-Time / Role", accent: "#1D9A6C", stampLabel: "Hiring" },
];

const TIMELINES: TimelineType[] = ["ASAP", "2–4 Weeks", "1–3 Months", "Flexible"];

const QUICK_PROMPTS = [
  "Need a Next.js + 3D interactive web product",
  "Looking to build a multi-app platform / MVP",
  "Full-stack engineering role / internship",
];

/**
 * Interactive Architectural Dispatch Boarding-Pass Studio for 04 / Contact:
 * - Left: Tactile Mission selector, kinetic timeline slider rail, 1-tap quick prompts,
 *   and instant prefilled launchers (Email / WhatsApp / Copy Brief).
 * - Right: Perforated JDR -> INBOX Dispatch Pass with dynamic 2D geometric stamp,
 *   animated ink dispatch seal, live brief preview, and direct contact stub.
 */
export default function ContactStudio() {
  const footerRef = useRef<HTMLElement>(null);
  const inView = useInViewport(footerRef, "200px", false);

  const [inquiry, setInquiry] = useState<InquiryType>("Full-Stack Web App");
  const [timelineIdx, setTimelineIdx] = useState<number>(1);
  const [senderName, setSenderName] = useState("");
  const [messageNote, setMessageNote] = useState("");
  const [copiedState, setCopiedState] = useState<"none" | "email" | "brief">("none");
  const [stampAction, setStampAction] = useState<string | null>(null);

  const timeline = TIMELINES[timelineIdx] ?? TIMELINES[1];
  const activeOpt = INQUIRY_OPTIONS.find((o) => o.id === inquiry) ?? INQUIRY_OPTIONS[0];

  const { mailtoHref, whatsappHref, plainBrief } = useMemo(() => {
    const cleanName = senderName.trim() || "Someone";
    const cleanNote =
      messageNote.trim() ||
      `Hi Ayaan, I'd love to discuss a ${inquiry} project with a ${timeline} timeline.`;

    const subject = `[${inquiry}] Inquiry from ${cleanName}`;
    const body = [
      `Hi Mohammad Ayaan Ali,`,
      ``,
      `Topic: ${inquiry}`,
      `Timeline: ${timeline}`,
      senderName.trim() ? `From: ${senderName.trim()}` : null,
      ``,
      cleanNote,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const waText = `Hi Ayaan! [${inquiry} · ${timeline}] ${
      senderName.trim() ? `I'm ${senderName.trim()}. ` : ""
    }${cleanNote}`;

    return {
      mailtoHref: `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      whatsappHref: `${PROFILE.whatsappUrl}?text=${encodeURIComponent(waText)}`,
      plainBrief: `${subject}\n\n${body}`,
    };
  }, [inquiry, timeline, senderName, messageNote]);

  const triggerStamp = (label: string) => {
    setStampAction(label);
    setTimeout(() => setStampAction(null), 2200);
  };

  const copyText = async (text: string, kind: "email" | "brief") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedState(kind);
      triggerStamp(kind === "email" ? "Email Copied" : "Brief Copied");
      setTimeout(() => setCopiedState("none"), 2200);
    } catch {
      setCopiedState("none");
    }
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      data-paused={!inView ? "true" : "false"}
      className="cv-auto bg-[#EBF0F7]/80 pt-16 pb-10 sm:pt-24 sm:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* SECTION HEADER */}
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-5 border-b-[1.5px] border-[#141413] pb-6 sm:pb-8 md:flex-row md:items-end">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rotate-45 bg-[#1D9A6C]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-[#57544D] uppercase">
                  Contact
                </span>
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#141413] sm:text-5xl">
                Let&apos;s build something together.
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full border-[1.5px] border-[#141413] bg-[#FFFFFF] px-4 py-2 shadow-[2px_2px_0_#1D9A6C] md:self-auto">
              <span className="h-2 w-2 rounded-full bg-[#1D9A6C]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#141413]">
                Available for projects &amp; roles
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* INTERACTIVE BRIEF COMPOSER + PREVIEW CARD */}
        <ScrollReveal delayMs={110} className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT 6 COLS: INQUIRY COMPOSER */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-[#141413] bg-[#FFFFFF] p-5 shadow-[6px_6px_0_#141413] sm:p-7 sm:shadow-[8px_8px_0_#141413] lg:col-span-6">
            <div className="space-y-6">
              {/* Project Type */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold tracking-wide text-[#141413] uppercase">
                  Project Type
                </label>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {INQUIRY_OPTIONS.map((opt) => {
                    const selected = inquiry === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setInquiry(opt.id)}
                        className={`flex items-center justify-between rounded-xl border-[1.5px] px-3.5 py-3 text-left transition-all ${
                          selected
                            ? "border-[#141413] bg-[#141413] text-[#F5F7FB] shadow-[3px_3px_0_#F05D3B]"
                            : "border-[#141413]/20 bg-[#F5F7FB] text-[#141413] hover:border-[#141413]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="h-3 w-3 rounded-full border border-[#141413]"
                            style={{ backgroundColor: opt.accent }}
                          />
                          <span className="text-sm font-bold">{opt.short}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Timeline Rail */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold tracking-wide text-[#141413] uppercase">
                    Timeline
                  </label>
                  <span className="text-xs font-bold text-[#2B59FF]">
                    {timeline}
                  </span>
                </div>

                <div className="rounded-2xl border-[1.5px] border-[#141413]/20 bg-[#F5F7FB] px-3 py-3">
                  <div className="relative">
                    <div className="absolute left-[12.5%] right-[12.5%] top-3 h-[2px] bg-[#DCE3EE]" aria-hidden="true" />
                    <div
                      className="absolute left-[12.5%] top-3 h-[2.5px] bg-[#141413] transition-all duration-300"
                      style={{ width: `${(timelineIdx / (TIMELINES.length - 1)) * 75}%` }}
                      aria-hidden="true"
                    />

                    <div className="relative z-10 grid grid-cols-4 gap-1">
                      {TIMELINES.map((item, idx) => {
                        const active = idx === timelineIdx;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTimelineIdx(idx)}
                            className="flex flex-col items-center gap-1.5 text-center focus:outline-none"
                          >
                            <span
                              className={`h-6 w-6 rounded-full border-2 border-[#141413] transition-all duration-200 ${
                                active
                                  ? "scale-110 bg-[#F6B93B] shadow-[2px_2px_0_#141413]"
                                  : idx < timelineIdx
                                  ? "bg-[#141413]"
                                  : "bg-[#FFFFFF]"
                              }`}
                            />
                            <span
                              className={`font-mono-tech text-[9.5px] sm:text-[10.5px] font-bold ${
                                active ? "text-[#141413]" : "text-[#57544D]"
                              }`}
                            >
                              {item}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* 03 // SENDER DETAILS + 1-TAP QUICK PROMPTS */}
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="space-y-1 sm:col-span-5">
                    <label
                      htmlFor="dispatch-name"
                      className="block font-mono-tech text-[10px] font-bold tracking-wider text-[#57544D] uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="dispatch-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Alex / Studio"
                      className="w-full rounded-xl border-[1.5px] border-[#141413]/25 bg-[#F5F7FB] px-3 py-2.5 text-sm font-medium text-[#141413] placeholder:text-[#57544D]/55 focus:border-[#141413] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-7">
                    <label
                      htmlFor="dispatch-note"
                      className="block font-mono-tech text-[10px] font-bold tracking-wider text-[#57544D] uppercase"
                    >
                      Quick Note
                    </label>
                    <input
                      id="dispatch-note"
                      type="text"
                      value={messageNote}
                      onChange={(e) => setMessageNote(e.target.value)}
                      placeholder="Scope, link, or role details..."
                      className="w-full rounded-xl border-[1.5px] border-[#141413]/25 bg-[#F5F7FB] px-3 py-2.5 text-sm font-medium text-[#141413] placeholder:text-[#57544D]/55 focus:border-[#141413] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>
                </div>

                {/* 1-Tap Starter Note Chips */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-semibold text-[#57544D]">
                    <Sparkles className="h-3 w-3 text-[#F05D3B]" />
                    Quick fill:
                  </span>
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setMessageNote(prompt)}
                      className="liquid-glass-chip rounded-full px-2.5 py-1 text-[11px] font-medium text-[#141413]/85"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Launchers */}
            <div className="mt-7 flex flex-col gap-2.5 border-t border-[#DCE3EE] pt-5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={mailtoHref}
                onClick={() => triggerStamp("Email Opened")}
                className="btn-studio-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold sm:w-auto"
              >
                <Send className="h-4 w-4 text-[#F05D3B]" />
                <span>Send via Email</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => triggerStamp("WhatsApp Opened")}
                className="btn-studio-outline inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#1D9A6C]" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => copyText(plainBrief, "brief")}
                className="liquid-glass-chip inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-3 text-xs font-semibold sm:w-auto"
              >
                {copiedState === "brief" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1D9A6C]" />
                    <span>Brief Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#57544D]" />
                    <span>Copy Brief</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT 6 COLS: INQUIRY SUMMARY CARD */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#141413] bg-[#F5F7FB] shadow-[6px_6px_0_#141413] sm:shadow-[8px_8px_0_#141413] lg:col-span-6">
            <div className="pointer-events-none absolute inset-0 bg-drafting-grid opacity-70" />

            {/* Top Card Header */}
            <div className="relative z-10 border-b-2 border-dashed border-[#141413]/30 bg-[#FFFFFF] p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-3 min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-[#57544D] uppercase">
                    <span>Project Summary</span>
                  </div>

                  {/* Direct Route Display */}
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="font-display text-xl font-extrabold tracking-tight text-[#141413] sm:text-2xl">
                        You
                      </div>
                      <div className="text-[11px] font-medium text-[#57544D]">
                        Your Brief
                      </div>
                    </div>

                    <div className="relative flex-1 max-w-[110px] py-2" aria-hidden="true">
                      <div className="h-[2px] w-full border-t-2 border-dashed border-[#141413]/35" />
                      <span
                        className="animate-route-pulse absolute left-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-[#141413]"
                        style={{ backgroundColor: activeOpt.accent }}
                      />
                    </div>

                    <div>
                      <div className="font-display text-xl font-extrabold tracking-tight text-[#141413] sm:text-2xl">
                        Ayaan
                      </div>
                      <div className="text-[11px] font-medium text-[#57544D]">
                        Jodhpur, India
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dynamic Geometric Visual Stamp */}
                <div
                  className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#141413] bg-[#F5F7FB] p-1.5 shadow-[3px_3px_0_#141413] transition-transform duration-300 hover:rotate-3"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
                    <rect
                      x="6"
                      y="6"
                      width="52"
                      height="52"
                      rx="10"
                      fill={activeOpt.accent}
                      fillOpacity="0.22"
                      stroke="#141413"
                      strokeWidth="2"
                    />
                    {activeOpt.id === "Full-Stack Web App" && (
                      <>
                        <rect x="16" y="16" width="14" height="14" rx="3" fill="#2B59FF" stroke="#141413" strokeWidth="1.5" />
                        <circle cx="42" cy="40" r="10" fill="#F6B93B" stroke="#141413" strokeWidth="1.5" />
                      </>
                    )}
                    {activeOpt.id === "3D / Interactive WebGL" && (
                      <g transform="translate(32 32)">
                        <ellipse rx="20" ry="8" transform="rotate(-28)" stroke="#141413" strokeWidth="1.8" />
                        <ellipse rx="20" ry="8" transform="rotate(28)" stroke="#2B59FF" strokeWidth="1.8" />
                        <circle r="6" fill="#F6B93B" stroke="#141413" strokeWidth="1.5" />
                      </g>
                    )}
                    {activeOpt.id === "Multi-App Platform" && (
                      <>
                        <circle cx="20" cy="22" r="6" fill="#F05D3B" stroke="#141413" strokeWidth="1.5" />
                        <circle cx="44" cy="22" r="6" fill="#2B59FF" stroke="#141413" strokeWidth="1.5" />
                        <circle cx="32" cy="44" r="6" fill="#1D9A6C" stroke="#141413" strokeWidth="1.5" />
                        <path d="M24 26 L32 38 L40 26" stroke="#141413" strokeWidth="1.5" />
                      </>
                    )}
                    {activeOpt.id === "Hiring / Role" && (
                      <>
                        <path d="M32 14 L38 26 L50 32 L38 38 L32 50 L26 38 L14 32 L26 26 Z" fill="#1D9A6C" stroke="#141413" strokeWidth="1.6" />
                        <circle cx="32" cy="32" r="5" fill="#F6B93B" stroke="#141413" strokeWidth="1.5" />
                      </>
                    )}
                  </svg>
                  <span className="text-[9.5px] font-bold text-[#141413]">
                    {activeOpt.stampLabel}
                  </span>
                </div>
              </div>

              {/* Confirmation Badge when action triggered */}
              {stampAction && (
                <div
                  key={stampAction}
                  className="animate-stamp-slam pointer-events-none absolute right-24 top-10 rounded-lg border-2 border-[#1D9A6C] bg-[#FFFFFF]/95 px-3 py-1 text-[11px] font-bold text-[#1D9A6C] shadow-sm"
                >
                  ✓ {stampAction}
                </div>
              )}
            </div>

            {/* Side Tear Notches */}
            <div className="relative z-20 flex items-center justify-between" aria-hidden="true">
              <span className="-ml-3.5 -mt-3.5 h-7 w-7 rounded-full border-2 border-[#141413] bg-[#EBF0F7]" />
              <span className="-mr-3.5 -mt-3.5 h-7 w-7 rounded-full border-2 border-[#141413] bg-[#EBF0F7]" />
            </div>

            {/* Card Body: Live Brief Preview */}
            <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pb-6 pt-1 sm:px-7 sm:pb-7">
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#141413]/15 bg-[#FFFFFF] p-3">
                  <div>
                    <div className="text-[10px] font-semibold text-[#57544D] uppercase">Topic</div>
                    <div className="truncate font-display text-xs font-extrabold text-[#141413] sm:text-sm">
                      {activeOpt.short}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-[#57544D] uppercase">Timeline</div>
                    <div className="truncate font-display text-xs font-extrabold text-[#141413] sm:text-sm">
                      {timeline}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-[#57544D] uppercase">From</div>
                    <div className="truncate font-display text-xs font-extrabold text-[#141413] sm:text-sm">
                      {senderName.trim() || "Guest"}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border-[1.5px] border-[#141413] bg-[#FFFFFF] p-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#57544D]">
                    <span>Message Preview</span>
                    <span className="inline-flex items-center gap-1.5 text-[#1D9A6C]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1D9A6C]" />
                      Ready
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#141413]/85 sm:text-sm">
                    {messageNote.trim() ||
                      `Hi Ayaan, I'd love to discuss a ${inquiry} project with a ${timeline} timeline.`}
                  </p>
                </div>
              </div>

              {/* Direct Links Footer */}
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.email, "email")}
                    className="flex items-center justify-between rounded-xl border-[1.5px] border-[#141413]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-left transition-colors hover:border-[#141413]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#F05D3B]" />
                      <span className="truncate font-mono-tech text-[11px] font-semibold text-[#141413]">
                        {copiedState === "email" ? "Copied Email!" : PROFILE.email}
                      </span>
                    </span>
                    {copiedState === "email" ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#1D9A6C]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0 text-[#57544D]" />
                    )}
                  </button>

                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-between rounded-xl border-[1.5px] border-[#141413]/20 bg-[#FFFFFF] px-3.5 py-2.5 transition-colors hover:border-[#141413]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#1D9A6C]" />
                      <span className="truncate font-mono-tech text-[11px] font-semibold text-[#141413]">
                        {PROFILE.phone}
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#57544D]" />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border-[1.5px] border-[#141413]/20 bg-[#FFFFFF] px-3.5 py-2.5 transition-colors hover:border-[#141413]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Github className="h-3.5 w-3.5 shrink-0 text-[#141413]" />
                      <span className="truncate font-mono-tech text-[11px] font-semibold text-[#141413]">
                        {PROFILE.githubHandle}
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#57544D]" />
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border-[1.5px] border-[#141413]/20 bg-[#FFFFFF] px-3.5 py-2.5 transition-colors hover:border-[#141413]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Linkedin className="h-3.5 w-3.5 shrink-0 text-[#2B59FF]" />
                      <span className="truncate font-mono-tech text-[11px] font-semibold text-[#141413]">
                        LinkedIn Profile
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#57544D]" />
                  </a>
                </div>

                {/* Reply note */}
                <div className="flex items-center justify-between gap-2 border-t border-[#141413]/15 pt-3 text-xs font-medium text-[#57544D]">
                  <span>Replies usually within a few hours</span>
                  <span>IST (UTC+5:30)</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* BOTTOM FOOTER LINE */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t-[1.5px] border-[#141413]/20 pt-6 text-xs text-[#57544D] sm:flex-row sm:items-center">
          <p className="font-mono-tech">
            © {new Date().getFullYear()} {PROFILE.name} · Code With Ayaan (codewithayaan) · {PROFILE.location}
          </p>

          <a
            href="#top"
            className="btn-studio-outline inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono-tech text-xs font-semibold"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
