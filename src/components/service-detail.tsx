import Image from "next/image"
import Link from "next/link"
import { Fragment } from "react"
import { ArrowRight } from "lucide-react"

import { BeforeWeArrive } from "@/components/before-we-arrive"
import { FaqAccordion } from "@/components/faq-accordion"
import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { QuoteForm } from "@/components/quote-form"
import { SectionHeading } from "@/components/section-heading"
import { ServiceCityLinks } from "@/components/service-city-links"
import { services, type Service, type ServiceIcon } from "@/data/services"
import { TrustBadges } from "@/components/trust-badges"
import { buttonClass } from "@/components/button-styles"
import { guides } from "@/data/guides"
import { projectsForService } from "@/data/projects"
import { serviceAreas } from "@/lib/site"
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema"

const tradePhotos: Record<ServiceIcon, { src: string; alt: string }> = {
  fence: {
    src: "/guides/fence-cartoon.jpg",
    alt: "Cartoon of a wood privacy fence",
  },
  deck: {
    src: "/guides/deck-cartoon.jpg",
    alt: "Cartoon of a wood deck with a rail",
  },
  basement: {
    src: "/guides/basement-cartoon.jpg",
    alt: "Cartoon of a basement being finished",
  },
  stairs: {
    src: "/guides/basement-cartoon.jpg",
    alt: "Cartoon of a basement being finished",
  },
  landscape: {
    src: "/guides/season-cartoon.jpg",
    alt: "Cartoon of a yard in clear summer weather",
  },
}

export function ServiceDetail({ service }: { service: Service }) {
  const related = services.filter((item) => item.slug !== service.slug)
  const photos = projectsForService(service.slug)
  const photoGrid =
    photos.length <= 1
      ? "mt-8 grid max-w-xl gap-4"
      : photos.length === 2
        ? "mt-8 grid gap-4 sm:grid-cols-2"
        : photos.length === 3
          ? "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          : "mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
  const photoSizes =
    photos.length <= 1
      ? "(min-width: 640px) 36rem, 100vw"
      : photos.length === 2
        ? "(min-width: 640px) 50vw, 100vw"
        : photos.length === 3
          ? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          : "(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
  const extraGuideSlugs: Partial<Record<Service["slug"], readonly string[]>> = {
    stairs: ["prepare-property-for-a-crew", "best-time-to-build-edmonton"],
  }
  const relatedGuides = guides.filter(
    (guide) => guide.service === service.slug || extraGuideSlugs[service.slug]?.includes(guide.slug),
  )
  const pauseAfter = Math.ceil(service.groups.length / 2) - 1
  const lastGroupOnSlate = (service.groups.length - 1) % 2 === 1

  return (
    <article>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(service.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: service.href },
        ])}
      />
      <PageHero
        eyebrow={service.heroEyebrow}
        title={service.heroTitle}
        text={service.heroText}
        visual={service.icon}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.name },
        ]}
      />

      <div className="mx-auto max-w-[100rem] px-5 py-10 sm:px-8 lg:px-12">
        <TrustBadges />
      </div>

      <section className="reveal mx-auto grid max-w-[100rem] gap-10 px-5 pb-6 sm:px-8 lg:px-12 lg:grid-cols-[1.4fr_0.8fr] lg:items-start">
        <div>
          <p className="text-lg leading-8 text-slate-700">{service.intro}</p>
          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
            {service.groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100"
              >
                {group.title}
              </a>
            ))}
            <a
              href="#before-we-arrive"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100"
            >
              Before we arrive
            </a>
            <a
              href="#service-faq"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100"
            >
              Questions
            </a>
          </nav>
        </div>
        <aside className="rounded-xl bg-slate-900 p-6 text-white">
          <p className="text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">On this property</p>
          <ul className="mt-4 space-y-4">
            {service.localNotes.map((note) => (
              <li key={note.title}>
                <p className="font-semibold">{note.title}</p>
                <p className="mt-1 text-sm leading-6 text-slate-300">{note.body}</p>
              </li>
            ))}
          </ul>
          <Link href="/contact" className={buttonClass("primary", "mt-6 w-full")}>
            Get a free quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
      </section>

      {photos.length > 0 ? (
        <section className="reveal border-y border-slate-200 bg-slate-50" aria-label="Photos from the job">
          <div className="mx-auto max-w-[100rem] px-5 py-12 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Recent work"
              title="Photos from the job."
              text={
                service.slug === "basements"
                  ? "A basement stair with open storage shelves and a wood handrail."
                  : "Edmonton-area work. The project gallery has the rest of the set."
              }
            />
            <Link href="/projects" className="text-sm font-semibold text-amber-700 hover:text-amber-800">
              Project gallery
            </Link>
          </div>
          <ul className={photoGrid}>
            {photos.map((project) => (
              <li key={project.id} className="surface-card overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    className="object-cover"
                    sizes={photoSizes}
                  />
                </div>
                <p className="p-4 text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-slate-900">{project.title}.</span> {project.summary}
                </p>
              </li>
            ))}
          </ul>
          </div>
        </section>
      ) : null}

      {service.groups.map((group, index) => (
        <Fragment key={group.id}>
          <section
            id={group.id}
            className={index % 2 === 0 ? "reveal bg-white" : "reveal border-y border-slate-200 bg-slate-50"}
          >
            <div className="mx-auto max-w-[100rem] px-5 py-12 sm:px-8 lg:px-12">
              <div className="surface-card p-6 sm:p-8">
                <div className="flex items-start gap-4 sm:gap-5">
                  <p className="font-display text-4xl leading-none text-amber-600">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-amber-700 uppercase">Scope</p>
                    <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                      {group.title}
                    </h2>
                    <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{group.lede}</p>
                  </div>
                </div>
                {group.checklist ? (
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {group.checklist.map((item, itemIndex) => (
                      <li key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <p className="font-display text-2xl leading-none text-amber-600">
                          {String(itemIndex + 1).padStart(2, "0")}
                        </p>
                        <p className="mt-2 text-sm font-semibold text-slate-900">{item.label}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-700">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {group.offerings.map((offering, offeringIndex) => (
                    <li key={offering.name} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                      <p className="font-display text-2xl leading-none text-amber-600">
                        {String(offeringIndex + 1).padStart(2, "0")}
                      </p>
                      <h3 className="font-display mt-2 text-xl text-slate-900">{offering.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{offering.summary}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
          {index === pauseAfter ? (
            <aside aria-label="Worth knowing" className="mx-auto max-w-[100rem] px-5 py-8 sm:px-8 lg:px-12">
              <p className="border-l-4 border-amber-600 bg-slate-100 px-5 py-4">
                <span className="text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase">Worth knowing</span>
                <span className="mt-1 block max-w-3xl text-lg leading-7 text-slate-900">{service.sectionNote}</span>
              </p>
            </aside>
          ) : null}
        </Fragment>
      ))}

      <BeforeWeArrive prepare={service.prepare} band={lastGroupOnSlate ? "white" : "slate"} />

      <section className={lastGroupOnSlate ? "reveal border-y border-slate-200 bg-slate-50" : "reveal bg-white"}>
        <div className="mx-auto max-w-[100rem] px-5 py-12 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="By community"
            title={`${service.name} by community.`}
            text="Each link is a page written for that city: the lots, and the way this trade is usually built there."
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => (
              <li key={area.slug} className="surface-card lift p-5">
                <h3 className="font-display text-2xl text-slate-900">
                  <Link href={`/services/${service.slug}/${area.slug}`} className="hover:text-amber-800">
                    {service.name} in {area.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{area.serviceNotes[service.slug]}</p>
              </li>
            ))}
          </ul>
          {relatedGuides.length > 0 ? (
            <div className="mt-8">
              <h3 className="text-sm font-semibold tracking-[0.16em] text-amber-700 uppercase">Related guides</h3>
              <ul className="mt-3 flex flex-wrap gap-3">
                {relatedGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link href={guide.href} className="text-sm font-semibold text-slate-900 hover:text-amber-800">
                      {guide.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <section
        id="service-faq"
        className={lastGroupOnSlate ? "reveal bg-white" : "reveal border-y border-slate-200 bg-slate-50"}
      >
        <div className="mx-auto max-w-[100rem] px-5 py-12 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Questions"
            title={`Common questions about ${service.name.toLowerCase()}`}
          />
          <div className="surface-card mt-8 px-5 sm:px-6">
            <FaqAccordion idPrefix={`${service.slug}-faq`} items={service.faqs} />
          </div>
        </div>
      </section>

      <section className="bg-slate-100">
        <div className="mx-auto grid max-w-[100rem] gap-8 px-5 py-14 sm:px-8 lg:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Estimate"
            title="Add this scope to a free quote."
            text="Include other trades if the property needs them. A fence, a deck, and the yard grading can be one visit."
          />
          <QuoteForm defaultServices={[service.slug]} />
        </div>
      </section>

      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Also on the crew list" title="The rest of the work we quote." />
        <ul className="mt-6 grid auto-rows-fr items-stretch gap-3 sm:grid-cols-2">
          {related.map((item) => (
            <li key={item.slug} className="surface-card lift flex h-full min-w-0 flex-col overflow-hidden">
              <Link href={item.href} className="group block hover:text-amber-800">
                <span className="relative block aspect-[2/1] w-full overflow-hidden">
                  <Image
                    src={tradePhotos[item.icon].src}
                    alt={tradePhotos[item.icon].alt}
                    fill
                    unoptimized
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </span>
                <span className="block px-3 pt-3">
                  <span className="block text-sm font-semibold text-slate-900">{item.name}</span>
                  <span className="mt-1 block text-sm leading-5 text-slate-600">{item.cardText}</span>
                </span>
              </Link>
              <div className="mt-auto px-3 pt-2 pb-3">
                <ServiceCityLinks service={item.slug} serviceName={item.name} compact />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
