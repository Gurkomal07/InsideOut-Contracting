import Link from "next/link"

import { buttonClass } from "@/components/button-styles"
import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { TrustBadges } from "@/components/trust-badges"
import { services } from "@/data/services"
import { breadcrumbSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { serviceAreas, site } from "@/lib/site"

export const metadata = pageMetadata({
  title: "About Our Edmonton Crew",
  description:
    "InsideOut Contracting is an Edmonton exterior and renovation crew for fences, decks, legal basement suites, stairs, and landscaping across the Capital Region and in Red Deer.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="About"
        title="A local crew for the work Edmonton houses put off until the ground moves."
        text="InsideOut Contracting quotes fences, decks, basements, stairs, and yards together, so the post, the stair, and the downspout are planned as one property."
        visual="yard"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "About" },
        ]}
      />

      <section className="reveal mx-auto grid max-w-[100rem] gap-10 px-5 py-14 sm:px-8 lg:px-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5 text-base leading-7 text-slate-700">
          <p>
            Most of the calls are city lots: a lane fence in Summerside, a suite in a mature
            neighbourhood, a deck that no longer feels safe under snow. Longer lines, gates, and
            grades outside the Henday are the same crew.
          </p>
          <p>
            We write the scope before we start. Footings and fence posts are set with frost
            heave in mind. Basement suites are built to the items a reviewer actually checks.
          </p>
          <p>
            Winter does not close the book. Gates, exterior stairs, snow fence, and basement
            development keep going. Concrete, sod, and stain are booked for weather that will let
            them cure.
          </p>
          <p>
            Call {site.phone.display}, email{" "}
            <a className="font-semibold text-amber-800 hover:text-amber-900" href={site.email.href}>
              {site.email.display}
            </a>
            , or send the quote form. Name the community. Services and project notes are optional.
          </p>
          <Link href="/contact" className={buttonClass("primary")}>
            Request a free quote
          </Link>
        </div>
        <aside className="rounded-xl bg-slate-900 p-6 text-white">
          <p className="text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">Where we work</p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
            {serviceAreas.map((area) => (
              <li key={area.slug}>
                <Link className="font-semibold text-white hover:text-amber-400" href={area.href}>
                  {area.name}
                </Link>
                <span>. {area.note}</span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="mx-auto max-w-[100rem] px-5 pb-6 sm:px-8 lg:px-12">
        <TrustBadges />
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <h2 className="font-display text-3xl text-slate-900">What we quote</h2>
        <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
          {services.map((service) => (
            <li key={service.slug} className="py-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <Link href={service.href} className="font-semibold text-slate-900 hover:text-amber-800">
                  {service.name}
                </Link>
                <span className="text-sm text-slate-600">{service.cardText}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
