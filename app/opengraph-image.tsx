import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "SiteForge — Modern Websites for Singapore Small Businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg,#0A0A0A 0%,#0F2C24 100%)",
          color: "#FFFFFF",
          padding: "72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#10B981",
            }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 14l5-5 4 4 7-7" />
              <path d="M14 6h6v6" />
            </svg>
          </div>
          <div style={{ fontSize: 36, fontWeight: 500, letterSpacing: -0.5 }}>
            SiteForge
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            Modern websites for small businesses.
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#A7F3D0",
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            Fixed price · 7-day delivery · Singapore-based
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
