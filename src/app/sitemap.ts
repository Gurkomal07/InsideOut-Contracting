import type { MetadataRoute } from "next"

import { serviceAreas } from "@/data/areas"
import { guides } from "@/data/guides"
import { localServiceParams, getLocalServicePage } from "@/data/local-pages"
import { services } from "@/data/services"
import { getSiteUrl } from "@/lib/site"

const updated = new Date("2026-11-21")

export async function generateSitemaps() {
  return [{ id: "pages" }, { id: "services" }, { id: "areas" }, { id: "guides" }]
}

export default async function sitemap(props: {
  id: Promise<string>
}): Promise<MetadataRoute.Sitemap> {
  const id = await props.id
  const base = getSiteUrl()

  const entry = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" | "yearly",
    images?: string[],
  ): MetadataRoute.Sitemap[number] => ({
    url: path ? `${base}${path}` : base,
    lastModified: updated,
    changeFrequency,
    priority,
    images: images?.map((image) => (image.startsWith("http") ? image : `${base}${image}`)),
  })

  if (id === "pages") {
    return [
      entry("", 1, "weekly", ["/opengraph-image"]),
      entry("/services", 0.9, "monthly"),
      entry("/areas", 0.8, "monthly"),
      entry("/projects", 0.7, "monthly"),
      entry("/guides", 0.7, "weekly"),
      entry("/reviews", 0.6, "monthly"),
      entry("/contact", 0.8, "yearly"),
      entry("/about", 0.6, "yearly"),
      entry("/privacy", 0.2, "yearly"),
    ]
  }

  if (id === "services") {
    return [
      ...services.map((service) => entry(service.href, 0.9, "monthly")),
      ...localServiceParams().flatMap((params) => {
        const page = getLocalServicePage(params.slug, params.area)
        return page ? [entry(page.path, 0.8, "monthly")] : []
      }),
    ]
  }

  if (id === "areas") {
    return serviceAreas.map((area) => entry(area.href, 0.8, "monthly"))
  }

  if (id === "guides") {
    return guides.map((guide) => entry(guide.href, 0.6, "monthly"))
  }

  return []
}
