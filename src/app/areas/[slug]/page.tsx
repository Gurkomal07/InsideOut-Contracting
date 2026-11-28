import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { FaqAccordion } from "@/components/faq-accordion"
import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { QuoteForm } from "@/components/quote-form"
import { SectionHeading } from "@/components/section-heading"
import { getServiceArea, serviceAreas } from "@/data/areas"
import { localServicePath } from "@/lib/paths"
import { services } from "@/data/services"
import { areaPageSchema, breadcrumbSchema, faqSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"

export function generateStaticParams() {
  return serviceAreas.map((area) => ({ slug: area.slug }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const area = getServiceArea(slug)
  if (!area) return {}

  return pageMetadata({
    title: area.metaTitle,
    description: area.metaDescription,
    path: area.href,
    keywords: area.keywords,
  })
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const area = getServiceArea(slug)
  if (!area) notFound()

  const others = serviceAreas.filter((item) => item.slug !== area.slug)

  return (
    <main id="main">
      <JsonLd data={areaPageSchema(area)} />
      <JsonLd data={faqSchema(area.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service areas", path: "/areas" },
          { name: area.name, path: area.href },
        ])}
      />
      <PageHero
        eyebrow={`${area.name}, Alberta`}
        title={area.heroTitle}
        text={area.heroText}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Service areas", href: "/areas" },
          { name: area.name },
        ]}
      />

      <section className="reveal mx-auto grid max-w-[100rem] gap-8 px-5 py-14 sm:px-8 lg:px-12 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5 text-base leading-7 text-slate-700">
          {area.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="grid items-stretch gap-4">
          {area.facts.map((fact, index) => (
            <li
              key={fact.title}
              className="surface-card flex h-full min-h-[218px] min-w-0 flex-col p-5 sm:min-h-[146px] md:min-h-[122px] lg:min-h-[194px] xl:min-h-[170px] 2xl:min-h-[146px]"
            >
              <p className="font-display text-3xl leading-none text-amber-600">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 font-semibold text-slate-900">{fact.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{fact.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="reveal border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Services"
            title={`What we quote in ${area.name}.`}
            text="Open a service for the full scope, then add it to one estimate if the property needs more than one trade."
          />
          <ul className="mt-8 grid items-stretch gap-4 sm:grid-cols-2">
            {services.map((service, index) => (
              <li
                key={service.slug}
                className="surface-card lift flex h-full min-h-[250px] min-w-0 flex-col md:min-h-[218px] lg:min-h-[162px]"
              >
                <Link
                  href={localServicePath(service.slug, area.slug)}
                  className="group flex h-full w-full flex-col p-5 hover:text-amber-800"
                >
                  <span className="font-display text-3xl leading-none text-amber-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display mt-2 block text-2xl text-slate-900">
                    {service.name} in {area.name}
                  </span>
                  <span className="mt-2 block flex-1 text-sm leading-6 text-slate-600">{area.serviceNotes[service.slug]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Questions"
          title={`Before you book a visit in ${area.name}.`}
        />
        <div className="mt-8">
          <FaqAccordion idPrefix={`${area.slug}-faq`} items={area.faqs} />
        </div>
      </section>

      <section className="bg-slate-100">
        <div className="mx-auto grid max-w-[100rem] gap-8 px-5 py-14 sm:px-8 lg:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Free estimate"
            title={`Tell us about the ${area.name} property.`}
            text="Services and project details are optional. We reply to book the site visit."
          />
          <QuoteForm id={`quote-${area.slug}`} />
        </div>
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Also nearby" title="Other communities we cover." />
        <ul className="mt-8 grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((item) => (
            <li key={item.slug} className="flex h-full min-w-0">
              <Link
                href={item.href}
                className="surface-card lift flex h-full w-full min-h-[110px] flex-col p-4"
              >
                <span className="font-semibold text-slate-900">{item.name}</span>
                <span className="mt-1 block min-h-12 flex-1 text-sm leading-6 text-slate-600">{item.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
