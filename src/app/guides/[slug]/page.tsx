import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { FaqAccordion } from "@/components/faq-accordion"
import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { QuoteForm } from "@/components/quote-form"
import { getGuide, guides } from "@/data/guides"
import { serviceAreas } from "@/data/areas"
import { getService } from "@/data/services"
import { localServicePath } from "@/lib/paths"
import { breadcrumbSchema, faqSchema, guideSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { site } from "@/lib/site"

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return {}

  return pageMetadata({
    title: guide.metaTitle,
    description: guide.description,
    path: guide.href,
    keywords: guide.keywords,
  })
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()

  const service = getService(guide.service)
  const more = guides.filter((item) => item.slug !== guide.slug)

  return (
    <main id="main">
      <JsonLd data={guideSchema(guide)} />
      {guide.faqs.length > 0 ? <JsonLd data={faqSchema(guide.faqs)} /> : null}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: guide.href },
        ])}
      />
      <PageHero
        eyebrow={`${guide.minutes} min read · Updated ${guide.updatedLabel}`}
        title={guide.title}
        text={guide.description}
        visual={service?.icon}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides" },
          { name: guide.title },
        ]}
      />

      <article className="reveal mx-auto grid max-w-[100rem] gap-10 px-5 py-14 sm:px-8 lg:px-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm text-slate-500">
            By {site.legalName}, Edmonton · Updated {guide.updatedLabel}
          </p>
          <h2 className="font-display mt-8 text-3xl text-slate-900">{guide.answerHeading}</h2>
          <p className="mt-4 text-base leading-7 text-slate-700">{guide.answer}</p>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="font-display text-3xl text-slate-900">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-7 text-slate-700">
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="mt-10 rounded-2xl bg-slate-900 px-6 py-8 text-white">
            <h2 className="font-display text-2xl">Key takeaways</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-200">
              {guide.takeaways.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {guide.faqs.length > 0 ? (
            <section className="mt-10">
              <h2 className="font-display text-3xl text-slate-900">Questions</h2>
              <div className="mt-6">
                <FaqAccordion items={guide.faqs} />
              </div>
            </section>
          ) : null}
        </div>

        <div className="space-y-8">
          <QuoteForm id={`quote-${guide.slug}`} defaultServices={[guide.service]} />
          {service ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-2xl text-slate-900">Related pages</h2>
              <ul className="mt-4 space-y-2 text-sm font-semibold">
                <li>
                  <Link className="text-amber-800 hover:text-amber-900" href={service.href}>
                    {service.name}
                  </Link>
                </li>
                {serviceAreas.map((area) => (
                  <li key={area.slug}>
                    <Link
                      className="text-slate-800 hover:text-amber-800"
                      href={localServicePath(service.slug, area.slug)}
                    >
                      {service.name} in {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </article>

      <section className="reveal border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl text-slate-900">More guides</h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {more.map((item) => (
              <li key={item.slug}>
                <Link href={item.href} className="font-semibold text-slate-900 hover:text-amber-800">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
