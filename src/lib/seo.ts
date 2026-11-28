import type { Metadata } from "next"

import { getSiteUrl, site } from "@/lib/site"

export function pageMetadata({
  title,
  description,
  path,
  keywords,
  absolute = false,
}: {
  title: string
  description: string
  path: string
  keywords?: readonly string[]
  absolute?: boolean
}): Metadata {
  const url = `${getSiteUrl()}${path === "/" ? "" : path}`
  const socialTitle = absolute ? title : `${title} | ${site.shortName}`

  return {
    title: absolute ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      type: "website",
      locale: "en_CA",
      siteName: site.name,
      images: [
        {
          url: "/opengraph-image",
          alt: `${site.name} — Edmonton fences, decks, and yards`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/opengraph-image"],
    },
  }
}
