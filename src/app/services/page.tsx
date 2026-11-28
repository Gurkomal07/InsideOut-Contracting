import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { tradeSpecs } from "@/components/trade-panel"
import { serviceCardPhotos, services } from "@/data/services"
import { serviceAreas } from "@/lib/site"
import { breadcrumbSchema, serviceListSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Edmonton Exterior & Renovation Services",
  description:
    "Fencing, decks, legal basement suites, custom stairs, and landscaping for Edmonton, the Capital Region, and Red Deer. One crew, one written estimate.",
  path: "/services",
  keywords: [
    "Edmonton exterior contractor",
    "fence and deck builder Edmonton",
    "basement suite contractor Edmonton",
    "landscaping and fencing Edmonton",
  ],
})

export default function ServicesPage() {
  return (
    <main id="main">
      <JsonLd data={serviceListSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <PageHero
        eyebrow="Services"
        title="Five trades for the outside and the lower level of the house."
        text="Fences, decks, legal suites, stairs, and yards. Add more than one to the same estimate when they share a property."
        visual="yard"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services" },
        ]}
      />
      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <ul className="grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const photo = serviceCardPhotos[service.slug]
            return (
              <li key={service.slug} className="flex min-w-0">
                <Link
                  href={service.href}
                  className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-200 ease-out hover:-translate-y-0.5 hover:border-amber-300 hover:text-amber-800 hover:shadow-md"
                >
                  <span className="relative block aspect-video w-full shrink-0 overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      unoptimized
                      sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-center"
                    />
                  </span>
                  <span className="flex min-h-[28rem] flex-1 flex-col px-5 py-5">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-amber-700 uppercase">
                      {tradeSpecs[service.icon].kicker}
                    </span>
                    <h2 className="font-display mt-2 min-h-[6.75rem] text-3xl leading-9 text-slate-900">
                      {service.name}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{service.intro}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-amber-700">
                      Full scope
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
      <section className="reveal border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl text-slate-900">Where the work is quoted</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {serviceAreas.map((area) => (
              <li key={area.slug}>
                <Link
                  href={area.href}
                  className="inline-flex rounded-full bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100"
                >
                  {area.name} contractor
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}