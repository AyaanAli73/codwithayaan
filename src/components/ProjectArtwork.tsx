"use client";

import { useState } from "react";

interface ProjectArtworkProps {
  projectId: string;
  accent: string;
  highlight: string;
}

/**
 * Renders an animated, pointer-reactive 2D architectural schematic tailored
 * to each project's engineering domain inside the Exhibition Stage.
 */
export default function ProjectArtwork({ projectId, accent, highlight }: ProjectArtworkProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: px * 14,
      y: py * 12,
      rx: -py * 4,
      ry: px * 5,
    });
  };

  const hasTilt = tilt.x !== 0 || tilt.y !== 0 || tilt.rx !== 0 || tilt.ry !== 0;

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0, rx: 0, ry: 0 })}
      className="relative h-52 w-full overflow-hidden border-b-[1.5px] border-[#141413] bg-[#F5F7FB] sm:h-64 md:h-72 select-none"
      style={hasTilt ? { perspective: "900px" } : undefined}
    >
      {/* Drafting Dot Grid */}
      <div className="absolute inset-0 bg-drafting-grid opacity-80" />

      {/* Accent Tint Halo */}
      <div
        aria-hidden="true"
        className="absolute -right-14 -top-14 h-56 w-56 rounded-full opacity-22 transition-colors duration-500"
        style={{ backgroundColor: accent }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full opacity-15 transition-colors duration-500"
        style={{ backgroundColor: accent }}
      />

      {/* Pointer-Reactive 2D Project Illustration */}
      <div
        key={projectId}
        className="animate-stage-enter relative z-10 flex h-full w-full items-center justify-center p-3 pb-10 transition-transform duration-300 ease-out sm:p-6"
        style={
          hasTilt
            ? {
                transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }
            : undefined
        }
      >
        {projectId === "nucleovision" && (
          <svg viewBox="0 0 420 220" className="h-full w-full max-w-[390px]" fill="none">
            <rect x="24" y="18" width="98" height="184" rx="14" fill="#FFFFFF" stroke="#141413" strokeWidth="2" />
            <text x="40" y="54" fill="#141413" fontSize="28" fontFamily="monospace" fontWeight="800">118</text>
            <text x="40" y="76" fill="#57544D" fontSize="10" fontFamily="monospace">ELEMENTS</text>
            <rect x="40" y="96" width="64" height="8" rx="4" fill="#2B59FF" />
            <rect x="40" y="112" width="44" height="8" rx="4" fill="#F05D3B" />
            <rect x="40" y="128" width="54" height="8" rx="4" fill="#F6B93B" />
            <circle cx="52" cy="172" r="10" fill="#1D9A6C" stroke="#141413" strokeWidth="1.5" />
            <circle cx="82" cy="172" r="10" fill="#9B8AFB" stroke="#141413" strokeWidth="1.5" />

            <g transform="translate(268 110)">
              <g className="animate-orbit-cw" style={{ transformOrigin: "0px 0px" }}>
                <ellipse rx="108" ry="38" transform="rotate(-24)" stroke="#141413" strokeWidth="2" />
                <circle cx="96" cy="-38" r="8" fill="#2B59FF" stroke="#141413" strokeWidth="1.8" />
                <circle cx="-96" cy="38" r="7" fill="#F05D3B" stroke="#141413" strokeWidth="1.8" />
              </g>
              <g className="animate-orbit-ccw" style={{ transformOrigin: "0px 0px" }}>
                <ellipse rx="108" ry="38" transform="rotate(24)" stroke="#2B59FF" strokeWidth="2" />
                <circle cx="0" cy="-108" r="7" fill="#1D9A6C" stroke="#141413" strokeWidth="1.8" />
              </g>
              <ellipse rx="108" ry="38" transform="rotate(90)" stroke="#1D9A6C" strokeWidth="2" strokeDasharray="5 5" />
              <circle r="22" fill="#F6B93B" stroke="#141413" strokeWidth="2.2" />
              <circle cx="-6" cy="-6" r="7" fill="#F05D3B" stroke="#141413" strokeWidth="1.5" />
            </g>
          </svg>
        )}

        {projectId === "food-ordering-ecosystem" && (
          <svg viewBox="0 0 420 220" className="h-full w-full max-w-[395px]" fill="none">
            <path d="M90 65 H210 V110 H330" stroke="#141413" strokeWidth="2.2" strokeDasharray="7 5" className="animate-signal-flow" />
            <path d="M90 155 H210 V110" stroke="#F05D3B" strokeWidth="2.2" strokeDasharray="7 5" className="animate-signal-flow" />
            <path d="M210 110 V155 H330" stroke="#2B59FF" strokeWidth="2.2" strokeDasharray="7 5" className="animate-signal-flow" />

            <g transform="translate(30 35)">
              <rect width="112" height="58" rx="12" fill="#FFFFFF" stroke="#141413" strokeWidth="2" />
              <circle cx="22" cy="29" r="10" fill="#F05D3B" stroke="#141413" strokeWidth="1.5" />
              <text x="40" y="26" fill="#141413" fontSize="10" fontFamily="monospace" fontWeight="700">DINER APP</text>
              <text x="40" y="40" fill="#57544D" fontSize="8.5" fontFamily="monospace">Order &amp; Pay</text>
            </g>

            <g transform="translate(30 126)">
              <rect width="112" height="58" rx="12" fill="#FFFFFF" stroke="#141413" strokeWidth="2" />
              <circle cx="22" cy="29" r="10" fill="#F6B93B" stroke="#141413" strokeWidth="1.5" />
              <text x="40" y="26" fill="#141413" fontSize="10" fontFamily="monospace" fontWeight="700">DRIVER GPS</text>
              <text x="40" y="40" fill="#57544D" fontSize="8.5" fontFamily="monospace">Live Beacon</text>
            </g>

            <g transform="translate(174 82)">
              <rect width="74" height="56" rx="14" fill="#141413" />
              <text x="14" y="28" fill="#F5F7FB" fontSize="9.5" fontFamily="monospace" fontWeight="700">REDIS</text>
              <text x="14" y="42" fill="#F6B93B" fontSize="8.5" fontFamily="monospace">&lt;35ms</text>
            </g>

            <g transform="translate(278 35)">
              <rect width="112" height="58" rx="12" fill="#FFFFFF" stroke="#141413" strokeWidth="2" />
              <circle cx="22" cy="29" r="10" fill="#1D9A6C" stroke="#141413" strokeWidth="1.5" />
              <text x="40" y="26" fill="#141413" fontSize="10" fontFamily="monospace" fontWeight="700">KITCHEN KDS</text>
              <text x="40" y="40" fill="#57544D" fontSize="8.5" fontFamily="monospace">Prep Queue</text>
            </g>

            <g transform="translate(278 126)">
              <rect width="112" height="58" rx="12" fill="#FFFFFF" stroke="#141413" strokeWidth="2" />
              <circle cx="22" cy="29" r="10" fill="#2B59FF" stroke="#141413" strokeWidth="1.5" />
              <text x="40" y="26" fill="#141413" fontSize="10" fontFamily="monospace" fontWeight="700">SUPER ADMIN</text>
              <text x="40" y="40" fill="#57544D" fontSize="8.5" fontFamily="monospace">GMV Control</text>
            </g>
          </svg>
        )}

        {projectId === "house-tour" && (
          <svg viewBox="0 0 420 220" className="h-full w-full max-w-[395px]" fill="none">
            {/* G+1 Architectural Residence Isometric Framing + Solar Dome + Drone Flight Path */}
            <circle cx="330" cy="54" r="22" fill="#F6B93B" stroke="#141413" strokeWidth="2" />
            <path d="M56 178 H364" stroke="#141413" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="78" y="96" width="160" height="82" rx="6" fill="#FFFFFF" stroke="#141413" strokeWidth="2" />
            <rect x="138" y="54" width="150" height="58" rx="6" fill="#EBF0F7" stroke="#141413" strokeWidth="2" />
            <rect x="102" y="122" width="44" height="56" rx="4" fill="#1D9A6C" fillOpacity="0.28" stroke="#141413" strokeWidth="1.8" />
            <rect x="166" y="114" width="54" height="36" rx="4" fill="#2B59FF" fillOpacity="0.22" stroke="#141413" strokeWidth="1.8" />
            <rect x="162" y="68" width="102" height="28" rx="4" fill="#FFFFFF" stroke="#141413" strokeWidth="1.8" />
            {/* Courtyard Pool Reflection */}
            <rect x="248" y="156" width="84" height="22" rx="6" fill="#38BDF8" fillOpacity="0.45" stroke="#141413" strokeWidth="1.8" />
            {/* 6-DoF Drone Orbit Path */}
            <path d="M46 72 C110 26, 230 34, 344 102" stroke="#F05D3B" strokeWidth="2.5" strokeDasharray="6 6" className="animate-signal-flow" />
            <circle cx="96" cy="52" r="7" fill="#F05D3B" stroke="#141413" strokeWidth="1.8" />
            <rect x="34" y="24" width="108" height="24" rx="12" fill="#141413" />
            <text x="47" y="40" fill="#F5F7FB" fontSize="9.5" fontFamily="monospace" fontWeight="700">GPU PATH TRACE</text>
          </svg>
        )}

        {projectId === "salora" && (
          <svg viewBox="0 0 420 220" className="h-full w-full max-w-[395px]" fill="none">
            <rect x="26" y="24" width="222" height="172" rx="14" fill="#FFFFFF" stroke="#141413" strokeWidth="2" />
            <text x="44" y="50" fill="#141413" fontSize="11" fontFamily="monospace" fontWeight="700">SALON SCHEDULE · POS</text>
            <rect x="44" y="66" width="186" height="28" rx="8" fill="#9B8AFB" fillOpacity="0.3" stroke="#141413" strokeWidth="1.6" />
            <rect x="44" y="102" width="132" height="28" rx="8" fill="#F6B93B" stroke="#141413" strokeWidth="1.6" />
            <rect x="182" y="102" width="48" height="28" rx="8" fill="#1D9A6C" stroke="#141413" strokeWidth="1.6" />
            <rect x="44" y="138" width="186" height="36" rx="8" fill="#EBF0F7" stroke="#141413" strokeWidth="1.5" strokeDasharray="4 4" />
            <g transform="translate(268 34)">
              <rect width="126" height="152" rx="16" fill="#141413" />
              <circle cx="63" cy="58" r="24" fill="#9B8AFB" stroke="#F5F7FB" strokeWidth="2" />
              <circle cx="63" cy="58" r="8" fill="#F5F7FB" />
              <text x="22" y="108" fill="#F5F7FB" fontSize="12" fontFamily="monospace" fontWeight="800">SALORA OS</text>
              <text x="22" y="128" fill="#1D9A6C" fontSize="9.5" fontFamily="monospace" fontWeight="700">MULTI-BRANCH PWA</text>
            </g>
          </svg>
        )}

        {projectId === "solar-system-3d" && (
          <svg viewBox="0 0 420 220" className="h-full w-full max-w-[395px]" fill="none">
            <g className="animate-orbit-cw" style={{ transformOrigin: "210px 110px" }}>
              <circle cx="210" cy="110" r="95" stroke="#141413" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="5 5" />
              <circle cx="298" cy="70" r="7" fill="#1D9A6C" stroke="#141413" strokeWidth="1.8" />
              <g transform="translate(130 162) rotate(-18)">
                <ellipse rx="24" ry="8" stroke="#141413" strokeWidth="2" fill="#F6B93B" fillOpacity="0.3" />
                <circle r="11" fill="#F05D3B" stroke="#141413" strokeWidth="1.8" />
              </g>
            </g>
            <g className="animate-orbit-ccw" style={{ transformOrigin: "210px 110px" }}>
              <circle cx="210" cy="110" r="66" stroke="#2B59FF" strokeOpacity="0.4" strokeWidth="1.5" />
              <circle cx="268" cy="140" r="9" fill="#2B59FF" stroke="#141413" strokeWidth="1.8" />
            </g>
            <circle cx="210" cy="110" r="40" stroke="#F05D3B" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="210" cy="110" r="22" fill="#F6B93B" stroke="#141413" strokeWidth="2.2" />
            <circle cx="172" cy="95" r="6" fill="#F05D3B" stroke="#141413" strokeWidth="1.5" />
          </svg>
        )}

        {projectId === "clinic-management" && (
          <svg viewBox="0 0 420 220" className="h-full w-full max-w-[395px]" fill="none">
            <rect x="28" y="24" width="220" height="172" rx="14" fill="#FFFFFF" stroke="#141413" strokeWidth="2" />
            <text x="44" y="50" fill="#141413" fontSize="11" fontFamily="monospace" fontWeight="700">SLOT CALENDAR</text>
            <rect x="44" y="66" width="88" height="28" rx="8" fill="#1D9A6C" stroke="#141413" strokeWidth="1.5" />
            <rect x="142" y="66" width="88" height="28" rx="8" fill="#EBF0F7" stroke="#141413" strokeWidth="1.5" />
            <rect x="44" y="104" width="88" height="28" rx="8" fill="#F6B93B" stroke="#141413" strokeWidth="1.5" />
            <rect x="142" y="104" width="88" height="28" rx="8" fill="#2B59FF" stroke="#141413" strokeWidth="1.5" />
            <rect x="44" y="142" width="186" height="34" rx="8" fill="#F5F7FB" stroke="#141413" strokeWidth="1.5" strokeDasharray="4 4" />
            <g transform="translate(268 42)">
              <rect width="124" height="136" rx="16" fill="#141413" />
              <text x="20" y="34" fill="#F6B93B" fontSize="10" fontFamily="monospace">ACTIVE TOKEN</text>
              <text x="22" y="88" fill="#F5F7FB" fontSize="42" fontFamily="monospace" fontWeight="800">#24</text>
              <text x="20" y="114" fill="#1D9A6C" fontSize="10" fontFamily="monospace">-45% NO-SHOW</text>
            </g>
          </svg>
        )}

        {projectId === "hotel-management" && (
          <svg viewBox="0 0 420 220" className="h-full w-full max-w-[395px]" fill="none">
            <rect x="30" y="24" width="360" height="172" rx="16" fill="#FFFFFF" stroke="#141413" strokeWidth="2" />
            {[0, 1, 2].map((floor) => (
              <g key={floor} transform={`translate(48 ${42 + floor * 48})`}>
                <text x="0" y="22" fill="#57544D" fontSize="10" fontFamily="monospace" fontWeight="700">F{3 - floor}</text>
                {[0, 1, 2, 3, 4].map((room) => {
                  const palette = ["#F05D3B", "#2B59FF", "#F6B93B", "#1D9A6C", "#F5F7FB"];
                  return (
                    <rect
                      key={room}
                      x={32 + room * 58}
                      y={4}
                      width="48"
                      height="30"
                      rx="6"
                      fill={palette[(floor * 2 + room) % palette.length]}
                      stroke="#141413"
                      strokeWidth="1.6"
                    />
                  );
                })}
              </g>
            ))}
          </svg>
        )}

        {projectId === "hacker-os" && (
          <svg viewBox="0 0 420 220" className="h-full w-full max-w-[395px]" fill="none">
            <rect x="24" y="22" width="372" height="176" rx="14" fill="#141413" />
            <circle cx="48" cy="44" r="5" fill="#F05D3B" />
            <circle cx="64" cy="44" r="5" fill="#F6B93B" />
            <circle cx="80" cy="44" r="5" fill="#1D9A6C" />
            <text x="44" y="84" fill="#1D9A6C" fontSize="11.5" fontFamily="monospace">$ nmap -sV 10.0.4.22</text>
            <text x="44" y="106" fill="#F5F7FB" fontSize="10.5" fontFamily="monospace">PORT 443/tcp  OPEN  https-tls</text>
            <text x="44" y="126" fill="#38BDF8" fontSize="10.5" fontFamily="monospace">HEX 0x7F4A: 4E 55 43 4C 45 4F</text>
            <rect x="44" y="144" width="168" height="30" rx="8" fill="#2B59FF" />
            <text x="58" y="163" fill="#FFFFFF" fontSize="10.5" fontFamily="monospace" fontWeight="700">PASS: admin</text>
            <g className="animate-orbit-cw" style={{ transformOrigin: "330px 130px" }}>
              <circle cx="330" cy="130" r="36" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="4 4" />
            </g>
            <circle cx="330" cy="130" r="14" fill="#F05D3B" />
          </svg>
        )}
      </div>

      {/* Bottom Corner Highlight Tag */}
      <div className="absolute bottom-3 left-4 z-20 inline-flex items-center gap-2 rounded-full border border-[#141413] bg-[#FFFFFF] px-3 py-1 shadow-[2px_2px_0_#141413]">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
        <span className="font-mono-tech text-[11px] font-semibold text-[#141413]">
          {highlight}
        </span>
      </div>
    </div>
  );
}
