import { ImageResponse } from "next/og"

export const alt = "InsideOut Contracting — Edmonton fences, decks, basements, and yards"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          background: "#0F172A",
          color: "#F8FAFC",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: "#D97706",
              color: "#0F172A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            I
          </div>
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 3 }}>INSIDEOUT</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05, fontWeight: 650, maxWidth: 900 }}>
            Edmonton exteriors built for an Alberta winter.
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#F8FAFC" }}>
            Fences · Decks · Legal suites · Stairs · Yards
          </div>
        </div>
      </div>
    ),
    size,
  )
}
