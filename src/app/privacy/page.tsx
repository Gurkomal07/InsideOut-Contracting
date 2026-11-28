import type { Metadata } from "next"

import { JsonLd } from "@/components/json-ld"
import { PageHero } from "@/components/page-hero"
import { breadcrumbSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Estimate Privacy Policy",
  description:
    "How InsideOut Contracting handles the Edmonton estimate form: what we collect, why we collect it, and how to ask for deletion.",
  path: "/privacy",
})

export default function PrivacyPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <PageHero
        eyebrow="Privacy"
        title="What we do with an estimate request."
        text="The form exists so we can call you back about the property. It is not a mailing list."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Privacy" },
        ]}
      />
      <article className="mx-auto max-w-3xl space-y-8 px-5 py-14 text-base leading-7 text-slate-700 sm:px-8 lg:px-12">
        <section>
          <h2 className="font-display text-3xl text-slate-900">What the form collects</h2>
          <p className="mt-4">
            Name, email, phone, community, the services you select, and the project details you
            type. A hidden company-website field
            is there to catch automated spam. If it is filled in, the request is discarded and
            nothing is sent.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl text-slate-900">Why we collect it</h2>
          <p className="mt-4">
            We use those details to reply about the work and to book a site visit. The message is
            emailed to the office through our email provider. We do not sell the list, and we do
            not use the form for a newsletter.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl text-slate-900">How long it stays</h2>
          <p className="mt-4">
            Quote emails stay in the office inbox long enough to estimate the job and for our
            records of what was discussed. Ask us to delete a request and we will remove it from
            the inbox we control. Call {site.phone.display} or email{" "}
            <a className="font-semibold text-amber-800 hover:text-amber-900" href={site.email.href}>
              {site.email.display}
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl text-slate-900">What this site does not collect on purpose</h2>
          <p className="mt-4">
            There is no account, no payment on this website, and no street address stored from the
            form unless you type one into the project details. Hosting and analytics, if they are
            added later, will be named on this page.
          </p>
        </section>
      </article>
    </main>
  )
}
