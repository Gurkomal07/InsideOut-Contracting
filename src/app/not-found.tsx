import Link from "next/link"

import { buttonClass } from "@/components/button-styles"

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-24 sm:px-8 lg:px-12">
      <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase">404</p>
      <h1 className="font-display mt-3 text-4xl text-slate-900">That page is not on this site.</h1>
      <p className="mt-4 max-w-md text-slate-600">
        The address may be mistyped. The service pages, project gallery, and quote form are linked from the home page.
      </p>
      <Link href="/" className={buttonClass("primary", "mt-8 w-fit")}>
        Back to home
      </Link>
    </main>
  )
}
