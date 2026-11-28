import Link from "next/link"

import { JsonLd } from "@/components/json-ld"
import { services } from "@/data/services"
import { QuoteForm } from "@/components/quote-form"
import { PageHero } from "@/components/page-hero"
import { breadcrumbSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { serviceAreas, site } from "@/lib/site"

export const metadata = pageMetadata({
  title: "Free Quote in Edmonton",
  description:
    "Free estimate for fencing, decks, basement suites, stairs, or landscaping in Edmonton and nearby acreages. Name the community and we will book the site visit.",
  path: "/contact",
  keywords: ["free fence quote Edmonton", "deck estimate Edmonton", "basement suite quote"],
})

export default function ContactPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Free quote", path: "/contact" },
        ])}
      />
      <PageHero
        eyebrow="Free quote"
        title="Tell us what the property needs."
        text="Name the community. Services and project details are optional. We reply to book the site visit."
        visual="yard"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Free quote" },
        ]}
      />

      <section className="mx-auto grid max-w-[100rem] gap-10 px-5 py-14 sm:px-8 lg:px-12 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="space-y-8">
          <div>
            <h2 className="font-display text-2xl text-slate-900">Office</h2>
            <address className="mt-3 text-sm leading-6 text-slate-600 not-italic">
              {site.name}
              <br />
              <a className="hover:text-slate-900" href={site.address.mapsHref}>
                {site.address.display}
              </a>
              <br />
              <a className="font-semibold text-amber-700 hover:text-amber-800" href={site.phone.href}>
                {site.phone.display}
              </a>
            </address>
            <p className="mt-1">
              <a className="text-sm text-slate-700 hover:text-slate-900" href={site.email.href}>
                {site.email.display}
              </a>
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-slate-900">Hours</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {site.hours.map((row) => (
                <li key={row.days}>
                  <span className="font-semibold text-slate-900">{row.days}. </span>
                  {row.time}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl text-slate-900">Communities</h2>
            <ul className="mt-3 space-y-4 text-sm text-slate-600">
              {serviceAreas.map((area) => (
                <li key={area.slug}>
                  <Link className="font-semibold text-slate-900 hover:text-amber-800" href={area.href}>
                    {area.name}
                  </Link>
                  <span>. {area.note}</span>
                  <ul className="mt-1 space-y-1">
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          className="font-semibold text-amber-800 hover:text-amber-950"
                          href={`/services/${service.slug}/${area.slug}`}
                        >
                          {service.name} in {area.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <QuoteForm id="contact-quote" />
      </section>
    </main>
  )
}
