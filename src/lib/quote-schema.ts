import { z } from "zod"

import { communities, serviceSlugList } from "@/data/catalog"

export const quoteSchema = z.object({
  name: z
    .string()
    .max(80)
    .refine((value) => value.trim().length >= 2, "Enter your name."),
  email: z.email("Enter a valid email so we can send the estimate."),
  phone: z
    .string()
    .max(30)
    .refine(
      (value) => value.replace(/\D/g, "").length >= 10,
      "Enter a phone number with at least 10 digits.",
    ),
  community: z.enum(communities, { error: "Choose the community." }),
  services: z.array(z.enum(serviceSlugList)).min(1, "Select at least one service."),
  details: z
    .string()
    .max(4000)
    .refine((value) => value.trim().length > 0, "Add the project details."),
  website: z.string().max(200).optional(),
  company_website: z.string().max(200).optional(),
})

export type QuoteInput = z.infer<typeof quoteSchema>
