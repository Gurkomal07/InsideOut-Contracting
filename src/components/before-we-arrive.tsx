import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { SectionHeading } from "@/components/section-heading"
import type { ServicePrep } from "@/data/services"

export function BeforeWeArrive({
  prepare,
  band = "slate",
}: {
  prepare: ServicePrep
  band?: "white" | "slate"
}) {
  const columns = [
    { title: "Before the site visit", items: prepare.visit },
    { title: "Before the start date", items: prepare.start },
  ]

  return (
    <section
      id="before-we-arrive"
      className={band === "slate" ? "reveal border-y border-slate-200 bg-slate-50" : "reveal bg-white"}
    >
      <div className="mx-auto max-w-[100rem] px-5 py-12 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Before we arrive"
          title="What to have ready before the crew arrives."
          text="A short list for the site visit, and another for the morning work starts. The property guide covers the same idea in more detail."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {columns.map((column, index) => (
            <div key={column.title} className="surface-card p-5 sm:p-6">
              <p className="font-display text-4xl leading-none text-amber-600">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display mt-3 text-2xl text-slate-900">{column.title}</h3>
              <ol className="mt-4 space-y-3">
                {column.items.map((item, itemIndex) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                    <span className="font-display w-7 shrink-0 text-amber-600">
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <Link
          href="/guides/prepare-property-for-a-crew"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-800 hover:text-amber-900"
        >
          How to prepare the property for a crew
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
