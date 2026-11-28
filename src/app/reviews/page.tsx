import type { Metadata } from "next"
import Link from "next/link"

import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { buttonClass } from "@/components/button-styles"
import { breadcrumbSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Edmonton Project References",
  description:
    "What an InsideOut walkthrough includes, and how to ask for recent local references. We do not publish star ratings we cannot verify.",
  path: "/reviews",
  keywords: ["Edmonton fence contractor reviews", "deck builder references Edmonton"],
})

const checks = [
  {
    title: "A written scope before the start",
    body: "Materials, measurements, gates or rail, and haul-away are on the estimate. A verbal “about that much” is not the quote.",
  },
  {
    title: "A walkthrough before we leave",
    body: "We walk the finished fence, deck, suite, stair, or yard with you and deal with what is actually wrong, not with a list we hoped you would not notice.",
  },
  {
    title: "References when you ask",
    body: "On a real quote we can connect you with recent customers who have agreed to talk. That is a better check than a rating we invented for the website.",
  },
]

export default function ReviewsPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />
      <PageHero
        eyebrow="References"
        title="Ask us for recent local work. We will not invent a star rating."
        text="This company does not have a public review count printed here, because a made-up Google score helps nobody choose a contractor. The walkthrough and a reference from a recent job are the checks we can actually offer."
        visual="yard"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Reviews" },
        ]}
      />
      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <ul className="grid gap-4 lg:grid-cols-3">
          {checks.map((item) => (
            <li key={item.title} className="trade-card min-w-0 rounded-2xl bg-white p-6 ring-1 ring-slate-200">
              <h2 className="font-display text-2xl text-slate-900">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact" className={buttonClass("primary")}>
            Request an estimate
          </Link>
          <a href={site.phone.href} className={buttonClass("secondary")}>
            Call {site.phone.display}
          </a>
          <Link href="/projects" className={buttonClass("dark")}>
            See project scopes
          </Link>
        </div>
      </section>
    </main>
  )
}
