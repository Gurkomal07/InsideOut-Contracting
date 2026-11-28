import type { Metadata } from "next"
import Link from "next/link"

import { buttonClass } from "@/components/button-styles"
import { guides } from "@/data/guides"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Estimate request received",
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:px-12">
      <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase">Request received</p>
      <h1 className="font-display mt-3 text-4xl text-slate-900">We have the estimate request.</h1>
      <p className="mt-4 text-base leading-7 text-slate-700">
        The office will reply by phone or email to book a time on the property. This page is not a
        start date. If the job is urgent, call {site.phone.display} or email{" "}
        <a className="font-semibold text-amber-800 hover:text-amber-900" href={site.email.href}>
          {site.email.display}
        </a>
        .
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={site.phone.href} className={buttonClass("primary")}>
          Call {site.phone.display}
        </a>
        <Link href="/projects" className={buttonClass("secondary")}>
          Look at project scopes
        </Link>
      </div>
      <h2 className="font-display mt-12 text-2xl text-slate-900">While you wait</h2>
      <ul className="mt-4 space-y-2">
        {guides.slice(0, 3).map((guide) => (
          <li key={guide.slug}>
            <Link href={guide.href} className="font-semibold text-amber-800 hover:text-amber-900">
              {guide.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
