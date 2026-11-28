import { getSiteUrl } from "@/lib/site"

const files = [
  "/sitemap-pages.xml",
  "/sitemap-services.xml",
  "/sitemap-areas.xml",
  "/sitemap-guides.xml",
]

export function GET() {
  const base = getSiteUrl()
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${files
  .map(
    (file) => `  <sitemap>
    <loc>${base}${file}</loc>
    <lastmod>2026-11-21</lastmod>
  </sitemap>`,
  )
  .join("\n")}
</sitemapindex>
`

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
