import type { ServiceSlug } from "@/data/catalog"

export type GuideSection = {
  heading: string
  paragraphs: readonly string[]
  bullets?: readonly string[]
}

export type Guide = {
  slug: string
  href: string
  title: string
  metaTitle: string
  description: string
  updatedLabel: string
  updated: string
  minutes: number
  service: ServiceSlug
  keywords: readonly string[]
  answerHeading: string
  answer: string
  sections: readonly GuideSection[]
  takeaways: readonly string[]
  faqs: readonly { question: string; answer: string }[]
}

const updated = "2026-11-21"
const updatedLabel = "November 21, 2026"

export const guides: readonly Guide[] = [
  {
    slug: "fence-cost-edmonton",
    href: "/guides/fence-cost-edmonton",
    title: "What an Edmonton fence quote should include",
    metaTitle: "Edmonton Fence Quote Guide",
    description:
      "What moves an Edmonton and Capital Region fence quote, and how to compare fence estimates without guessing from a phone photo.",
    updatedLabel,
    updated,
    minutes: 6,
    service: "fencing",
    keywords: ["fence estimate Edmonton", "cedar fence Edmonton", "acreage fence Alberta"],
    answerHeading: "What belongs on an Edmonton fence quote?",
    answer:
      "The figure on a fence contract is a written estimate after the line is measured. Length, material, gates, old posts, and whether the job is a city lot or an acreage all change that estimate. A phone photo is not a measurement.",
    sections: [
      {
        heading: "Acreage and farm lines are a different quote",
        paragraphs: [
          "Page wire, barbed wire, timber braces, and wildlife fence are not a city-lot package stretched longer. Corners, braces, gates, and how the crew reaches the line decide the scope. A cantilever gate across a gravel approach is its own scope.",
        ],
      },
      {
        heading: "What a useful fence quote includes",
        paragraphs: [
          "Ask every contractor to write the same things down so the cheap number is not missing the work that keeps the fence standing.",
        ],
        bullets: [
          "Linear feet, height, and material",
          "Post depth, concrete, and whether old posts come out",
          "Gates, latches, and hardware",
          "Who locates utilities and who confirms the property line",
          "Haul-away of the old fence",
        ],
      },
    ],
    takeaways: [
      "Measure the whole line, including returns and the lane",
      "Compare post depth and removal, not just the board",
      "Scope acreage fence by the run, the corners, and the gates",
      "Get the number in writing after a site visit",
    ],
    faqs: [
      {
        question: "Why do Edmonton fence quotes vary so much?",
        answer:
          "The spread is usually the posts, the old concrete, the gates, and whether the quote includes haul-away. Two quotes for “a cedar fence” can be different heights, different lengths, and different post specs.",
      },
      {
        question: "Is the estimate free?",
        answer:
          "Yes. InsideOut writes the estimate after seeing the line. A phone photo is not a measurement.",
      },
    ],
  },
  {
    slug: "deck-cost-edmonton",
    href: "/guides/deck-cost-edmonton",
    title: "What an Edmonton deck quote should include",
    metaTitle: "Edmonton Deck Quote Guide",
    description:
      "What an Edmonton deck, railing, or covered room quote has to cover: footings, ledger, guards, stairs, and the structure under the boards.",
    updatedLabel,
    updated,
    minutes: 6,
    service: "decks",
    keywords: ["deck builder Edmonton", "composite deck Edmonton", "deck railing Edmonton"],
    answerHeading: "What belongs on an Edmonton deck quote?",
    answer:
      "A deck quote covers the frame, footings, ledger, and rail, not just the boards. Covered rooms and four-season sunrooms are quoted from the structure.",
    sections: [
      {
        heading: "What a simple deck guess leaves out",
        paragraphs: [
          "A rectangle on paper is not the deck in the yard. Edmonton decks often fail the simple assumptions: the old piers heaved, the ledger is lagged into siding, or the yard drops away and needs a stair and a landing.",
        ],
        bullets: [
          "Footings sized for frost, not surface blocks on clay",
          "Ledger and flashing at the house",
          "Guards and a graspable handrail",
          "Stairs, landings, and lighting",
        ],
      },
      {
        heading: "Material changes the maintenance, not the structure",
        paragraphs: [
          "Composite and PVC skip the stain schedule. Cedar and pressure-treated need a finish schedule that respects Edmonton sun and chinooks. The frame underneath is still a structural job either way.",
        ],
      },
    ],
    takeaways: [
      "Include the footings, ledger, and rail with the boards",
      "Treat a sunroom as its own scope",
      "Compare written quotes after a site visit",
    ],
    faqs: [],
  },
  {
    slug: "legal-basement-suite-edmonton",
    href: "/guides/legal-basement-suite-edmonton",
    title: "What does a legal basement suite need in Edmonton?",
    metaTitle: "Edmonton Legal Suite Requirements",
    description:
      "What a legal secondary suite in Edmonton includes: egress, alarms, fire separation, kitchen, bathroom, entrance, and heat.",
    updatedLabel,
    updated,
    minutes: 7,
    service: "basements",
    keywords: [
      "legal basement suite Edmonton",
      "secondary suite requirements Edmonton",
      "basement development Edmonton",
    ],
    answerHeading: "What does a legal basement suite need in Edmonton?",
    answer:
      "A legal suite covers ceiling height, interconnected smoke detectors, an egress window, fire separation, sound insulation, a full kitchen, a bathroom, a separate entrance, and heat that can serve the suite. A finished basement is not the same thing as a legal suite.",
    sections: [
      {
        heading: "A finish and a suite are different projects",
        paragraphs: [
          "Painting, flooring, and a rec-room bathroom can make a basement pleasant without making it a legal secondary suite. A suite has to function as a dwelling: cooking, bathing, sleeping, a way out in a fire, and separation from the house above.",
          "If the goal is rent or a family member living independently, say that at the estimate. The scope follows that goal. If the goal is a nicer family room, the scope should not pretend to be a suite.",
        ],
      },
      {
        heading: "What the reviewer is checking",
        paragraphs: [
          "We do not publish a homemade ceiling-height number.",
        ],
        bullets: [
          "Ceiling height where the code requires it",
          "Interconnected smoke and carbon monoxide detection",
          "An egress window or door from the sleeping area",
          "Fire separation and sound insulation between units",
          "A kitchen and a bathroom that meet the suite rules",
          "A separate entrance",
          "Heat that can serve the suite on its own",
        ],
      },
      {
        heading: "Water comes before drywall",
        paragraphs: [
          "Edmonton clay and older foundations leak at the cove joint, through cracks, and where the grade outside slopes in. A sump, a crack repair, or a grading fix belongs in the scope before new flooring goes down. Otherwise the suite fails for a reason that paint will not hide.",
        ],
      },
    ],
    takeaways: [
      "Say whether you need a legal suite or a family finish",
      "Fix water before the interior",
    ],
    faqs: [
      {
        question: "Can you legalize a basement that was finished years ago?",
        answer:
          "Sometimes. The walkthrough shows what already meets the current rules and what has to be opened up: ceiling height, egress, alarms, separation, kitchen, and the entrance. Some older finishes cannot be legalized without structural work.",
      },
    ],
  },
  {
    slug: "best-time-to-build-edmonton",
    href: "/guides/best-time-to-build-edmonton",
    title: "Best time to build a fence, deck, or yard in Edmonton",
    metaTitle: "Edmonton Fence and Deck Season",
    description:
      "When to book fence posts, deck footings, staining, sod, and basement work around Edmonton frost and chinooks.",
    updatedLabel,
    updated,
    minutes: 5,
    service: "fencing",
    keywords: ["best time to build a fence Edmonton", "deck building season Alberta", "when to pour footings Edmonton"],
    answerHeading: "When is the best time to build in Edmonton?",
    answer:
      "Book fence posts, deck footings, and exterior concrete for weather that lets the ground be dug and the concrete cure. Stain, sod, and seed need warmth. Basement development, gate repairs, and interior stairs run through the winter.",
    sections: [
      {
        heading: "Ground work has a season",
        paragraphs: [
          "Posts and footings fail when they are shallow or when concrete is placed into frozen mud. The useful window is when the ground can be excavated and the concrete can cure. That is why a March start on a fence line is often a bad idea even if the air feels mild for an afternoon.",
        ],
      },
      {
        heading: "What still gets done in winter",
        paragraphs: [
          "Basement suites and finishes do not wait on the thaw. Interior stairs, loose rails, gate service, and snow fence are winter calls. Exterior staining, sod, and new pads wait.",
        ],
        bullets: [
          "Winter: basements, interior stairs, gate repairs, snow fence",
          "Shoulder seasons: measuring and material orders",
          "Warm months: posts, footings, decks, patios, sod, stain",
        ],
      },
    ],
    takeaways: [
      "Do not set posts in frozen ground",
      "Use winter for interior work and gate service",
      "Book stain and sod for weather that will hold",
    ],
    faqs: [
      {
        question: "Can you install a fence in winter in Edmonton?",
        answer:
          "Gate repairs and snow fence, yes. New posts in frozen clay, no. We would rather book the dig for ground that can be excavated and concrete that will cure.",
      },
      {
        question: "When should I call for a spring deck?",
        answer:
          "In the winter, so the measurement and the material order are ready for the first reliable curing weather. Waiting until the May long weekend puts you behind everyone who measured in February.",
      },
    ],
  },
  {
    slug: "composite-vs-wood-deck",
    href: "/guides/composite-vs-wood-deck",
    title: "Composite or wood deck in Edmonton?",
    metaTitle: "Composite vs Wood Decks in Edmonton",
    description:
      "How composite, cedar, and pressure-treated decks behave in Edmonton sun, chinooks, and snow, and which choice is about maintenance rather than structure.",
    updatedLabel,
    updated,
    minutes: 5,
    service: "decks",
    keywords: ["composite vs wood deck Edmonton", "cedar deck Edmonton", "PVC decking Alberta"],
    answerHeading: "Should an Edmonton deck be composite or wood?",
    answer:
      "Choose composite or PVC if you want to skip a stain schedule. Choose cedar or pressure-treated if you want a lower material cost and you will actually refinish it. The frame, footings, ledger, and rail are the structural job either way, and Edmonton snow does not care which board is on top.",
    sections: [
      {
        heading: "What the climate does to each board",
        paragraphs: [
          "Edmonton sun fades bare cedar quickly, and a chinook can swing the temperature hard enough to show a finish that was applied too cold or too late. Pressure-treated lumber moves as it dries. Composite and PVC move less and do not need stain, but a cheap board still gets hot in July and still needs a frame that will not heave.",
        ],
      },
      {
        heading: "Compare the whole deck",
        paragraphs: [
          "A fair comparison includes the same footings, the same ledger, and the same guard. Trading a wood quote with no rail for a composite quote with glass is not a material comparison.",
        ],
        bullets: [
          "Pressure-treated: lower board cost, regular finish, more movement as it dries",
          "Cedar: tighter look, still needs a finish schedule in this sun",
          "Composite and PVC: higher up front, no stain, still needs structure and ventilation",
          "Glass and metal rail: a separate line on the quote, on any of the boards",
        ],
      },
    ],
    takeaways: [
      "The frame is not optional on either material",
      "Budget a finish schedule if you choose wood",
      "Compare matching scopes, including the guard",
      "Ask about ventilation under composite so it can dry",
    ],
    faqs: [
      {
        question: "Can you put composite on an old wood frame?",
        answer:
          "Only if the frame, ledger, and footings are still sound. Many Edmonton decks that look tired on top are tired underneath. The walkthrough answers that before new boards are ordered.",
      },
    ],
  },
  {
    slug: "prepare-property-for-a-crew",
    href: "/guides/prepare-property-for-a-crew",
    title: "How to prepare your property for a fence, deck, or yard crew",
    metaTitle: "Prepare Your Edmonton Property for a Crew",
    description:
      "What to clear, locate, and decide before an Edmonton fence, deck, stair, or landscaping crew arrives, so the site visit turns into a clean start.",
    updatedLabel,
    updated,
    minutes: 4,
    service: "landscaping",
    keywords: ["prepare yard for fence installation", "deck site prep Edmonton", "utility locate before fence"],
    answerHeading: "How should I prepare for the crew?",
    answer:
      "Clear the line or the deck of stored items, flag anything buried that you know about, decide the gate swing and the colours before material is ordered, and make sure someone can give access. Utility locates and the property line are confirmed before posts or excavation, not after.",
    sections: [
      {
        heading: "Before the estimate",
        paragraphs: [
          "A few photos help us plan the visit. They do not replace it. Note the community, whether it is a city lot or an acreage, and every trade you want on the same quote.",
        ],
        bullets: [
          "Where the fence, deck, stair, or patio should go",
          "Gates, pets, and which side the neighbour is on",
          "Known drainage problems or a wet basement",
          "Whether a suite is meant to be legal or only finished",
        ],
      },
      {
        heading: "Before the start date",
        paragraphs: [
          "Move vehicles, bins, and play equipment off the work line. Tell us about invisible dog fences, irrigation, and septic fields on acreages. We arrange locates where the dig requires them. Work starts when access and the weather line up.",
        ],
      },
    ],
    takeaways: [
      "Photos help; they are not a measurement",
      "Name every trade on one quote",
      "Clear access and mention anything buried",
      "Leave colour and gate decisions settled before the material order",
    ],
    faqs: [
      {
        question: "Do I need to be home for the site visit?",
        answer:
          "Someone who can walk the property and make decisions should be there. If you will be away, say so when you book and agree on access before the day.",
      },
      {
        question: "Who marks the property line?",
        answer:
          "A fence quote assumes the line you show us unless a survey is part of the scope. If the line is disputed, get it settled before posts go in the ground.",
      },
    ],
  },
]

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug)
}
