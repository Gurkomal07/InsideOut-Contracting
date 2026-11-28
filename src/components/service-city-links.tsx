import Link from "next/link"

import type { ServiceSlug } from "@/data/catalog"
import { serviceAreas } from "@/data/areas"
import { localServicePath } from "@/lib/paths"

export function ServiceCityLinks({
  service,
  serviceName,
  compact = false,
  tone = "light",
}: {
  service: ServiceSlug
  serviceName: string
  compact?: boolean
  tone?: "light" | "dark"
}) {
  const compactClass =
    tone === "dark"
      ? "text-xs font-semibold text-slate-300 hover:text-white"
      : "text-xs font-semibold text-slate-600 hover:text-amber-800"

  return (
    <ul className={compact ? "mt-2 flex flex-wrap gap-x-3 gap-y-1" : "mt-4 flex flex-wrap gap-2"}>
      {serviceAreas.map((area) => (
        <li key={area.slug}>
          <Link
            href={localServicePath(service, area.slug)}
            className={
              compact
                ? compactClass
                : "inline-flex rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-slate-800 ring-1 ring-slate-200 hover:text-amber-800 hover:ring-amber-600"
            }
          >
            {serviceName} in {area.name}
          </Link>
        </li>
      ))}
    </ul>
  )
}
