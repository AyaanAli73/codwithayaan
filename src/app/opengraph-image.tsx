import { ImageResponse } from "next/og";

export const alt = "Ayaan Ali (Mohammad Ayaan Ali) — Full Stack Developer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "#F5F7FB",
          color: "#141413",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Row: Monogram & Location */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 44,
                height: 44,
                borderRadius: 999,
                background: "#FFFFFF",
                border: "2px solid #141413",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              A<span style={{ color: "#F05D3B" }}>.</span>
            </div>
            <span style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.5 }}>
              AYAAN ALI
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              background: "#FFFFFF",
              border: "2px solid #141413",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#1D9A6C",
              }}
            />
            <span>Jodhpur, India · codewithayaan.vercel.app</span>
          </div>
        </div>

        {/* Centerpiece Typography */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 22,
              fontWeight: 700,
              color: "#2B59FF",
              textTransform: "uppercase",
              letterSpacing: 2,
            }}
          >
            <span>Full Stack Developer · Interactive 3D &amp; SaaS</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -2.5,
            }}
          >
            Mohammad Ayaan Ali
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 500,
              color: "#57544D",
              maxWidth: 960,
            }}
          >
            Building Next.js applications, multi-branch systems &amp; 60 FPS Three.js web simulators.
          </div>
        </div>

        {/* Bottom Project Pills */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {[
            { label: "House Tour 3D", dot: "#1D9A6C" },
            { label: "Salora SaaS", dot: "#9B8AFB" },
            { label: "NucleoVision", dot: "#2B59FF" },
            { label: "Royal Stay HMS", dot: "#F05D3B" },
            { label: "Hacker Simulator", dot: "#F6B93B" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: 999,
                background: "#FFFFFF",
                border: "1.5px solid #141413",
                fontSize: 17,
                fontWeight: 700,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: item.dot,
                }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
