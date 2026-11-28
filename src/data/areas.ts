import type { ServiceSlug } from "@/data/catalog"

export type ServiceArea = {
  slug: string
  href: string
  name: string
  note: string
  metaTitle: string
  metaDescription: string
  keywords: readonly string[]
  heroTitle: string
  heroText: string
  intro: readonly string[]
  facts: readonly { title: string; body: string }[]
  serviceNotes: Record<ServiceSlug, string>
  faqs: readonly { question: string; answer: string }[]
}

export const serviceAreas = [
  {
    slug: "edmonton",
    href: "/areas/edmonton",
    name: "Edmonton",
    note: "City lots from the river valley to the newest south and north communities.",
    metaTitle: "Edmonton Fence, Deck & Suite Contractor",
    metaDescription:
      "Fences, decks, legal basement suites, stairs, and landscaping in Edmonton. Frost-line posts and one crew for the whole property.",
    keywords: [
      "Edmonton fence company",
      "deck builder Edmonton",
      "legal basement suite Edmonton",
      "landscaping Edmonton",
      "stair repair Edmonton",
    ],
    heroTitle: "Fences, decks, suites, and yards for Edmonton lots.",
    heroText:
      "From river-valley walkouts to new south and north communities, the work has to survive clay and a deep frost.",
    intro: [
      "Most Edmonton calls start with one tired part of the house and turn into two. A lane fence is leaning because the posts heaved. The deck ledger is pulling. The basement was finished years ago and would not pass as a legal suite today. We quote those together so the excavation, the stair, and the downspout are not three crews arguing over the same week.",
      "Infill lots near the core have tight access, overhead lines, and neighbours close to the property line. Newer communities such as Windermere, Summerside, and the north growth areas have construction clay, narrow side yards, and drainage that was never finished after the builder left. The scope names which of those we are actually standing on.",
    ],
    facts: [
      {
        title: "Clay and frost heave",
        body: "Posts, deck footings, and stair pads are set to resist the movement that shows up after breakup. A line that is straight in October should still be straight in May.",
      },
      {
        title: "Mature streets and new suburbs",
        body: "Glenora, Oliver, and Riverbend need different access and drainage than a new lot in the southeast. We measure the lot you have, not a generic city yard.",
      },
    ],
    serviceNotes: {
      fencing:
        "Lane and privacy fences in established neighbourhoods, plus taller side-yard runs where the neighbour’s grade does not match yours.",
      decks:
        "Composite and cedar decks, glass rail, and covered rooms.",
      basements:
        "Legal secondary suites and upgrades for ceiling height, egress, alarms, fire separation, and a separate entrance.",
      stairs:
        "Interior stair rebuilds and exterior entry stairs with anti-slip treads for the months the steps stay icy.",
      landscaping:
        "Grade, loam, sod, drainage, and patios on clay that holds water against the foundation.",
    },
    faqs: [
      {
        question: "Can you work on an infill lot with lane access only?",
        answer:
          "Yes. We plan material delivery and excavation around a tight lane, overhead lines, and shared fences. The site visit is where we confirm what will actually fit.",
      },
      {
        question: "Will one quote cover a fence and a legal suite?",
        answer:
          "Yes. Check the services you want on the form, or leave them blank. One visit can cover the exterior and the basement so the trades are sequenced instead of booked as strangers.",
      },
    ],
  },
  {
    slug: "st-albert",
    href: "/areas/st-albert",
    name: "St. Albert",
    note: "Established streets and newer family neighbourhoods north of Edmonton.",
    metaTitle: "St. Albert Fence, Deck & Yard Contractor",
    metaDescription:
      "Fence, deck, stair, basement, and landscaping work in St. Albert, with acreage work into Sturgeon County.",
    keywords: [
      "St. Albert fence company",
      "deck builder St. Albert",
      "landscaping St. Albert",
      "basement suite St. Albert",
    ],
    heroTitle: "Fences, decks, and yards for St. Albert homes.",
    heroText:
      "St. Albert lots are quoted as St. Albert lots. The trees and grades north of the city are part of the scope.",
    intro: [
      "St. Albert mixes mature streets, where roots and old fences already own the property line, with newer family neighbourhoods that still have builder-grade decks and unfinished drainage. A replacement fence has to meet the neighbour and the sightline at the corner.",
      "Properties on the edge of town often behave more like acreages: longer runs, a gate that has to clear a gravel drive, and drainage that crosses more than one yard. Those are still local calls. Sturgeon County acreages just past the city limits are on the same list.",
    ],
    facts: [
      {
        title: "Trees on older streets",
        body: "Fence lines and patio edges have to respect roots. We shift posts and choose pier locations during the site visit, before material is ordered.",
      },
      {
        title: "Sturgeon County edge",
        body: "Acreages just outside the city can need page wire, a wider gate, and a longer drainage run than a standard town lot.",
      },
    ],
    serviceNotes: {
      fencing:
        "Privacy fences on city lots and longer lines where a St. Albert property backs onto a greenbelt or acreage.",
      decks:
        "Deck rebuilds and four-season rooms, sized for snow sliding off a St. Albert roof.",
      basements:
        "Basement finishes and suite upgrades reviewed against St. Albert requirements, including egress and fire separation.",
      stairs:
        "Worn entry stairs and interior rail updates, including exterior treads that stay walkable after a freeze.",
      landscaping:
        "Drainage, retaining walls, and sod where mature trees and sloped lots send water toward the house.",
    },
    faqs: [
      {
        question: "Do you take acreages just outside St. Albert?",
        answer:
          "Yes. Sturgeon County properties near the city are part of the service area, including longer fence lines and farm-style gates.",
      },
      {
        question: "Can a fence and a deck be quoted on the same visit?",
        answer:
          "Yes. Tell us both on the form. We measure them together so the stair, the gate, and the patio are not in each other’s way.",
      },
    ],
  },
  {
    slug: "sherwood-park",
    href: "/areas/sherwood-park",
    name: "Sherwood Park",
    note: "Strathcona County homes, including the larger lots east of the city.",
    metaTitle: "Sherwood Park Fence & Landscaping",
    metaDescription:
      "Fencing, decks, drainage, and basement work in Sherwood Park. Larger lots and acreages east of Edmonton.",
    keywords: [
      "Sherwood Park fence company",
      "landscaping Sherwood Park",
      "deck builder Sherwood Park",
      "Strathcona County fencing",
    ],
    heroTitle: "Fences, drainage, and decks for Sherwood Park.",
    heroText:
      "Sherwood Park and the rest of Strathcona County sit on larger lots than a typical Edmonton street. The fence is longer and the grade is flatter.",
    intro: [
      "A Sherwood Park yard often has more fence than a city lot and more roof water than the swale was built to carry. Flat ground holds melt against the foundation, then against a new patio if the patio is set too low. Drainage is part of the fence and deck conversation, not a separate surprise.",
      "East of the hamlet, acreages need a different fence: page wire, a gate that survives a gravel approach, and posts that will not walk out of clay. Those properties are quoted as rural work, with room for equipment and a longer material list. In-town Sherwood Park lots stay on the same crew.",
    ],
    facts: [
      {
        title: "Flat lots and standing water",
        body: "We look at downspouts, swales, and where a new patio or fence bay would trap water. Grade is corrected before the finish goes down.",
      },
      {
        title: "Larger residential lots",
        body: "Side yards and rear lines are often long enough that post spacing, gates, and staining area change the scope. We measure the whole run.",
      },
    ],
    serviceNotes: {
      fencing:
        "Privacy fence on hamlet lots and page wire, farm fence, or a wider gate on Strathcona acreages east of Sherwood Park.",
      decks:
        "Decks and patio covers detailed for snow load.",
      basements:
        "Basement development and suite upgrades, including egress, alarms, fire separation, and a separate entrance.",
      stairs:
        "Exterior stairs and guards where ice and a long walk from the drive make a worn tread a winter problem.",
      landscaping:
        "Drainage, retaining walls, sod, and patios on the flat clay lots common through Sherwood Park.",
    },
    faqs: [
      {
        question: "Do you fence acreages east of Sherwood Park?",
        answer:
          "Yes. Page wire, farm fence, wildlife fence, and gates for a gravel drive are regular rural work in Strathcona County.",
      },
      {
        question: "Can you fix drainage at the same time as a patio?",
        answer:
          "That is the usual way to do it. A patio set on a low spot will hold water. The quote includes the grade change when the lot needs it.",
      },
    ],
  },
  {
    slug: "spruce-grove",
    href: "/areas/spruce-grove",
    name: "Spruce Grove",
    note: "Town lots and acreages toward Parkland County and Stony Plain.",
    metaTitle: "Spruce Grove Acreage Fence & Decks",
    metaDescription:
      "Acreage and town fencing, gates, decks, and yards in Spruce Grove and Parkland County. Cantilever gates, frost-line posts, and farm fence.",
    keywords: [
      "Spruce Grove fence company",
      "acreage fencing Parkland County",
      "cantilever gate Spruce Grove",
      "deck builder Spruce Grove",
    ],
    heroTitle: "Acreage fences, gates, and decks west of Edmonton.",
    heroText:
      "Spruce Grove town lots and Parkland County acreages toward Stony Plain need different fences. We quote both, including gates that still open after a snow pack.",
    intro: [
      "West of Edmonton the work splits in two. Inside Spruce Grove, families want privacy fence, a deck, and a yard that drains off a newer lot. Outside town, the same phone call is often a quarter-line of page wire, a cantilever or automated gate, and posts that have to hold in open wind.",
      "Parkland clay heaves, and a gate track that sits on the ground will freeze into a ridge of gravel and ice. We set posts below the movement and choose gate hardware that clears the winter surface. Town lots still get a measured build.",
    ],
    facts: [
      {
        title: "Town lots and acreages",
        body: "A lot inside Spruce Grove and an acreage in Parkland County are not the same job. InsideOut builds both, and the site visit is what sets the scope.",
      },
      {
        title: "Gates that clear snow",
        body: "Swing and cantilever gates are sized so the leaf still moves when the drive has a packed snow ridge. Tracks that trap ice are avoided.",
      },
      {
        title: "Farm and wildlife lines",
        body: "Page wire, barbwire, and wildlife fence are scoped by the run, the braces, and the corners.",
      },
    ],
    serviceNotes: {
      fencing:
        "Town privacy fence plus acreage page wire, farm fence, and gates on screw piles or deep posts west toward Stony Plain.",
      decks:
        "Decks and railings for Spruce Grove homes, with footings set for frost and wind on more exposed lots.",
      basements:
        "Basement finishes and suite work for in-town homes, including egress windows cut through concrete.",
      stairs:
        "Exterior stairs and guards on entries that take the full west wind and a winter of ice.",
      landscaping:
        "Grading, loam, and drainage on acreages, and sod or patio work on Spruce Grove town lots.",
    },
    faqs: [
      {
        question: "Do you build acreage fence past Spruce Grove?",
        answer:
          "Yes. Parkland County and the Stony Plain side are part of the service area for farm fence, page wire, wildlife fence, and gates.",
      },
      {
        question: "Can you automate a gate on a gravel acreage drive?",
        answer:
          "Yes. The operator, the posts, and the swing are chosen so the gate still clears snow. We look at power and the approach during the site visit.",
      },
    ],
  },
  {
    slug: "leduc",
    href: "/areas/leduc",
    name: "Leduc",
    note: "South-side properties and acreages between Edmonton and the airport.",
    metaTitle: "Leduc Fence, Deck & Basement Suites",
    metaDescription:
      "Fences, decks, basement suites, and landscaping in Leduc and on acreages south of Edmonton. Wind exposure and frost-line builds.",
    keywords: [
      "Leduc fence company",
      "deck builder Leduc",
      "basement suite Leduc",
      "landscaping Leduc Alberta",
    ],
    heroTitle: "Fences, decks, and suites for Leduc and the south side.",
    heroText:
      "Leduc lots and the acreages between Edmonton and the airport take more wind than a sheltered city street. Posts, gates, and deck rails are built for that exposure.",
    intro: [
      "Leduc has grown in family neighbourhoods where the fence, the deck, and a future basement suite are often the same five-year plan. We would rather quote them as one property. A suite that needs an egress window and a separate entrance should be planned before a new patio locks up the side of the house.",
      "South of the city, open acreages and airport-side wind load fences and gates harder than a crescent in Mill Woods. Bracing, post depth, and gate hardware change. Newer Leduc lots also arrive with construction clay and a grade that still slopes toward the foundation. That gets corrected before sod or a patio goes down.",
    ],
    facts: [
      {
        title: "Wind on open lots",
        body: "Fence bays, gates, and deck guards on exposed south-side properties are braced and anchored for wind, not just for a sheltered backyard.",
      },
      {
        title: "Suites planned with the yard",
        body: "An egress window, a side entrance, and a new patio can occupy the same wall. We sequence them so one does not have to be torn out for the other.",
      },
    ],
    serviceNotes: {
      fencing:
        "Privacy fence in Leduc neighbourhoods and longer, wind-braced lines on acreages south of Edmonton.",
      decks:
        "Decks and railings with footings and guards detailed for snow and for lots that are open to the south wind.",
      basements:
        "Legal suite development and upgrades, including egress windows, fire separation, and a separate entrance.",
      stairs:
        "Basement stairs tied to a new suite, and exterior stairs with anti-slip treads for icy entries.",
      landscaping:
        "Grade, loam, sod, and drainage on new Leduc lots that still shed water at the foundation.",
    },
    faqs: [
      {
        question: "Do you build legal basement suites in Leduc?",
        answer:
          "Yes. The scope covers egress, alarms, fire separation, a kitchen, a bathroom, and a separate entrance.",
      },
      {
        question: "Can you fence an acreage between Leduc and Edmonton?",
        answer:
          "Yes. Those parcels are quoted as rural work, with the bracing and gate hardware an open lot needs.",
      },
      {
        question: "Will you coordinate a deck and a basement entrance?",
        answer:
          "Yes. If both are on the quote, the stair, the landing, and the deck are drawn so they share the side of the house cleanly.",
      },
    ],
  },
  {
    slug: "beaumont",
    href: "/areas/beaumont",
    name: "Beaumont",
    note: "Growing family communities on the south side of the Capital Region.",
    metaTitle: "Beaumont Fence, Deck & Landscaping",
    metaDescription:
      "Privacy fences, decks, stairs, and landscaping in Beaumont. Builds for newer lots and construction clay.",
    keywords: [
      "Beaumont fence company",
      "deck builder Beaumont",
      "landscaping Beaumont Alberta",
      "fence installation Beaumont",
    ],
    heroTitle: "Privacy fences, decks, and yards for Beaumont.",
    heroText:
      "Beaumont’s newer lots need fences and decks that fit a family yard, plus grading that moves water off construction clay before the sod goes down.",
    intro: [
      "Beaumont is a town of newer houses, smaller side yards, and families who want the backyard finished: a privacy fence, a deck or patio, and grass that is not sitting in builder clay. The measurements are tight. A gate has to land where the deck stair is not, and the fence has to meet the neighbour’s height rules on a street where every lot was built in the same decade.",
      "Those lots often look flat and still drain toward the house. We check the grade before a patio or sod locks it in. The same crew can add the entry stairs, a small retaining edge, or the fence in one scope.",
    ],
    facts: [
      {
        title: "New-lot clay",
        body: "Builder clay is a poor surface for sod and pavers. Loam and grade are part of the work when the yard still sheds water at the foundation.",
      },
      {
        title: "Tight side yards",
        body: "Fence posts, gates, and deck stairs are laid out together so a four-foot side yard can still take a mower and a bin.",
      },
    ],
    serviceNotes: {
      fencing:
        "Privacy and decorative fence sized for Beaumont’s newer lots, with gates placed around decks and utility boxes.",
      decks:
        "Composite, cedar, and pressure-treated decks, plus railings, on lots where the stair and the fence have to share a small yard.",
      basements:
        "Basement finishing, bathrooms, and suite upgrades when the house can meet the entrance, egress, and fire-separation rules.",
      stairs:
        "Front and rear entry stairs with anti-slip treads, built to stay walkable through a Beaumont winter.",
      landscaping:
        "Sod, loam, grading, patios, and drainage for yards that were left at construction grade.",
    },
    faqs: [
      {
        question: "Do you install privacy fences in new Beaumont communities?",
        answer:
          "Yes. We measure the lot lines, corners, and utility locations, then set posts for frost so the fence stays straight after the first winter.",
      },
      {
        question: "Can the fence, deck, and sod be one project?",
        answer:
          "Yes. That is a common Beaumont scope. One visit covers all three so the grade is finished before the fence bays and the grass go in.",
      },
    ],
  },
  {
    slug: "red-deer",
    href: "/areas/red-deer",
    name: "Red Deer",
    note: "City lots in Red Deer and acreages in Red Deer County.",
    metaTitle: "Red Deer Fence, Deck & Suite Contractor",
    metaDescription:
      "Fences, decks, basement suites, stairs, and landscaping in Red Deer. Frost, prairie wind, and a crew that travels from Edmonton.",
    keywords: [
      "Red Deer fence company",
      "deck builder Red Deer",
      "basement suite Red Deer",
      "landscaping Red Deer Alberta",
      "Red Deer County fencing",
    ],
    heroTitle: "Fences, decks, and yards for Red Deer, from the Edmonton crew.",
    heroText:
      "Red Deer is its own city, about halfway between Edmonton and Calgary. The crew drives down from the Edmonton base. There is no Red Deer office.",
    intro: [
      "Red Deer is not a Capital Region suburb. It is a city on the highway between Edmonton and Calgary. Lots in Timberlands and Kentwood, and acreages past the city limit, are quoted as Red Deer work. Acreages are Red Deer County. InsideOut builds the work.",
      "Central Alberta clay heaves after breakup, and an open Red Deer County quarter takes more prairie wind than a sheltered Edmonton crescent. Posts, deck footings, and gate leaves are set and braced for that. The same Edmonton crew does the site visit and the build. The quote includes the drive. We do not keep a shop or a street address in Red Deer.",
    ],
    facts: [
      {
        title: "Prairie wind, frost, and clay",
        body: "Posts, deck footings, and stair pads are set for the frost that moves central Alberta clay. Open lots and Red Deer County acreages get bracing and gate hardware that still work in a prairie wind.",
      },
      {
        title: "Travel from Edmonton",
        body: "The crew is based in Edmonton and travels for Red Deer work. The visit and the build are the same people. There is no Red Deer office and no street address to drop into.",
      },
    ],
    serviceNotes: {
      fencing:
        "Privacy fence on Red Deer lots, and longer wind-braced lines and gates on Red Deer County acreages, set for frost and clay.",
      decks:
        "Decks and railings detailed for snow load and prairie wind.",
      basements:
        "Basement finishes and suite upgrades, including egress, alarms, fire separation, and a separate entrance.",
      stairs:
        "Interior stair repairs and exterior entries with anti-slip treads for a central Alberta winter of ice and wind.",
      landscaping:
        "Grade, drainage, sod, and patios on Red Deer clay, including lots where spring melt sits against the foundation.",
    },
    faqs: [
      {
        question: "Do you have an office in Red Deer?",
        answer:
          "No. The crew is based in Edmonton and travels for Red Deer and Red Deer County work. There is no Red Deer shop and no street address. Call the number on this site to book the visit.",
      },
      {
        question: "Do you take acreages around Red Deer?",
        answer:
          "Yes. Red Deer County parcels are part of the service area, including longer fence lines, gates, and drainage. The Edmonton crew does the site visit and the build, and the quote includes the trip.",
      },
    ],
  },
] as const satisfies readonly ServiceArea[]

export function getServiceArea(slug: string) {
  return serviceAreas.find((area) => area.slug === slug)
}
