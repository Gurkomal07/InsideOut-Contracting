import { Columns3, Fence, House, Ruler, Trees, type LucideIcon } from "lucide-react"

import type { ServiceIcon } from "@/data/services"

const icons: Record<ServiceIcon, LucideIcon> = {
  fence: Fence,
  deck: Columns3,
  basement: House,
  stairs: Ruler,
  landscape: Trees,
}

export function ServiceIconMark({
  name,
  className,
}: {
  name: ServiceIcon
  className?: string
}) {
  const Icon = icons[name]
  return <Icon className={className} aria-hidden="true" />
}
