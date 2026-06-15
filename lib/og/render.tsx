// Shared Open Graph image template — the branded link preview each product page
// generates at its own route, so a texted jourdanlabs.com/looper or /north-pole
// shows THAT product, not the site-wide gear. 1200×630, the chamber palette.
// 🐦‍⬛ + 🔑

import { ImageResponse } from "next/og";

const T = {
  bg: "#0c0e15",
  ink: "#ffffff",
  muted: "#9aa0ac",
  accent: "#9fb4ff",
  border: "#2a2d3a",
};

export function ogImage(opts: { name: string; tagline: string; chips: string[] }) {
  const { name, tagline, chips } = opts;
  // Bigger word marks for short names; smaller so two-word names don't clip.
  const nameSize = name.length > 8 ? 104 : 132;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: T.bg,
          padding: "72px 84px",
          fontFamily: "sans-serif",
        }}
      >
        {/* wordmark */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: 8,
              color: T.accent,
            }}
          >
            JOURDANLABS
          </div>
        </div>

        {/* product name + tagline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: nameSize,
              fontWeight: 800,
              color: T.ink,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            {name}
          </div>
          <div
            style={{
              fontSize: 40,
              color: T.muted,
              lineHeight: 1.3,
              marginTop: 26,
              maxWidth: 1000,
            }}
          >
            {tagline}
          </div>
        </div>

        {/* essence chips */}
        <div style={{ display: "flex", gap: 16 }}>
          {chips.map((c, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                fontSize: 26,
                color: T.accent,
                border: `2px solid ${T.border}`,
                borderRadius: 999,
                padding: "10px 24px",
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
