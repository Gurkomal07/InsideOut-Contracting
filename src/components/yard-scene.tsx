import { useId } from "react"

export function YardScene({ frame = "wide" }: { frame?: "wide" | "fence" }) {
  const gradientId = `acre-sky-${useId().replace(/:/g, "")}`
  const boards = Array.from({ length: 22 }, (_, index) => index)
  const viewBox = frame === "fence" ? "0 300 1200 400" : "0 0 1200 700"

  return (
    <svg
      viewBox={viewBox}
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Charcoal privacy fence in front of a house, with snow along the ground"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ea0b5" />
          <stop offset="52%" stopColor="#e7edf3" />
          <stop offset="100%" stopColor="#f4e7d4" />
        </linearGradient>
      </defs>
      <rect width="1200" height="700" fill={`url(#${gradientId})`} />
      <rect x="0" y="390" width="1200" height="180" fill="#efe8df" />
      <rect x="80" y="250" width="220" height="180" fill="#d9d3cb" />
      <polygon points="64,262 190,168 316,262" fill="#3f4a57" />
      <rect x="112" y="292" width="52" height="58" fill="#1e293b" />
      <rect x="188" y="292" width="52" height="58" fill="#1e293b" />
      <rect x="390" y="188" width="420" height="250" fill="#e7e0d6" />
      <polygon points="368,200 600,86 832,200" fill="#2f3a46" />
      <rect x="450" y="248" width="100" height="78" fill="#1e293b" />
      <rect x="620" y="248" width="100" height="78" fill="#1e293b" />
      <rect x="545" y="348" width="78" height="90" fill="#334155" />
      <rect x="900" y="280" width="180" height="150" fill="#d5cfc6" />
      <polygon points="886,292 990,214 1094,292" fill="#3f4a57" />
      <rect x="948" y="318" width="48" height="44" fill="#1e293b" />
      <g>
        {boards.map((board) => (
          <rect
            key={board}
            x={12 + board * 54}
            y={400}
            width="42"
            height="168"
            rx="2"
            fill={board % 2 === 0 ? "#3a4552" : "#4b5563"}
          />
        ))}
        <rect x="8" y="438" width="1184" height="10" fill="#111827" />
        <rect x="8" y="528" width="1184" height="10" fill="#111827" />
      </g>
      <path d="M0 575 C160 548 280 612 460 578 C680 538 820 620 1200 560 L1200 700 L0 700 Z" fill="#f8fafc" />
      <rect x="0" y="648" width="1200" height="52" fill="#e8eef2" />
    </svg>
  )
}
