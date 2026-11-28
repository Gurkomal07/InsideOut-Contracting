import type { ServiceIcon } from "@/data/services"

export const tradeSpecs: Record<ServiceIcon, { kicker: string; spec: string }> = {
  fence: { kicker: "Posts", spec: "Below the frost line" },
  deck: { kicker: "Footings", spec: "Snow load and guards" },
  basement: { kicker: "Suites", spec: "Egress and separation" },
  stairs: { kicker: "Treads", spec: "Landings that shed ice" },
  landscape: { kicker: "Grade", spec: "Water off the house" },
}

function FenceFace() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-slate-300 via-slate-200 to-[#d9c7a6]">
      <div className="absolute inset-x-0 bottom-0 h-[16%] bg-[#c4b49a]" />
      <div className="absolute inset-x-4 top-[18%] bottom-[12%] flex items-end gap-1">
        {Array.from({ length: 11 }, (_, index) => (
          <span
            key={index}
            className={`flex-1 rounded-sm ${index % 2 ? "h-[92%] bg-slate-600" : "h-full bg-slate-800"}`}
          />
        ))}
      </div>
      <span className="absolute inset-x-3 top-[28%] h-2.5 bg-slate-950" />
      <span className="absolute inset-x-3 top-[58%] h-2.5 bg-slate-950" />
    </div>
  )
}

function DeckFace() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-sky-200 to-amber-100">
      <span className="absolute top-5 right-6 h-14 w-14 rounded-full bg-amber-300" />
      <div className="absolute inset-x-0 bottom-0 flex h-[52%] flex-col justify-end">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} className={`h-3.5 border-t border-amber-950/25 ${index % 2 ? "bg-amber-800" : "bg-amber-700"}`} />
        ))}
      </div>
      <span className="absolute inset-x-5 top-[36%] h-2 bg-amber-950" />
      <span className="absolute top-[30%] left-6 h-10 w-2 bg-amber-950" />
      <span className="absolute top-[30%] right-6 h-10 w-2 bg-amber-950" />
      <span className="absolute top-[30%] left-1/2 h-10 w-2 -translate-x-1/2 bg-amber-950" />
    </div>
  )
}

function BasementFace() {
  return (
    <div className="absolute inset-0 bg-[#1e293b]">
      <div className="absolute inset-x-6 top-6 bottom-0 rounded-t-lg bg-[#f3efe8] shadow-inner">
        <span className="absolute top-5 left-5 h-14 w-24 rounded-sm bg-slate-800 ring-4 ring-slate-300" />
        <span className="absolute top-5 right-5 h-8 w-16 rounded-sm bg-amber-200" />
        <span className="absolute right-6 bottom-0 h-28 w-16 bg-amber-800" />
        <span className="absolute bottom-10 left-5 h-2 w-20 bg-slate-400" />
      </div>
    </div>
  )
}

function StairFace() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-400">
      <div className="absolute top-5 left-5 h-16 w-10 rounded-sm bg-slate-800" />
      <div className="absolute right-5 bottom-0 left-5 flex flex-col items-end gap-1">
        {Array.from({ length: 6 }, (_, index) => (
          <span
            key={index}
            className="h-5 rounded-sm bg-slate-800"
            style={{ width: `${40 + index * 10}%` }}
          />
        ))}
      </div>
    </div>
  )
}

function LandscapeFace() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-sky-300 to-sky-100">
      <span className="absolute top-4 right-6 h-14 w-14 rounded-full bg-amber-400" />
      <span className="absolute right-0 bottom-0 left-0 h-[46%] rounded-t-[45%] bg-green-700" />
      <span className="absolute bottom-10 left-6 h-8 w-20 rounded-sm bg-stone-500" />
      <span className="absolute right-8 bottom-16 h-12 w-3 bg-green-950" />
      <span className="absolute right-4 bottom-20 h-8 w-12 rounded-full bg-green-800" />
    </div>
  )
}

const faces = {
  fence: FenceFace,
  deck: DeckFace,
  basement: BasementFace,
  stairs: StairFace,
  landscape: LandscapeFace,
} as const

export function TradePanel({
  icon,
  label,
  frame = "card",
}: {
  icon: ServiceIcon
  label: string
  spec?: string
  frame?: "card" | "media" | "fill"
}) {
  const Face = faces[icon]
  const box =
    frame === "fill"
      ? "relative h-full min-h-36 w-full overflow-hidden"
      : frame === "media"
        ? "relative aspect-[16/10] overflow-hidden sm:aspect-[5/3]"
        : "relative aspect-[16/10] overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5 transition duration-300 ease-out group-hover:shadow-lg sm:aspect-[5/3]"

  return (
    <div className={box} aria-hidden="true">
      <div
        className={
          frame === "card"
            ? "absolute inset-0 transition duration-300 ease-out group-hover:scale-[1.03]"
            : "absolute inset-0"
        }
      >
        <Face />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  )
}

export function JobRail({ className = "" }: { className?: string }) {
  return (
    <div className={`flex h-7 items-end gap-0.5 overflow-hidden ${className}`} aria-hidden="true">
      {Array.from({ length: 72 }, (_, index) => (
        <span
          key={index}
          className={`w-1.5 shrink-0 rounded-sm ${index % 2 ? "h-4 bg-slate-500" : "h-7 bg-slate-800"}`}
        />
      ))}
    </div>
  )
}
