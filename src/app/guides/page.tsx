import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { guides } from "@/data/guides"
import { breadcrumbSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { getSiteUrl } from "@/lib/site"

const guidePhotos: Record<string, { src: string; alt: string }> = {
  "fence-cost-edmonton": {
    src: "/guides/fence-cartoon.jpg",
    alt: "Cartoon of a wood privacy fence",
  },
  "deck-cost-edmonton": {
    src: "/guides/deck-cartoon.jpg",
    alt: "Cartoon of a wood deck with a rail",
  },
  "legal-basement-suite-edmonton": {
    src: "/guides/basement-cartoon.jpg",
    alt: "Cartoon of a basement being finished",
  },
  "best-time-to-build-edmonton": {
    src: "/guides/season-cartoon.jpg",
    alt: "Cartoon of a yard in clear summer weather",
  },
  "composite-vs-wood-deck": {
    src: "/guides/deck-materials-cartoon.jpg",
    alt: "Cartoon comparing wood boards and gray composite decking",
  },
  "prepare-property-for-a-crew": {
    src: "/guides/prep-cartoon.jpg",
    alt: "Cartoon of a yard cleared and ready for a crew",
  },
}

export const metadata: Metadata = pageMetadata({
  title: "Edmonton Fence, Deck & Suite Guides",
  description:
    "Plain-language guides on Edmonton fence and deck quotes, legal basement suites, building season, and how to compare a written estimate.",
  path: "/guides",
  keywords: ["Edmonton fence estimate", "deck builder Edmonton", "legal suite guide Edmonton"],
})

export default function GuidesPage() {
  const url = getSiteUrl()

  return (
    <main id="main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Edmonton project guides",
          url: `${url}/guides`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: guides.map((guide, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: guide.title,
              url: `${url}${guide.href}`,
            })),
          },
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <PageHero
        eyebrow="Guides"
        title="Timing, prep, and local building notes for Edmonton properties."
        text="These are planning notes, not a quote. The written estimate after a site visit is the number we stand behind."
        visual="yard"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Guides" },
        ]}
      />
      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => {
            const photo = guidePhotos[guide.slug]
            return (
              <li key={guide.slug} className="h-full">
                <Link
                  href={guide.href}
                  className="block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300"
                >
                  <span className="relative block aspect-[3/2] w-full overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-center"
                    />
                  </span>
                  <span className="block p-4">
                    <span className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase">
                      Updated {guide.updatedLabel} · {guide.minutes} min read
                    </span>
                    <h2 className="font-display mt-2 text-2xl text-balance text-slate-900">{guide.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{guide.description}</p>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}
