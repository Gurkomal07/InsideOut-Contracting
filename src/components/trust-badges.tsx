import { ClipboardList, HardHat, ShieldCheck } from "lucide-react"

const badges = [
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    text: "Liability insurance on every job. Ask for the certificate with your quote.",
  },
  {
    icon: HardHat,
    title: "WCB Covered",
    text: "Alberta Workers Compensation Board coverage for the crew on your property.",
  },
  {
    icon: ClipboardList,
    title: "Written Estimate",
    text: "A written estimate before work starts, after the property is measured.",
  },
] as const

export function TrustBadges({
  className = "",
  variant = "cards",
}: {
  className?: string
  variant?: "cards" | "strip"
}) {
  if (variant === "strip") {
    return (
      <ul className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
        {badges.map((badge) => (
          <li key={badge.title} className="flex items-start gap-3">
            <badge.icon className="mt-0.5 h-5 w-5 shrink-0 text-green-700" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold text-slate-900">{badge.title}</span>
              <span className="mt-1 block text-sm leading-5 text-slate-600">{badge.text}</span>
            </span>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className={`grid gap-3 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {badges.map((badge) => (
        <li key={badge.title} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <badge.icon className="h-5 w-5 text-green-700" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-slate-900">{badge.title}</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">{badge.text}</p>
        </li>
      ))}
    </ul>
  )
}
