import { services } from "@/data/services"
import { appendQuoteLead } from "@/lib/quote-leads"
import {
  QUOTE_EMAIL_NOT_CONFIGURED,
  configuredDeliveryMethod,
  deliverQuoteLead,
  presentQuoteLead,
} from "@/lib/quote-mail"
import { quoteSchema } from "@/lib/quote-schema"

export const runtime = "nodejs"

function honeypotFilled(payload: unknown): boolean {
  if (!payload || typeof payload !== "object") return false
  const record = payload as Record<string, unknown>
  return ["company_website", "website"].some((key) => {
    const value = record[key]
    return typeof value === "string" && value.trim().length > 0
  })
}

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: "That request could not be read." }, { status: 400 })
  }

  if (honeypotFilled(payload)) {
    return Response.json({ ok: true })
  }

  const parsed = quoteSchema.safeParse(payload)
  if (!parsed.success) {
    return Response.json({ error: "Check the form and try again." }, { status: 400 })
  }

  const serviceNames = parsed.data.services.map(
    (slug) => services.find((service) => service.slug === slug)?.name ?? slug,
  )
  const lead = presentQuoteLead({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    community: parsed.data.community,
    services: serviceNames.join(", "),
    details: parsed.data.details,
  })

  try {
    await appendQuoteLead(lead)
  } catch (error) {
    console.error("quote lead csv", { success: false, error })
  }

  const method = configuredDeliveryMethod()
  if (!method) {
    console.error("quote delivery", {
      method: "none",
      success: false,
      note: "No SendGrid key, webhook URL, or Gmail SMTP credentials.",
    })
    return Response.json({ error: QUOTE_EMAIL_NOT_CONFIGURED }, { status: 500 })
  }

  try {
    await deliverQuoteLead(lead)
  } catch (error) {
    console.error("quote delivery", { method, success: false, error })
    return Response.json(
      { error: "We could not send that request. Please call the office." },
      { status: 500 },
    )
  }

  return Response.json({ ok: true })
}
