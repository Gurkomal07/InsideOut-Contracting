import Link from "next/link"

import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { serviceAreas } from "@/data/areas"
import { breadcrumbSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Edmonton, Capital Region & Red Deer Service Areas",
  description:
    "Fence, deck, basement, stair, and landscaping work in Edmonton, St. Albert, Sherwood Park, Spruce Grove, Leduc, Beaumont, and Red Deer.",
  path: "/areas",
  keywords: [
    "Edmonton contractor",
    "St. Albert fence company",
    "Sherwood Park landscaping",
    "Spruce Grove acreage fence",
    "Leduc deck builder",
    "Beaumont fence installation",
    "Red Deer fence company",
  ],
})

export default function AreasPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service areas", path: "/areas" },
        ])}
      />
      <PageHero
        eyebrow="Service area"
        title="Edmonton, the Capital Region, and Red Deer."
        text="City lots and acreages are both regular work. Red Deer is its own city, served from the Edmonton crew."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Service areas" },
        ]}
      />
      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <ul className="grid gap-4 md:grid-cols-2">
          {serviceAreas.map((area) => (
            <li key={area.slug}>
              <Link
                href={area.href}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white hover:border-amber-600"
              >
                <span className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-3xl text-slate-900">{area.name}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{area.heroText}</p>
                  <span className="mt-4 text-sm font-semibold text-amber-700">
                    Fences, decks, and yards in {area.name}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
