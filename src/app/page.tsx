import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"

import { buttonClass } from "@/components/button-styles"
import { PhotoBanner } from "@/components/photo-banner"
import { FaqAccordion } from "@/components/faq-accordion"
import { JsonLd } from "@/components/json-ld"
import { QuoteForm } from "@/components/quote-form"
import { SectionHeading } from "@/components/section-heading"
import { JobRail, tradeSpecs } from "@/components/trade-panel"
import { TrustBadges } from "@/components/trust-badges"
import { guides } from "@/data/guides"
import { featuredProjects } from "@/data/projects"
import { serviceCardPhotos, services } from "@/data/services"
import { faqSchema, serviceListSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { homeFaqs, reasons, serviceAreas, site, steps } from "@/lib/site"

const cityCardPhotos: Record<string, { src: string; alt: string }> = {
  edmonton: {
    src: "/cities/edmonton.jpg",
    alt: "Downtown Edmonton and the Walterdale Bridge at night",
  },
  "st-albert": {
    src: "/cities/st-albert.jpg",
    alt: "Downtown St. Albert",
  },
  "sherwood-park": {
    src: "/cities/sherwood-park.jpg",
    alt: "Houses along a lake in Sherwood Park",
  },
  "spruce-grove": {
    src: "/cities/spruce-grove.jpg",
    alt: "Spruce Grove City Hall",
  },
  leduc: {
    src: "/cities/leduc.jpg",
    alt: "The Alberta Wheat Pool elevator in Leduc",
  },
  beaumont: {
    src: "/cities/beaumont.jpg",
    alt: "St. Vital Church in Beaumont",
  },
  "red-deer": {
    src: "/cities/red-deer.jpg",
    alt: "Downtown Red Deer and the river from the air",
  },
}

export const metadata = pageMetadata({
  title: `Edmonton Fences, Decks, Suites & Landscaping | ${site.shortName}`,
  description: site.description,
  path: "/",
  absolute: true,
  keywords: [
    "Edmonton fence company",
    "deck builder Edmonton",
    "legal basement suite Edmonton",
    "landscaping Edmonton",
    "acreage fencing Alberta",
    "St. Albert deck builder",
    "Sherwood Park landscaping",
  ],
})

export default function HomePage() {
  const featured = featuredProjects()

  return (
    <main id="main" className="bg-white">
      <JsonLd data={faqSchema(homeFaqs)} />
      <JsonLd data={serviceListSchema()} />

      <section className="px-5 pt-6 pb-2 sm:px-8 sm:pt-8 sm:pb-4 lg:px-12 lg:pt-10">
        <PhotoBanner
          src="/services/stairs-crew.jpg"
          alt="Crew building an interior stair"
          priority
          className="mx-auto min-h-[26rem] max-w-[100rem] rounded-[1.75rem] shadow-xl shadow-slate-900/10 sm:min-h-[32rem] lg:min-h-[36rem]"
        >
          <div className="flex min-h-[26rem] max-w-3xl flex-col justify-center px-5 py-10 sm:min-h-[32rem] sm:px-10 sm:py-12 lg:min-h-[36rem] lg:px-14 lg:py-16">
            <p className="rise text-xs font-semibold tracking-[0.22em] text-amber-400 uppercase">
              Edmonton and surrounding acreages
            </p>
            <h1 className="rise rise-d1 font-display mt-3 max-w-xl text-[2.15rem] leading-[1.05] font-semibold text-balance sm:mt-4 sm:text-5xl lg:text-6xl">
              Edmonton fences, decks, and yards.{" "}
              <span className="text-amber-400">Built to stay straight.</span>
            </h1>
            <p className="rise rise-d2 mt-4 max-w-xl text-base leading-7 text-slate-200 sm:mt-6 sm:text-lg sm:leading-8">
              One crew for fencing, decks, legal basement suites, stairs, and landscaping in
              Edmonton, St. Albert, Sherwood Park, Spruce Grove, Leduc, Beaumont, and Red Deer,
              plus the acreages around those communities.
            </p>
            <div className="rise rise-d3 mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href="#estimate" className={buttonClass("primary", "w-full sm:w-auto")}>
                Free estimate
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={site.phone.href} className={buttonClass("ghost", "w-full sm:w-auto")}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                {site.phone.display}
              </a>
            </div>
          </div>
        </PhotoBanner>
      </section>

      <section className="mx-auto max-w-[100rem] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <TrustBadges variant="strip" />
      </section>

      <section id="services" className="reveal mx-auto max-w-[100rem] px-5 pb-14 sm:px-8 sm:pb-20 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
            Fences · Decks · Suites · Stairs · Yards
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-balance text-slate-900 sm:text-5xl">
            <span className="text-amber-600">Premium</span> work for the whole property
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Five trades, one written scope. Add a fence, a deck, and the yard to the same visit
            when they share a lot.
          </p>
        </div>
        <ul className="mt-10 grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const photo = serviceCardPhotos[service.slug]
            return (
              <li key={service.slug} className="flex min-w-0">
                <Link
                  href={service.href}
                  className="surface-card lift group flex h-full w-full flex-col overflow-hidden"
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
                  <span className="flex min-h-56 flex-1 flex-col px-5 py-5">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-amber-700 uppercase">
                      {tradeSpecs[service.icon].kicker}
                    </span>
                    <span className="mt-1 flex items-start justify-between gap-3">
                      <span className="font-display min-h-24 text-2xl leading-8 text-slate-900">{service.name}</span>
                      <ArrowRight
                        className="mt-2 h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-amber-700"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-2 block min-h-12 text-sm leading-6 text-slate-600">{service.cardText}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="reveal border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <SectionHeading
            eyebrow="How an estimate works"
            title="Measured first. Material after."
          />
          <JobRail className="mt-8" />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.number} className="surface-card min-w-0 p-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-amber-700 uppercase">
                  {["The lot", "The measure", "The order", "The build"][index]}
                </p>
                <p className="font-display mt-3 text-4xl leading-none text-amber-600">{step.number}</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <PhotoBanner src="/services/decks-crew.jpg" alt="InsideOut crew building a wood deck beside a house" className="rounded-[1.75rem]">
          <div className="grid min-h-56 items-center gap-8 px-5 py-10 sm:min-h-64 sm:px-10 lg:grid-cols-[1.3fr_0.7fr] lg:py-14">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">One property</p>
              <h2 className="font-display mt-3 text-3xl sm:text-4xl">
                Fence, deck, and yard on the same visit.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                Neighbours can book together, and a single lot can carry more than one trade. We
                measure everything that shares the property so the posts, the stair, and the grade
                are planned once.
              </p>
            </div>
            <Link href="/contact" className={buttonClass("primary", "w-full sm:w-auto lg:justify-self-end")}>
              Build the quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </PhotoBanner>
      </section>

      <section className="reveal border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <SectionHeading
            eyebrow="Why homeowners call"
            title="Built for Edmonton clay and a long freeze."
          />
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {reasons.map((reason, index) => (
              <li key={reason.title} className="surface-card min-w-0 p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-amber-700 uppercase">
                  {["Frost", "Coverage", "The quote", "The season"][index]}
                </p>
                <p className="font-display mt-3 text-4xl leading-none text-amber-600">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-3 text-2xl text-slate-900">{reason.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{reason.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading
          eyebrow="Who it is for"
          title="Homeowners, acreages, suites, and the trades around them."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["Homeowners", "Lane fence", "A lane fence, a deck that heaved, or a stair that ices over. One written scope."],
            ["Acreage owners", "Posts and gates", "Longer lines, farm gates, drainage, and a crew that already drives the county roads."],
            ["Suite owners", "Basement suites", "A legal secondary suite or a basement finish."],
            ["Builders", "Stairs and decks", "Decks, stairs, suites, and yard work sequenced with the rest of the renovation."],
          ].map(([title, kicker, body]) => (
            <li key={title} className="surface-card h-full min-w-0 p-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-amber-700 uppercase">{kicker}</p>
              <h3 className="font-display mt-2 text-2xl text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="reveal border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <PhotoBanner
          src="/services/landscaping-crew.jpg"
          alt="InsideOut crew planting a yard along a wood fence"
          className="rounded-[1.75rem]"
        >
          <div className="max-w-3xl px-5 py-12 sm:px-10 sm:py-16">
            <h2 className="font-display text-3xl text-balance sm:text-4xl">
              Who builds fences, decks, and suites in Edmonton?
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-200">
              {site.legalName} is an Edmonton contractor for fences, decks, legal basement suites,
              stairs, and landscaping in Edmonton, St. Albert, Sherwood Park, Spruce Grove, Leduc,
              Beaumont, and Red Deer, including acreages around those communities. Estimates are written and
              free after a site visit. Call {site.phone.display}.
            </p>
          </div>
        </PhotoBanner>
        </div>
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Recent work"
            title="Fences, decks, and stairs."
            text="Photos from jobs in the Edmonton area. The project gallery has the full set."
          />
          <Link href="/projects" className="text-sm font-semibold text-amber-700 hover:text-amber-800">
            Open the project gallery
          </Link>
        </div>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((project) => (
            <li key={project.id}>
              <Link
                href={`/services/${project.service}`}
                className="surface-card lift group block min-w-0 overflow-hidden"
              >
                <span className="relative block aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                </span>
                <span className="block px-5 py-4">
                  <span className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase">
                    {project.location}
                  </span>
                  <span className="font-display mt-2 block text-2xl text-slate-900 group-hover:text-amber-800">
                    {project.title}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">{project.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="reveal border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <SectionHeading
            eyebrow="Service area"
            title="Edmonton, the Capital Region, and Red Deer."
            text="Acreages in Parkland, Strathcona, Leduc, Sturgeon, and Red Deer counties are on the same crew list as an in-town lot. Red Deer work is a trip from the Edmonton base."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => {
              const photo = cityCardPhotos[area.slug]
              return (
                <li key={area.slug}>
                  <Link
                    href={area.href}
                    className="surface-card lift block h-full overflow-hidden"
                  >
                    <span className="relative block aspect-video w-full overflow-hidden">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        unoptimized
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-center"
                      />
                    </span>
                    <span className="block p-5">
                      <span className="font-display block text-2xl text-slate-900">{area.name}</span>
                      <span className="mt-2 block text-sm leading-6 text-slate-600">{area.note}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
          <p className="mt-6 text-xs leading-5 text-slate-500">
            City photos via Wikimedia Commons. Edmonton: Chris Woodrich, CC BY-SA 4.0. St. Albert:
            WinterforceMedia, CC0. Sherwood Park: Thankyoubaby, CC BY-SA 3.0. Spruce Grove: Tara
            Zieminek, public domain. Leduc: Wilson Hui, CC BY 2.0. Beaumont: WinterforceMedia, public
            domain. Red Deer: Waynercook, public domain.
          </p>
        </div>
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Guides"
            title="Timing and the building season."
            text="Planning notes for Edmonton properties. The written estimate is still the number that counts."
          />
          <Link href="/guides" className="text-sm font-semibold text-amber-700 hover:text-amber-800">
            All guides
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {guides.slice(0, 3).map((guide) => (
            <li key={guide.slug}>
              <Link
                href={guide.href}
                className="surface-card lift block h-full p-5"
              >
                <h3 className="font-display text-2xl text-slate-900">{guide.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{guide.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="reveal border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <SectionHeading eyebrow="Questions" title="Before you book the visit." />
          <div className="surface-card mt-8 px-5 sm:px-6">
            <FaqAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      <section id="estimate" className="px-5 pb-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[45rem] rounded-[1.5rem] bg-slate-900 px-4 py-6 sm:px-6 sm:py-8">
          <SectionHeading
            eyebrow="Free estimate"
            title="Tell us the lot, the acreage, and the work."
            text="Services and project details are optional. We reply by phone or email with a time for the site visit."
            invert
          />
          <dl className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-white">Phone</dt>
              <dd>
                <a className="hover:text-amber-400" href={site.phone.href}>
                  {site.phone.display}
                </a>
              </dd>
              <dt className="mt-3 font-semibold text-white">Email</dt>
              <dd>
                <a className="hover:text-amber-400" href={site.email.href}>
                  {site.email.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-white">Hours</dt>
              <dd>Monday–Saturday, 8:00 a.m. to 8:00 p.m. Sunday closed.</dd>
            </div>
          </dl>
          <div className="mt-5">
            <QuoteForm id="estimate-form" />
          </div>
        </div>
      </section>
    </main>
  )
}
