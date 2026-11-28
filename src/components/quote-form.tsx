import { QuoteFormClient } from "@/components/quote-form-client"
import type { ServiceSlug } from "@/data/catalog"
import { services } from "@/data/services"

export function QuoteForm({
  id = "quote",
  defaultServices = [],
}: {
  id?: string
  defaultServices?: readonly ServiceSlug[]
}) {
  return (
    <QuoteFormClient
      id={id}
      defaultServices={defaultServices}
      options={services.map((service) => ({
        slug: service.slug,
        name: service.name,
        hint: service.cardText,
      }))}
    />
  )
}
