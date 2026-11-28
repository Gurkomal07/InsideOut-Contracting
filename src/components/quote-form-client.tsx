"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { Check } from "lucide-react"

import { buttonClass } from "@/components/button-styles"
import { communities, type ServiceSlug } from "@/data/catalog"
import { quoteSchema, type QuoteInput } from "@/lib/quote-schema"
import { site } from "@/lib/site"

type Option = {
  slug: ServiceSlug
  name: string
  hint: string
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="mt-1 text-sm text-red-700">{message}</p>
}

export function QuoteFormClient({
  id,
  options,
  defaultServices,
}: {
  id: string
  options: readonly Option[]
  defaultServices: readonly ServiceSlug[]
}) {
  const router = useRouter()
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      community: "Edmonton",
      services: [...defaultServices],
      details: "",
      website: "",
      company_website: "",
    },
  })

  const serviceError =
    typeof errors.services?.message === "string" ? errors.services.message : undefined

  async function onSubmit(values: QuoteInput) {
    clearErrors()
    setFormError(null)
    setStatus("idle")

    const serviceValue: unknown = values.services
    const services = Array.isArray(serviceValue)
      ? serviceValue
      : typeof serviceValue === "string" && serviceValue
        ? [serviceValue]
        : []
    const parsed = quoteSchema.safeParse({
      ...values,
      services,
      details: typeof values.details === "string" ? values.details : "",
    })
    if (!parsed.success) {
      const seen = new Set<string>()
      for (const issue of parsed.error.issues) {
        const field = issue.path[0]
        if (typeof field !== "string" || seen.has(field)) continue
        seen.add(field)
        setError(field as keyof QuoteInput, { message: issue.message })
      }
      return
    }

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      })
      const payload = (await response.json().catch(() => null)) as { error?: string } | null
      if (!response.ok) {
        setStatus("error")
        setFormError(payload?.error ?? "We could not send that request. Please call the office.")
        return
      }
      setStatus("success")
      router.push("/thank-you")
    } catch {
      setStatus("error")
      setFormError("The form did not send. Check your connection, or call the office.")
    }
  }

  if (status === "success") {
    return (
      <div id={id} className="mx-auto h-fit w-full max-w-[42rem] self-start rounded-xl border border-green-200 bg-white p-4 shadow-sm sm:p-5">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-green-700">
          <Check className="h-4 w-4" aria-hidden="true" />
          Request received
        </p>
        <h3 className="font-display mt-3 text-2xl text-slate-900">We have your estimate request.</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          The estimating desk will reply by phone or email. If the job is urgent, call {site.phone.display}.
        </p>
      </div>
    )
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit(onSubmit)}
      className="relative mx-auto h-fit w-full min-w-0 max-w-[42rem] self-start rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      noValidate
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-800">
          Name
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-base text-slate-900 outline-none transition focus:border-amber-600 focus:ring-4 focus:ring-amber-100"
            autoComplete="name"
            {...register("name")}
          />
          <FieldError message={errors.name?.message} />
        </label>
        <label className="block text-sm font-medium text-slate-800">
          Email
          <input
            type="email"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-base text-slate-900 outline-none transition focus:border-amber-600 focus:ring-4 focus:ring-amber-100"
            autoComplete="email"
            {...register("email")}
          />
          <FieldError message={errors.email?.message} />
        </label>
        <label className="block text-sm font-medium text-slate-800">
          Phone
          <input
            type="tel"
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-base text-slate-900 outline-none transition focus:border-amber-600 focus:ring-4 focus:ring-amber-100"
            autoComplete="tel"
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </label>
        <label className="block text-sm font-medium text-slate-800">
          Community
          <select
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 outline-none transition focus:border-amber-600 focus:ring-4 focus:ring-amber-100"
            {...register("community")}
          >
            {communities.map((community) => (
              <option key={community} value={community}>
                {community}
              </option>
            ))}
          </select>
          <FieldError message={errors.community?.message} />
        </label>
      </div>

      <fieldset className="mt-3">
        <legend className="text-sm font-medium text-slate-800">Services</legend>
        <p className="mt-0.5 text-xs text-slate-500">Optional. Check any trades you want on the same visit.</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {options.map((option) => {
            return (
              <label
                key={option.slug}
                className="flex cursor-pointer gap-2 rounded-md border border-slate-300 px-2.5 py-2 transition hover:border-amber-400 has-[:checked]:border-amber-600 has-[:checked]:bg-amber-50"
              >
                <input
                  type="checkbox"
                  value={option.slug}
                  className="mt-0.5 accent-amber-600"
                  {...register("services")}
                />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-900">{option.name}</span>
                  <span className="block text-xs leading-4 text-slate-600">{option.hint}</span>
                </span>
              </label>
            )
          })}
        </div>
        <FieldError message={serviceError} />
      </fieldset>

      <label className="mt-3 block text-sm font-medium text-slate-800">
        Project details <span className="font-normal text-slate-500">(optional)</span>
        <textarea
          rows={3}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-base text-slate-900 outline-none transition focus:border-amber-600 focus:ring-4 focus:ring-amber-100"
          placeholder="Fence length, deck size, suite or finish, stairs, drainage, and anything already failing."
          {...register("details")}
        />
        <FieldError message={errors.details?.message} />
      </label>

      <div className="absolute -left-[10000px] h-0 overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
        <input tabIndex={-1} autoComplete="off" {...register("company_website")} />
      </div>

      {formError ? <p className="mt-4 text-sm text-red-700">{formError}</p> : null}

      <button type="submit" className={buttonClass("primary", "mt-4 w-full scroll-mb-28 sm:w-auto")} disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Request a free estimate"}
      </button>
      <p className="mt-2 text-xs leading-5 text-slate-500">
        We use this only to reply about the work. It does not reserve a start date.
      </p>
    </form>
  )
}
