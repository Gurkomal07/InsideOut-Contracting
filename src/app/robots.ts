import type { MetadataRoute } from "next"

import { getSiteUrl } from "@/lib/site"

const disallow = ["/api/", "/thank-you"]

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl()
  const shared = { allow: "/", disallow }

  return {
    rules: [
      { userAgent: "*", ...shared },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "Bingbot",
        ],
        ...shared,
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  }
}
