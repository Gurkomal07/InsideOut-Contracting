"use client"

import { buttonClass } from "@/components/button-styles"

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-24 sm:px-8 lg:px-12">
      <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase">Error</p>
      <h1 className="font-display mt-3 text-4xl text-slate-900">This page did not load.</h1>
      <p className="mt-4 max-w-md text-slate-600">
        Try again. If it keeps happening, use the phone number in the header and we will take the request directly.
      </p>
      <button type="button" className={buttonClass("primary", "mt-8 w-fit")} onClick={() => reset()}>
        Try again
      </button>
    </main>
  )
}
