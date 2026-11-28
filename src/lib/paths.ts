import type { ServiceSlug } from "@/data/catalog"

export function localServicePath(service: ServiceSlug, area: string) {
  return `/services/${service}/${area}`
}
