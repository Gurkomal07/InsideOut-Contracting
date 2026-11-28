import type { ServiceSlug } from "@/data/catalog"
import { getServiceArea, serviceAreas, type ServiceArea } from "@/data/areas"
import { getService, services, type Service } from "@/data/services"
import { localServicePath } from "@/lib/paths"
import { site } from "@/lib/site"

const places: Record<string, readonly string[]> = {
  edmonton: [
    "Terwillegar",
    "Windermere",
    "Summerside",
    "Glenora",
    "Oliver",
    "Riverbend",
    "Castle Downs",
    "Mill Woods",
    "The Hamptons",
    "Griesbach",
  ],
  "st-albert": [
    "Grandin",
    "Deer Ridge",
    "Erin Ridge",
    "Jensen Lakes",
    "North Ridge",
    "Lacombe Park",
    "Oakmont",
    "Akinsdale",
  ],
  "sherwood-park": [
    "Aspen Trails",
    "Broadmoor",
    "Clarkdale",
    "Summerwood",
    "Emerald Hills",
    "Salisbury Village",
    "Mills Haven",
    "Nottingham",
  ],
  "spruce-grove": [
    "Greenbury",
    "Spruce Village",
    "Westwind",
    "Jesperdale",
    "Tonewood",
    "Heritage Estates",
    "McLeod",
    "City Centre",
  ],
  leduc: ["Southfork", "West Haven", "Robinson", "Suntree", "Bridgeport", "Leduc Estates", "Deer Valley", "Corinthia Park"],
  beaumont: [
    "Place Chaleureuse",
    "Dansereau Meadows",
    "Eaglemont Heights",
    "Coloniale Estates",
    "Beau Val",
    "Citadelle",
    "Beaumont Lakes",
    "Four Seasons",
  ],
  "red-deer": [
    "Timberlands",
    "Kentwood",
    "Anders",
    "Clearview Ridge",
    "Vanier",
    "Highland Green",
    "Oriole Park",
    "Johnstone Park",
  ],
}

type Band = { label: string; value: string }
type Bit = { title: string; body: string }

type Profile = {
  short: string
  plain: string
  guide: string
  bands: readonly Band[]
  opener: (city: string) => string
  conditions: readonly { title: string; body: (city: string) => string }[]
  timing: (city: string) => string
}

const profiles: Record<ServiceSlug, Profile> = {
  fencing: {
    short: "Fencing and gates",
    plain: "fencing and gates",
    guide: "fence-cost-edmonton",
    bands: [
      { label: "City privacy line", value: "A few days" },
      { label: "Posts", value: "Below frost" },
      { label: "Estimate", value: "Free, on site" },
    ],
    opener: (city) =>
      `A fence in ${city} is a ground job first. Posts, braces, and gate posts are set for frost heave before a board or a panel goes up.`,
    conditions: [
      {
        title: "Frost and clay",
        body: (city) =>
          `${city} clay moves after breakup. A line that looks straight in October can lean by May if the posts are shallow. We set posts, braces, and gate posts deep enough for that movement, and we pull old concrete when a new post will not sit true beside it.`,
      },
      {
        title: "Lanes, sightlines, and the neighbour",
        body: (city) =>
          `Most ${city} fences also have to clear a lane, a corner sightline, or a neighbour whose grade does not match yours. The site visit is where the height, the gate swing, and the property line get decided, before material is ordered.`,
      },
    ],
    timing: (city) =>
      `A city-lot privacy fence in ${city} is often a few days once the posts are set and the weather lets the concrete cure. Acreage page wire, farm fence, and a cantilever gate take longer because the line, the braces, and the approach are bigger. Winter is for gate repairs and snow fence. New post holes wait for ground that can be dug and concrete that will cure.`,
  },
  decks: {
    short: "Decks and outdoor living",
    plain: "decks, railings, and covered rooms",
    guide: "deck-cost-edmonton",
    bands: [
      { label: "Build time", value: "About 1–2 weeks" },
      { label: "Rail and roof", value: "Quoted with the deck" },
    ],
    opener: (city) =>
      `A deck in ${city} has to carry snow, a ledger that stays tied to the house, and footings that do not heave. The railing and the roof, if there is one, are part of that same scope.`,
    conditions: [
      {
        title: "Snow load and the ledger",
        body: (city) =>
          `${city} roofs dump snow onto the deck, and a ledger that was only lagged into siding will pull. We look at the connection, the footings, and the guard before we talk about board colour.`,
      },
    ],
    timing: (city) =>
      `A straightforward deck rebuild in ${city} is often one to two weeks of site work after materials arrive. Custom rail and a three- or four-season room add calendar time before the crew starts. Footings are booked for weather that will let concrete cure. Glass and stain wait for temperatures that will not ruin the finish.`,
  },
  basements: {
    short: "Basement suites",
    plain: "basement development and legal secondary suites",
    guide: "legal-basement-suite-edmonton",
    bands: [
      { label: "Season", value: "Year-round" },
      { label: "Estimate", value: "After a walkthrough" },
    ],
    opener: (city) =>
      `A basement in ${city} is either a finish or a legal suite. Those are different scopes. A suite includes egress, alarms, fire separation, and a real kitchen and bathroom.`,
    conditions: [
      {
        title: "What a suite includes",
        body: (city) =>
          `A ${city} suite covers ceiling height, interconnected smoke detectors, egress windows, fire separation, sound insulation, a full kitchen, a bathroom, a separate entrance, and heat that can stand on its own. We do not invent a ceiling-height number.`,
      },
      {
        title: "Wet clay and the slab",
        body: (city) =>
          `Many ${city} basements take water at the cove joint or through a crack before anyone talks about paint. Foundation cracks, a sump, and the grade outside are part of the walkthrough so a new floor is not sitting in a leak.`,
      },
    ],
    timing: (city) =>
      `Basement work in ${city} runs through the winter, which is when exterior concrete and staining are on hold. A straightforward finish is often a few weeks. A legal suite with a new entrance, kitchen, and egress is longer.`,
  },
  stairs: {
    short: "Stairs and railings",
    plain: "stairs, handrails, and guards",
    guide: "best-time-to-build-edmonton",
    bands: [
      { label: "Interior repair", value: "Often a few days" },
      { label: "Exterior treads", value: "Built for ice" },
      { label: "Glass rail", value: "Quoted on site" },
    ],
    opener: (city) =>
      `Stairs in ${city} fail in two places: worn treads inside, and exterior steps that ice over and heave. The repair has to match the house and stay walkable after a freeze.`,
    conditions: [
      {
        title: "Ice and the exterior entry",
        body: (city) =>
          `${city} entries need a tread that sheds meltwater and a handrail you can actually grip with a glove on. We replace rotten stringers and heaved pads instead of capping them and hoping the spring is kind.`,
      },
      {
        title: "Interior stairs and guards",
        body: (city) =>
          `Older ${city} houses often have a stair that was carpeted over a squeak, a loose baluster, or a rail that is too low for the way the house is used now. We measure, then repair or rebuild so the rise and run stay consistent.`,
      },
    ],
    timing: (city) =>
      `A worn-tread repair in ${city} is often a short visit. A full interior rebuild or a glass guard takes longer because the stair is the only way between floors and the house still has to function. Exterior concrete and new pads are booked for curing weather. Loose rails and anti-slip treads are winter work.`,
  },
  landscaping: {
    short: "Landscaping and yards",
    plain: "landscaping, drainage, and yard maintenance",
    guide: "prepare-property-for-a-crew",
    bands: [
      { label: "Drainage", value: "Quoted on grade" },
      { label: "Cleanup", value: "Spring and fall" },
      { label: "Estimate", value: "Free, on site" },
    ],
    opener: (city) =>
      `A yard in ${city} is a drainage job as often as it is a planting job. Clay holds water against the foundation, and a short summer is the only window for sod, loam, and concrete.`,
    conditions: [
      {
        title: "Clay, grade, and the downspout",
        body: (city) =>
          `${city} lots that slope toward the house will keep a new patio wet and a new fence post sitting in a puddle. We read the grade, the downspouts, and the neighbour’s lot before we talk about pavers or sod.`,
      },
      {
        title: "A short growing season",
        body: (city) =>
          `Sod, seed, and staining in ${city} have to land while the soil is warm and the nights are not freezing. Spring and fall cleanups, aeration, and hedge work are booked around that window. Tree removals and grading can run later.`,
      },
    ],
    timing: (city) =>
      `A city-lot patio and grading visit in ${city} is often several days once material and access are confirmed. Retaining walls and excavation take longer. Lawn care, hedge shearing, and seasonal cleanup are scheduled as their own visits so they are not waiting on a concrete pour.`,
  },
}

export type LocalServicePage = {
  path: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  h1: string
  hero: string
  whoTitle: string
  who: string
  intro: string[]
  conditions: Bit[]
  places: readonly string[]
  bands: readonly Band[]
  timingTitle: string
  timing: string
  faqs: { question: string; answer: string }[]
  guide: string
  service: Service
  area: ServiceArea
}

function localMetaDescription(short: string, city: string, note: string) {
  const lead = `${short} in ${city}, Alberta. `
  const full = `${lead}${note}`
  if (full.length <= 158) return full

  const clause = note.split(",")[0]?.trim()
  if (clause && clause.length > 20) {
    const fromClause = `${lead}${clause}.`
    if (fromClause.length <= 158) return fromClause
  }

  return `${lead}Free written estimate after a site visit.`
}

export function getLocalServicePage(serviceSlug: string, areaSlug: string): LocalServicePage | undefined {
  const service = getService(serviceSlug)
  const area = getServiceArea(areaSlug)
  if (!service || !area) return undefined

  const profile = profiles[service.slug]
  const city = area.name
  const note = area.serviceNotes[service.slug]

  return {
    path: localServicePath(service.slug, area.slug),
    metaTitle: `${profile.short} in ${city}`,
    metaDescription: localMetaDescription(profile.short, city, note),
    keywords: [
      `${profile.plain} ${city}`,
      `${service.name} ${city}`,
      ...service.keywords.slice(0, 3),
    ],
    h1: `${profile.short} in ${city}, Alberta`,
    hero: note,
    whoTitle: `Who does ${profile.plain} in ${city}?`,
    who: `${site.legalName} builds ${profile.plain} in ${city}, Alberta. ${note} The estimate is free and written after a site visit. Call ${site.phone.display}.`,
    intro: [
      `${area.heroText} ${profile.opener(city)}`,
      area.intro[0],
      `For this trade in ${city}: ${note}`,
    ],
    conditions: [
      ...profile.conditions.map((item) => ({ title: item.title, body: item.body(city) })),
      {
        title: area.facts[0]?.title ?? `${city} specifics`,
        body: area.facts[0]?.body ?? area.note,
      },
    ],
    places: places[area.slug] ?? [],
    bands: profile.bands,
    timingTitle: `${profile.short} timing in ${city}`,
    timing: profile.timing(city),
    faqs: [
      {
        question: `Do you take city lots and acreages for ${profile.plain} in ${city}?`,
        answer: `${note} ${area.note}`,
      },
      {
        question: `How long does ${profile.plain} take in ${city}?`,
        answer: profile.timing(city),
      },
    ],
    guide: profile.guide,
    service,
    area,
  }
}

export function localServiceParams() {
  return services.flatMap((service) =>
    serviceAreas.map((area) => ({ slug: service.slug, area: area.slug })),
  )
}

export function localPagesForService(serviceSlug: ServiceSlug) {
  return serviceAreas.map((area) => ({
    area,
    href: localServicePath(serviceSlug, area.slug),
  }))
}

export function localPagesForArea(areaSlug: string) {
  return services.map((service) => ({
    service,
    href: localServicePath(service.slug, areaSlug),
  }))
}
