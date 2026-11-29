export const site = {
  name: "InsideOut Contracting",
  legalName: "InsideOut Contracting",
  shortName: "InsideOut",
  tagline: "Edmonton exteriors and renovations, built for the freeze.",
  description:
    "Edmonton contractor for fences, decks, legal basement suites, stairs, and landscaping. Frost-line builds in the Capital Region and Red Deer.",
  // Replace with the live office line before launch. 555 is a reserved fictional exchange.
  phone: {
    display: "(780) 844-8880",
    href: "tel:+17808448880",
    e164: "+1-780-844-8880",
  },
  email: {
    display: "vce2025alberta@gmail.com",
    href: "mailto:vce2025alberta@gmail.com",
  },
  hours: [
    { days: "Monday – Saturday", time: "8:00 a.m. – 8:00 p.m." },
    { days: "Sunday", time: "Closed" },
  ],
  address: {
    street: "148 6556 28 Avenue NW",
    locality: "Edmonton",
    region: "AB",
    regionName: "Alberta",
    postalCode: "T6L 6N3",
    country: "CA",
    display: "148 6556 28 Avenue NW, Edmonton, Alberta T6L 6N3",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=148+6556+28+Avenue+NW,+Edmonton,+Alberta+T6L+6N3",
  },
} as const

export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:4731"
  return raw.replace(/\/$/, "")
}

export { serviceAreas } from "@/data/areas"

export const reasons = [
  {
    title: "Alberta frost-line installation",
    body: "Fence posts, deck footings, and stair pads are set to resist the frost heave that moves Edmonton clay. A line that is straight in October should still be straight after breakup.",
  },
  {
    title: "Licensed, insured, and WCB covered",
    body: "Liability insurance is on every job, and the crew on your property is covered by the Alberta Workers’ Compensation Board. Ask for the certificate with the written estimate.",
  },
  {
    title: "One written quote for the property",
    body: "A fence, a deck, a stair, and the yard can be measured on one visit. The scope names the municipality, the access, and the sequence so those trades are not booked as strangers.",
  },
  {
    title: "Year-round service",
    body: "Winter is when gates seize, exterior stairs ice over, and snow fence has to go up. Basement work runs through the cold months. Exterior concrete and staining are booked for weather that will hold.",
  },
] as const

export const steps = [
  {
    number: "01",
    title: "Tell us the property",
    body: "Call or send the form with the community. Add services or project notes if you already know them.",
  },
  {
    number: "02",
    title: "Site visit, then a written estimate",
    body: "We measure, look at grade, access, and utilities, and send a scope before any work is booked.",
  },
  {
    number: "03",
    title: "Materials, then the build",
    body: "Once the written estimate is accepted, materials are ordered for that scope. Exterior concrete and staining are booked for weather that will hold.",
  },
  {
    number: "04",
    title: "Walkthrough and cleanup",
    body: "We review the finished work with you, haul away the offcuts, and leave care notes for gates, stain, and watering.",
  },
] as const

export const homeFaqs = [
  {
    question: "Do you take acreages outside Edmonton, or only city lots?",
    answer:
      "Both. City lots in Edmonton, St. Albert, Sherwood Park, Spruce Grove, Leduc, Beaumont, and Red Deer are regular work. Acreages in Parkland, Strathcona, Leduc, Sturgeon, and Red Deer counties are too, including longer fence lines, farm gates, and yard drainage that a city lot never needs. Red Deer is a trip from the Edmonton base, not a second office.",
  },
  {
    question: "Can one estimate cover a fence, a deck, and the yard?",
    answer:
      "Yes. Check the services you want, or leave them blank. One site visit can cover the fence line, the deck or stair, and the grading or patio so the trades are sequenced instead of fighting each other for the same week.",
  },
  {
    question: "Do you work through the winter?",
    answer:
      "Yes. Basement development, stair repairs, gate service, and snow fence are winter work. We hold exterior concrete, sod, and staining for temperatures that will let the material cure or dry.",
  },
] as const
