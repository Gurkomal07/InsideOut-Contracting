import Link from "next/link"

import { BeforeWeArrive } from "@/components/before-we-arrive"
import { FaqAccordion } from "@/components/faq-accordion"
import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { QuoteForm } from "@/components/quote-form"
import { SectionHeading } from "@/components/section-heading"
import { TrustBadges } from "@/components/trust-badges"
import { getGuide } from "@/data/guides"
import { localPagesForArea, localPagesForService, type LocalServicePage } from "@/data/local-pages"
import { serviceAreas } from "@/data/areas"
import { breadcrumbSchema, faqSchema, localServiceSchema } from "@/lib/schema"
import { steps } from "@/lib/site"

export function LocalService({ page }: { page: LocalServicePage }) {
  const guide = getGuide(page.guide)
  const otherServices = localPagesForArea(page.area.slug).filter(
    (item) => item.service.slug !== page.service.slug,
  )
  const otherCities = localPagesForService(page.service.slug).filter(
    (item) => item.area.slug !== page.area.slug,
  )

  return (
    <>
      <JsonLd data={localServiceSchema(page)} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: page.service.name, path: page.service.href },
          { name: page.area.name, path: page.path },
        ])}
      />
      <PageHero
        eyebrow={`${page.area.name}, Alberta`}
        title={page.h1}
        text={page.hero}
        visual={page.service.icon}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: page.service.name, href: page.service.href },
          { name: page.area.name },
        ]}
      />

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <TrustBadges variant="strip" />
        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {page.bands.map((band) => (
            <div key={band.label} className="surface-card min-w-0 p-5">
              <dt className="text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase">{band.label}</dt>
              <dd className="font-display mt-2 text-2xl text-slate-900">{band.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 pb-12 sm:px-8 lg:px-12">
        <div className="rounded-[1.75rem] bg-slate-900 px-6 py-10 text-white sm:px-10">
          <h2 className="font-display text-3xl sm:text-4xl">{page.whoTitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-200">{page.who}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[100rem] gap-10 px-5 pb-14 sm:px-8 lg:px-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5 text-base leading-7 text-slate-700">
          {page.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <Link href={page.service.href} className="font-semibold text-amber-800 hover:text-amber-900">
              See the full {page.service.name.toLowerCase()} scope
            </Link>
            {" · "}
            <Link href={page.area.href} className="font-semibold text-amber-800 hover:text-amber-900">
              All trades in {page.area.name}
            </Link>
            {guide ? (
              <>
                {" · "}
                <Link href={guide.href} className="font-semibold text-amber-800 hover:text-amber-900">
                  {guide.title}
                </Link>
              </>
            ) : null}
          </p>
        </div>
        <QuoteForm id={`quote-${page.service.slug}-${page.area.slug}`} defaultServices={[page.service.slug]} />
      </section>

      <section className="reveal border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow={page.area.name}
            title={`What changes from one ${page.area.name} property to the next.`}
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.conditions.map((item, index) => (
              <li key={item.title} className="surface-card p-6">
                <p className="font-display text-3xl leading-none text-amber-600">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-3 text-2xl text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Neighbourhoods"
          title={`${page.service.name} across ${page.area.name}.`}
          text="The same crew covers these communities. The scope still follows the lot in front of us, not a generic city yard."
        />
        <ul className="mt-8 flex flex-wrap gap-2">
          {page.places.map((place) => (
            <li key={place} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-200">
              {place}
            </li>
          ))}
        </ul>
      </section>

      <section className="reveal border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-amber-700 uppercase">Season</p>
          <h2 className="font-display mt-2 text-3xl text-slate-900">{page.timingTitle}</h2>
          <p className="surface-card mt-6 max-w-3xl p-5 text-sm leading-7 text-slate-700">{page.timing}</p>
        </div>
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="How an estimate works" title="Measured first. Material after." />
        <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number} className="surface-card p-5">
              <p className="font-display text-4xl leading-none text-amber-600">{step.number}</p>
              <h3 className="mt-3 font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <BeforeWeArrive prepare={page.service.prepare} />

      <section className="reveal mx-auto max-w-[100rem] px-5 pb-14 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Questions" title={`${page.service.name} in ${page.area.name}`} />
        <div className="mt-8">
          <FaqAccordion items={page.faqs} />
        </div>
      </section>

      <section className="reveal border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 py-14 sm:px-8 lg:px-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-slate-900">Other trades in {page.area.name}</h2>
            <ul className="mt-5 space-y-3">
              {otherServices.map((item) => (
                <li key={item.href} className="surface-card p-4">
                  <Link href={item.href} className="font-semibold text-slate-900 hover:text-amber-800">
                    {item.service.name} in {page.area.name}
                  </Link>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{page.area.serviceNotes[item.service.slug]}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl text-slate-900">{page.service.name} in nearby communities</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {otherCities.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex rounded-full bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-200 hover:ring-amber-600"
                  >
                    {item.area.name}
                  </Link>
                </li>
              ))}
              {serviceAreas.map((area) =>
                area.slug === page.area.slug ? (
                  <li key={area.slug}>
                    <Link
                      href={area.href}
                      className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                    >
                      {area.name} overview
                    </Link>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
