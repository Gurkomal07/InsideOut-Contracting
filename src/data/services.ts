import type { ServiceSlug } from "@/data/catalog"

export type ServiceIcon = "fence" | "deck" | "basement" | "stairs" | "landscape"

export type Offering = {
  name: string
  summary: string
}

export type ServicePrep = {
  visit: readonly string[]
  start: readonly string[]
}

export type ServiceGroup = {
  id: string
  title: string
  lede: string
  offerings: Offering[]
  checklist?: { label: string; detail: string }[]
}

export type Service = {
  slug: ServiceSlug
  name: string
  href: `/services/${ServiceSlug}`
  icon: ServiceIcon
  cardText: string
  highlights: readonly string[]
  metaTitle: string
  metaDescription: string
  keywords: readonly string[]
  heroEyebrow: string
  heroTitle: string
  heroText: string
  intro: string
  sectionNote: string
  groups: readonly ServiceGroup[]
  localNotes: readonly { title: string; body: string }[]
  prepare: ServicePrep
  faqs: readonly { question: string; answer: string }[]
}

export const serviceCardPhotos: Record<
  ServiceSlug,
  { src: string; alt: string; width: number; height: number }
> = {
  fencing: {
    src: "/services/fencing-crew.jpg",
    alt: "A crew member drilling a cedar fence in a backyard.",
    width: 1024,
    height: 436,
  },
  decks: {
    src: "/services/decks-crew.jpg",
    alt: "Two crew members building a wood deck against a brick house.",
    width: 1024,
    height: 363,
  },
  basements: {
    src: "/services/basements-crew.jpg",
    alt: "Two crew members hanging drywall in an unfinished basement.",
    width: 1024,
    height: 558,
  },
  stairs: {
    src: "/services/stairs-crew.jpg",
    alt: "Two crew members building an interior stair.",
    width: 1024,
    height: 558,
  },
  landscaping: {
    src: "/services/landscaping-crew.jpg",
    alt: "A crew planting a hydrangea and laying sod beside a wood fence.",
    width: 1024,
    height: 363,
  },
}

export const services = [
  {
    slug: "fencing",
    name: "Fencing & Gates",
    href: "/services/fencing",
    icon: "fence",
    cardText: "City privacy fences, acreage lines, and gates set below the frost line.",
    highlights: ["Wood, cedar, vinyl, and iron", "Farm, elk, and wildlife fence", "Cantilever and automated gates"],
    metaTitle: "Fencing & Gates in Edmonton",
    metaDescription:
      "Wood, vinyl, chain link, farm, and wildlife fencing in Edmonton and on acreages. Frost-line posts, gates, repairs, and removal.",
    keywords: [
      "Edmonton fence company",
      "acreage fencing Edmonton",
      "cedar fence Edmonton",
      "chain link fence Edmonton",
      "farm fence Parkland County",
      "cantilever gate Edmonton",
      "wildlife fence Alberta",
    ],
    heroEyebrow: "Residential, acreage, and farm fencing",
    heroTitle: "Fences and gates that stay straight after an Edmonton winter.",
    heroText:
      "From a cedar privacy fence in Terwillegar to a page-wire line on a Parkland acreage, the work starts in the ground. Posts, braces, and gate posts are set for frost heave, clay, and the wind that comes across an open quarter.",
    intro:
      "A fence in this region fails at the post, not the picket. We build residential, decorative, farm, and specialty fence, then keep it working with gate service, staining, and repairs. One crew can also tie the new line into a deck, a dog run, or the grading so water is not trapped against the boards.",
    sectionNote: "A fence in this region fails at the post, not the picket.",
    groups: [
      {
        id: "residential",
        title: "Residential & decorative",
        lede: "City and town lots need a fence that meets the neighbour, the lane, and the sightlines at the corner. We build for privacy, pets, and the way Edmonton front yards are actually used.",
        offerings: [
          {
            name: "Wood fence",
            summary:
              "Pressure-treated posts and rails with spruce or pine boards for side yards, lanes, and back-property lines. Boards are spaced for drainage so meltwater does not sit in the bay.",
          },
          {
            name: "Cedar fence",
            summary:
              "Western red cedar for homeowners who want a tighter grain and a stain that holds colour. We recommend a finish schedule, because Edmonton sun and chinook winds dry bare cedar fast.",
          },
          {
            name: "Vinyl fence",
            summary:
              "Routed vinyl privacy and semi-privacy systems that do not need staining. Panels are reinforced for wind on exposed south and west lots, with aluminium inserts where the manufacturer requires them.",
          },
          {
            name: "PVC fence",
            summary:
              "Heavier PVC rails and posts for pools, play areas, and lots that want a smoother face than wood. Expansion is allowed for in the layout so a minus-thirty night does not rack the gates.",
          },
          {
            name: "Aluminum fence",
            summary:
              "Open aluminum picket for front yards and pool codes that want visibility. The finish is chosen for road salt and the splash from a driveway, not a coastal brochure.",
          },
          {
            name: "Ornamental fence",
            summary:
              "Decorative metal with tighter spacing and a finished top line for frontages in Glenora, Highlands, and newer estate streets. Posts are set so the panels stay in one plane.",
          },
          {
            name: "Iron fence",
            summary:
              "Steel and iron-style picket, including repairs to older ornamental runs. We treat cut ends and set hinges that can be adjusted after the first winter.",
          },
          {
            name: "Chain link",
            summary:
              "Galvanized and vinyl-coated chain link for pets, side yards, sports edges, and commercial lanes. Framework is sized to the height and to the gates hanging on it.",
          },
          {
            name: "Privacy slats",
            summary:
              "Slats for chain link and pool fences when you need to close the view without rebuilding the frame. We match the insert to the mesh so it stays locked through wind and freeze.",
          },
        ],
      },
      {
        id: "acreage",
        title: "Farm, acreage & specialty",
        lede: "Rural lines are a different trade. Brace assemblies, stretch, wildlife pressure, and drift control matter more than a decorative cap. We build them for Parkland, Strathcona, Leduc, and Sturgeon acreages.",
        offerings: [
          {
            name: "Timber fence",
            summary:
              "Heavy timber rails and posts for entrances, corrals, and the first run a visitor sees. Spans are kept short enough that a wet spring does not sag the rail.",
          },
          {
            name: "Farm fence",
            summary:
              "Mixed livestock perimeter with proper end braces, gate posts, and wire tension. Laid out for machinery access, not just the property pin on a drawing.",
          },
          {
            name: "Barbwire",
            summary:
              "Barbed-wire strands on wood or steel posts for pasture edges and cross-fences. Corners are braced so the strain stays in the assembly instead of pulling the end post over.",
          },
          {
            name: "Page wire",
            summary:
              "Woven page wire for cattle, horses, and mixed farms where a single strand is not enough. We step the wire on grade changes instead of leaving a gap at the dips.",
          },
          {
            name: "Elk & sheep fencing",
            summary:
              "Taller, tighter mesh and closer posts for elk and sheep that test a cattle fence. Heights and apron details are matched to the animals you actually run.",
          },
          {
            name: "Wildlife fence",
            summary:
              "Exclusion fence for deer and similar pressure along shelterbelts, gardens, and new acreage yards. Gates are planned so the opening is not the weak point.",
          },
          {
            name: "Snow fence",
            summary:
              "Seasonal drift fence set back from the driveway or yard so the snow drops before it reaches the lane. We place it for the prevailing wind, then take it down when breakup starts.",
          },
          {
            name: "Dog kennels",
            summary:
              "Framed kennels with a secure latch, a dig skirt where dogs tunnel, and a roof or top rail when the breed can climb. Drainage is sloped out of the pen.",
          },
          {
            name: "Dog runs",
            summary:
              "Side-yard and acreage runs sized to the dog and the gate you will actually use in January. Latches are reachable with gloves on.",
          },
          {
            name: "Temporary panels",
            summary:
              "Freestanding panels for construction edges, events, and short-term animal control. Weighted and tied so a Chinook gust does not walk them across the yard.",
          },
        ],
      },
      {
        id: "gates",
        title: "Gates, repairs & groundwork",
        lede: "The gate is the part you touch every day, and the hole is the part that decides whether it still latches in March. We build new openings and repair the ones winter already won.",
        offerings: [
          {
            name: "Cantilever gates",
            summary:
              "Sliding gates that clear a driveway without a track in the gravel or the ice. Counterbalance and rollers are sized to the leaf so it does not droop after the first season.",
          },
          {
            name: "Swing gates",
            summary:
              "Single and double swing gates for city lanes and acreage entrances, hung on posts that are heavier than the fence line. Clearance allows for snow pack.",
          },
          {
            name: "Automated gates",
            summary:
              "Operators, loops or probes, and safety edges for homeowners who want the gate to open from the truck. Power and low-voltage runs are planned before the posts are set.",
          },
          {
            name: "Gate & latch repair",
            summary:
              "Hinges, drop rods, latches, and sagging leaves. We reset what can be saved and replace the post when the concrete pier has heaved past adjustment.",
          },
          {
            name: "Replacing posts in concrete",
            summary:
              "Old piers cut out and new posts set below frost, including the messy ones tight to a garage or a neighbour’s walk. The fence is braced while the bay is open.",
          },
          {
            name: "Repairing pickets & rails",
            summary:
              "Split rails, broken pickets, and kicked boards replaced in kind so the run does not look patched. We match stain as closely as weathered wood allows.",
          },
          {
            name: "Power washing & staining",
            summary:
              "Wash, dry time, and a stain or sealant chosen for cedar and spruce in a dry Alberta climate. Booked when nights stay above the product’s cure range.",
          },
          {
            name: "Post holes",
            summary:
              "Augered and hand-dug holes through sod, gravel, and the clay that shows up a foot down. Width and depth follow the post size and the frost requirement, not a single habit.",
          },
          {
            name: "Post setting",
            summary:
              "Posts plumbed, braced, and set in concrete or compacted gravel as the fence type requires. Lines are pulled before the mix goes in, not after it cures crooked.",
          },
          {
            name: "Post topping",
            summary:
              "Posts cut to a consistent height after they are set, with tops treated so the end grain is not the first place rot starts.",
          },
          {
            name: "Post pulling",
            summary:
              "Old wood and steel posts pulled, including broken ones left in the ground from a previous fence. Holes are filled so they are not a trip or a mower hazard.",
          },
          {
            name: "Screw piles",
            summary:
              "Helical piles for gate posts and fence lines where poured piers fight a high water table or a short season. Used when the soil and the load call for them.",
          },
          {
            name: "Fence demolition & removal",
            summary:
              "Old fence, wire, and concrete tops taken out and hauled away before the new line starts. Nails are not left in the grass for the mower, or for a dog.",
          },
        ],
      },
    ],
    localNotes: [
      {
        title: "Frost and clay",
        body: "Edmonton-area clay heaves. Posts and gate leaves are detailed for that movement, with drainage at the base of wood fences so meltwater is not stored against the grain.",
      },
      {
        title: "Shared lot lines",
        body: "We locate the work on your side of the pins and talk through gates, finished face, and height before boards go up. A survey is worth it when the pins are missing.",
      },
      {
        title: "Wind on the open lots",
        body: "Acreage privacy fences and tall wildlife runs are braced for exposure. A panel that is fine in Riverbend can sail on a quarter section if the posts are light.",
      },
    ],
    prepare: {
      visit: [
        "Walk the fence line and note each gate, which way it should swing, and which face the neighbour sees.",
        "Point out property pins you know, and say if the line is still in dispute.",
        "Mention pets, an invisible dog fence, and whether a run is shared with the neighbour.",
        "Say if the property is a city lot or an acreage, and flag irrigation, septic, or overhead lines you know about.",
        "Have someone who can walk the property with the estimator.",
      ],
      start: [
        "Clear bins, vehicles, and stored items off the fence line and out of the gate swing.",
        "Settle height, colour, and gate swing before the material is ordered.",
        "Keep pets inside or penned away from the dig.",
        "Leave a path for the auger and a spot to stage posts.",
        "On acreages, mark septic, irrigation, and anything buried so locates happen before posts go in.",
      ],
    },
    faqs: [
      {
        question: "How deep do you set fence posts around Edmonton?",
        answer:
          "Deep enough to get below the frost that heaves local clay, and wide enough for the post and the concrete or compaction the fence type needs. Gate posts go deeper and larger than line posts. The written quote states the setting method before we dig.",
      },
      {
        question: "Can you repair a fence without replacing the whole run?",
        answer:
          "Often, yes. Pickets, rails, latches, and a single heaved post can be replaced in place. If the posts are rotten at grade or the line has walked out of plumb, a partial rebuild costs less than chasing it every spring.",
      },
      {
        question: "Will you remove the old fence and the concrete?",
        answer:
          "Yes. Demolition, post pulling, and hauling are part of the scope when you want them. Leaving old piers in the ground is how the next line ends up crooked.",
      },
    ],
  },
  {
    slug: "decks",
    name: "Decks & Outdoor Living",
    href: "/services/decks",
    icon: "deck",
    cardText: "Decks, railings, and covered rooms framed for snow load.",
    highlights: ["Composite, cedar, and PVC", "Glass and metal railings", "Pergolas, covers, and sunrooms"],
    metaTitle: "Decks & Outdoor Living in Edmonton",
    metaDescription:
      "Composite, cedar, PVC, and waterproof decks, glass railings, pergolas, and sunrooms in Edmonton. Built for snow load.",
    keywords: [
      "deck builder Edmonton",
      "composite deck Edmonton",
      "cedar deck Edmonton",
      "glass railing Edmonton",
      "sunroom Edmonton",
      "pergola Edmonton",
    ],
    heroEyebrow: "Decks, railings, and four-season rooms",
    heroTitle: "Decks and outdoor rooms built for snow load, not just July.",
    heroText:
      "An Edmonton deck carries people, planters, and a winter of snow. We frame, deck, and rail for that load, then add the covers, screens, and sunrooms that make the space usable past Labour Day.",
    intro:
      "We design the structure to the house, the grade, and the way you want to leave the kitchen.",
    sectionNote: "We size framing for Alberta snow, not a mild coastal table.",
    groups: [
      {
        id: "builds",
        title: "Deck builds & repairs",
        lede: "The surface is the last decision. Footings, beams, and ledger attachment decide whether the deck is still true after the first heavy snow.",
        offerings: [
          {
            name: "Composite decks",
            summary:
              "Capped composite boards in a fastened or hidden-clip system. Gapping allows for movement in a climate that swings from a hot July deck to a frozen one.",
          },
          {
            name: "Pressure-treated decks",
            summary:
              "Treated framing and decking when you want a solid platform and a lower material cost. We specify stain timing so the treatment can dry before it is sealed.",
          },
          {
            name: "PVC decks",
            summary:
              "Cellular PVC boards where you want a cooler, paintable, or low-maintenance surface. Spans follow the board’s rating, not a wood habit from an older deck.",
          },
          {
            name: "Cedar decks",
            summary:
              "Cedar decking and, where it suits the design, cedar accents over a treated frame. A good choice when the deck has to sit beside an existing cedar fence.",
          },
          {
            name: "Vinyl waterproof decking",
            summary:
              "Sheet vinyl membranes over a sloped, solid walking surface, often above a living space or a patio that has to stay dry. Seams and drips are detailed so water leaves the building.",
          },
          {
            name: "Deck building",
            summary:
              "Full builds from layout and footings through boards, skirts, and stairs. We coordinate the railing, lighting, and any tie-in to a new patio or fence.",
          },
          {
            name: "Repairing & waterproofing",
            summary:
              "Soft boards, bouncy spans, failed flashings, and tired membranes. We open what we have to, sister or replace the structure, and close it so water cannot get back into the rim.",
          },
        ],
      },
      {
        id: "railings",
        title: "Railings & add-ons",
        lede: "Guards, covers, and rooms are what turn a platform into a place you use. Glass and metal want a straight frame. A sunroom wants insulation and a real heating plan.",
        offerings: [
          {
            name: "Wood railings",
            summary:
              "Built wood guards and handrails, capped and spaced for the guard height the code expects. Posts are blocked back to the frame, not face-screwed into a single board.",
          },
          {
            name: "Aluminum railings",
            summary:
              "Pre-finished aluminum systems that stay straight and do not need a spring stain. Picked when the deck is composite or the house already has metal soffit and fascia.",
          },
          {
            name: "Composite railings",
            summary:
              "Composite posts and rails matched to the deck colour. A low-maintenance guard for homeowners who do not want another piece of wood to oil.",
          },
          {
            name: "Glass railings",
            summary:
              "Tempered glass panels with aluminum or stainless posts, including LED lighting in the rail or post caps. Circuits are exterior-rated and planned with the framing, not added as an afterthought.",
          },
          {
            name: "Deck lighting",
            summary:
              "Post caps, riser lights, and low-voltage runs that mark the stairs after dark. Useful from the first short evenings in September through the months you are shovelling the steps.",
          },
          {
            name: "Pergolas",
            summary:
              "Attached and freestanding pergolas sized for snow and for the shade you actually want. Beam connections are through-bolted, not hung on deck screws.",
          },
          {
            name: "Arbors",
            summary:
              "Entry arbors and gate structures that mark a garden walk or a side-yard passage. Built to share posts with a fence when that keeps the line cleaner.",
          },
          {
            name: "Patio covers",
            summary:
              "Solid and insulated covers over an existing patio or a new deck, pitched to move snow and rain away from the house. Columns land on footings, not on pavers.",
          },
          {
            name: "Awnings",
            summary:
              "Fixed and retractable awnings for doors and west-facing glass that overheat in June. Mounting is lagged into structure, and the pitch sheds water past the step.",
          },
          {
            name: "Three- and four-season sunrooms",
            summary:
              "Three-season rooms for the long shoulder seasons, and insulated four-season rooms you can heat in January. We coordinate glazing and frost-protected foundations.",
          },
          {
            name: "Screen rooms",
            summary:
              "Screened enclosures that keep the evening usable when the mosquitoes show up, with a roof that can take a wet spring snow. Frames are tied to the deck, not clipped to the boards only.",
          },
          {
            name: "Gazebos",
            summary:
              "Site-built gazebos for a yard that needs a shaded room off the house. Anchored for wind, with a floor that drains instead of cupping.",
          },
          {
            name: "Privacy walls",
            summary:
              "Framed privacy screens and partial walls on the deck when the neighbour’s window sits six feet off your table. Spaced or solid, and braced back to the structure.",
          },
        ],
      },
    ],
    localNotes: [
      {
        title: "Snow on the joists",
        body: "We size framing for Alberta snow, not a mild coastal table. Guards, covers, and pergolas are part of that load path.",
      },
      {
        title: "Ledgers and ice",
        body: "Where a deck meets the house, flashing and a drained detail matter more than the board colour. Ice damming at a patio door is a flashing problem we design out.",
      },
    ],
    prepare: {
      visit: [
        "Decide roughly where you leave the house and which yard the stair should land in.",
        "Note a wet spot, a downspout, or a door the deck has to clear.",
        "Say whether you want an open deck, a cover, or a sunroom so the visit measures the right structure.",
        "Clear a path to the existing ledger, the grade under the deck, and the side-yard access.",
        "Have someone who can walk the yard and the side of the house.",
      ],
      start: [
        "Move furniture, planters, and the grill off the old deck or the work area.",
        "Confirm board, rail, and stair choices before material is ordered.",
        "Keep pets and children out of the footing area.",
        "Leave a path for lumber and a place for the crew to stage.",
      ],
    },
    faqs: [
      {
        question: "Composite or cedar for an Edmonton deck?",
        answer:
          "Composite if you want to stop staining. Cedar if you want the grain and you will oil it. Both sit on a frame and footings that matter more than the board. We will say which surface fits the span, the budget, and the sun on that side of the house.",
      },
      {
        question: "Can you put a four-season sunroom on an existing deck?",
        answer:
          "Only if the footings, beams, and ledger were built for a room and a snow load. Many open decks were not. We inspect the structure and price the upgrades, or a new foundation, before anyone orders glass.",
      },
      {
        question: "Can the deck, railing lights, and a new patio be one project?",
        answer:
          "Yes. Tell us on the quote form. One layout keeps the stair, the patio edge, and the downspouts from landing on each other.",
      },
    ],
  },
  {
    slug: "basements",
    name: "Basement Development & Legal Suites",
    href: "/services/basements",
    icon: "basement",
    cardText: "Legal full basement finishes, built to the items reviewers check.",
    highlights: ["Secondary and in-law suites", "Edmonton code upgrades", "Framing through kitchens and baths"],
    metaTitle: "Basement Suites & Development in Edmonton",
    metaDescription:
      "Legal secondary suites and basement finishing in Edmonton. Egress, fire separation, kitchens, and the items reviewers check for secondary suites.",
    keywords: [
      "legal basement suite Edmonton",
      "secondary suite Edmonton",
      "basement development Edmonton",
      "in-law suite Edmonton",
      "egress window Edmonton",
      "basement renovation Edmonton",
    ],
    heroEyebrow: "Secondary suites and finished basements",
    heroTitle: "Basement suites built to the items reviewers check.",
    heroText:
      "A legal suite is a building, not a bedroom with a hot plate. We develop secondary suites, family suites, and in-law suites to the code items Edmonton checks, and we finish basements that are not suites with the same care for water and heat.",
    intro:
      "Most of this work happens while the house is occupied. We sequence demolition, mechanical rough-in, and close-in so you are not living in dust for a month longer than the job requires. Where a crack, a sump, or a low joist bay would fail a review, we correct it before the drywall hides it.",
    sectionNote: "A legal suite is a building, not a bedroom with a hot plate.",
    groups: [
      {
        id: "suites",
        title: "Legal secondary suites",
        lede: "Edmonton, and the counties around it, treat a rented or self-contained suite as a dwelling. The list below is what reviewers look for. We build and upgrade to those requirements.",
        offerings: [
          {
            name: "Secondary suites",
            summary:
              "Self-contained basement suites with their own entrance, kitchen, bathroom, and the life-safety items a reviewer checks. Planned for a legal rental, not an informal bedroom.",
          },
          {
            name: "Family suites",
            summary:
              "Suites arranged for parents or adult children, with the same code separation as a rental when the City requires it. Layouts keep laundry, storage, and the mechanical room usable for both homes.",
          },
          {
            name: "In-law suites",
            summary:
              "A quieter plan: one bedroom or two, a full bath, and a kitchen that does not steal the only storage bay. Doors and sightlines are worked out before framing so the suite feels like its own place.",
          },
          {
            name: "Life-safety rough-in",
            summary:
              "Egress, alarms, fire separation, and the mechanical items a reviewer looks for. InsideOut builds that work.",
          },
          {
            name: "Upgrading existing suites to City of Edmonton code",
            summary:
              "Older suites that no longer match the current secondary-suite rules. We open walls where we must, correct the life-safety items, and close them.",
          },
        ],
        checklist: [
          {
            label: "Ceiling height",
            detail:
              "Framed and finished to the ceiling height the Alberta Building Code requires for a secondary suite, including the lower height the code allows under beams and ducts.",
          },
          {
            label: "Interconnected smoke detectors",
            detail:
              "Smoke and carbon-monoxide alarms that sound together in the suite and the main home, hardwired with battery backup.",
          },
          {
            label: "Egress windows",
            detail:
              "Bedroom egress windows sized and sill-heighted to the code, with a window well and a drain when the grade buries the opening.",
          },
          {
            label: "Full kitchen",
            detail:
              "Sink, cooking appliance, fridge space, counter, and ventilation that meet a suite kitchen, not a wet bar.",
          },
          {
            label: "Bathroom",
            detail:
              "A full bathroom with an exhaust fan vented outdoors and a layout that still fits a door swing in a tight bay.",
          },
          {
            label: "Separate entrance",
            detail:
              "A dedicated exterior door so the suite does not rely on walking through the other home. Stairwells and landings are part of that scope when the grade requires them.",
          },
          {
            label: "Fire separation",
            detail:
              "The rated drywall assembly and doors between the suite and the rest of the house, built the way the reviewed drawings specify.",
          },
          {
            label: "Sound insulation",
            detail:
              "Insulation and resilient channel or an equivalent assembly in the shared floor and walls, so the suite is livable as well as legal.",
          },
          {
            label: "Independent heating",
            detail:
              "A separate furnace or another approved system that gives the suite its own temperature control when the house needs it.",
          },
        ],
      },
      {
        id: "finishing",
        title: "Finishing & structural",
        lede: "Suite or not, a basement in Edmonton clay has to stay dry, warm, and square. We do the framing and the finishes, and the groundwork that keeps both of them from failing.",
        offerings: [
          {
            name: "Framing",
            summary:
              "Walls laid out for mechanical rooms, future furniture, and the bulkheads that ducts actually need. Straight plates, solid backing for cabinets and rails.",
          },
          {
            name: "Drywall",
            summary:
              "Board on the walls and on the ceilings, including the fire-rated layers a suite assembly calls for. Corners are backed so they do not crack at the first season change.",
          },
          {
            name: "Mudding",
            summary:
              "Taped, coated, and sanded to a paint-ready finish. We do not skip the coats on the ceiling, where basement light shows every ridge.",
          },
          {
            name: "Painting",
            summary:
              "Prime and finish coats suited to drywall and to the moisture in a lower level. Colour is yours. Coverage is ours.",
          },
          {
            name: "Flooring",
            summary:
              "Vinyl plank, laminate, carpet, and tile over a flat substrate. We level the slabs that need it so the floor does not telegraph every trowel mark.",
          },
          {
            name: "Waterproof tile work",
            summary:
              "Shower and bath tile on a waterproofed assembly, not on bare drywall. Drains, niches, and the curb are sloped and membrane-wrapped.",
          },
          {
            name: "Insulation",
            summary:
              "Blanket, rigid, and rim-joist insulation with a vapour-control layer that matches a below-grade wall. Warm floors start at the concrete edge, not at the thermostat.",
          },
          {
            name: "Foundation crack repair",
            summary:
              "Injection of non-structural cracks, and an engineer when the movement looks structural. We pair the repair with grading or a sump when water is the real source.",
          },
          {
            name: "Sump pump installation",
            summary:
              "Pit, pump, check valve, and a discharge that does not dump onto the neighbour or onto your own foundation. Battery backup is available for outages during a spring melt.",
          },
          {
            name: "Concrete cutting for windows and doors",
            summary:
              "Openings cut for new basement windows and exterior doors, with lintels and wells as the engineer or the code requires. The cut is the start of the egress, not the whole job.",
          },
          {
            name: "Energy-efficiency upgrades",
            summary:
              "Better insulation, air sealing, ventilation, and lighting in the lower level. Suite work can include a heat-recovery ventilator when the mechanical design calls for fresh air.",
          },
          {
            name: "Kitchen & bathroom renovations",
            summary:
              "New suites and refreshed main-floor or basement kitchens and baths. Plumbing rough-in, ventilation, and finishes coordinated so the tile and the cabinets land on the same plan.",
          },
        ],
      },
    ],
    localNotes: [
      {
        title: "Rough-in before drywall",
        body: "The framing, mechanical, and life-safety work has to be visible before it is boarded. We do not close a suite early just to make it look finished.",
      },
      {
        title: "Water first",
        body: "A finished basement on a wet slab is a tear-out waiting for spring. Cracks, sumps, and exterior grade are priced before the flooring.",
      },
      {
        title: "Occupied houses",
        body: "Dust walls, daily cleanup, and a clear path to the electrical panel. You should be able to live upstairs while the lower level is under construction.",
      },
    ],
    prepare: {
      visit: [
        "Say whether you want a legal suite or a family finish. Those are different scopes.",
        "Note any water history: a wet wall, a sump, a crack, or a smell after breakup.",
        "Point out the existing entrance, the furnace, and where an egress window could go.",
        "Clear a path so the ceiling, the stair, and the mechanical room can be seen.",
        "Have someone who can walk the basement and the outside wall.",
      ],
      start: [
        "Move stored belongings out of the rooms that will be opened.",
        "Confirm the suite goal, the kitchen location, and the entrance before material is ordered.",
        "Keep pets out of the work area, and arrange access if you will be at work.",
        "Leave a parking or lane path for material, and a clear route to the panel.",
      ],
    },
    faqs: [
      {
        question: "Can you legalize a basement that was finished years ago?",
        answer:
          "Often, with openings. Ceiling height, egress, fire separation, alarms, heating, and the kitchen are the usual gaps. We inspect and tell you what has to change. InsideOut builds the upgrade.",
      },
      {
        question: "What is the difference between a secondary suite and a bedroom downstairs?",
        answer:
          "A bedroom is part of the main house. A secondary suite is a self-contained dwelling with its own entrance, kitchen, bathroom, fire separation, and life-safety systems. If you plan to rent it, or if it already functions as its own home, it needs to be the second thing.",
      },
      {
        question: "Do you cut the concrete for egress windows?",
        answer:
          "Yes. Cutting, the window, the well, drainage, and the interior finish are one scope. If the opening needs an engineer’s lintel, that is identified before the saw shows up.",
      },
      {
        question: "How long does a legal suite take?",
        answer:
          "A straightforward finish is often a few weeks. A legal suite with a new entrance, kitchen, and egress takes longer.",
      },
    ],
  },
  {
    slug: "stairs",
    name: "Custom Stairs & Railings",
    href: "/services/stairs",
    icon: "stairs",
    cardText: "Interior features and exterior stairs detailed for snow and ice.",
    highlights: ["Measured custom staircases", "Glass and wood railings", "Anti-slip treads for winter"],
    metaTitle: "Custom Stairs & Railings in Edmonton",
    metaDescription:
      "Custom interior and exterior stairs, glass railings, and anti-slip treads in Edmonton. Repairs and guardrails built for Alberta snow and ice.",
    keywords: [
      "custom stairs Edmonton",
      "stair railing Edmonton",
      "glass railing stairs Edmonton",
      "exterior stairs snow ice",
      "handrail replacement Edmonton",
      "basement stair builder",
    ],
    heroEyebrow: "Interior and exterior stairs",
    heroTitle: "Stairs measured for the house, and for ice at the door.",
    heroText:
      "A stair is a sequence of rises that has to match the floor you already have. We design, measure, and install interior and exterior stairs, then repair the ones winter, pets, and twenty years of traffic have worn out.",
    intro:
      "Interior stairs are finish carpentry. Exterior stairs are a safety detail: drainage, a grip surface, and a guard that you can still hold with a mitt on. We do both, including glass railings where the opening should stay bright.",
    sectionNote: "A stair is a sequence of rises that has to match the floor you already have.",
    groups: [
      {
        id: "build",
        title: "Interior & exterior stairs",
        lede: "New stairs start with a measure of the existing opening, the headroom, and the landings. We do not force a stock rise into a house that was framed in 1978.",
        offerings: [
          {
            name: "Designing, measuring & installing staircases",
            summary:
              "Straight, L-shaped, and winder layouts set out from the actual floors. Stringers, treads, and risers are built to a consistent rise so the last step is not the surprise.",
          },
          {
            name: "Handrails & balustrades",
            summary:
              "Graspable handrails and balustrades at the height and strength the code expects. Returns, brackets, and wall rails are part of the stair, not a hardware-store add-on.",
          },
          {
            name: "Custom stairs & renovations",
            summary:
              "Replacement stairs during a basement development, a deck rebuild, or a main-floor renovation. Matched to new flooring and to the railing you want to see from the landing.",
          },
          {
            name: "Glass railings",
            summary:
              "Glass guards on interior openings and on exterior decks and landings. Panels are tempered, shoes or spigots are anchored to structure, and the handrail is still graspable in gloves.",
          },
        ],
      },
      {
        id: "repairs",
        title: "Repairs & winter safety",
        lede: "Edmonton exterior stairs take sand, salt, freeze, and a steel shovel. We repair the structure and upgrade the surface so the way into the house is predictable in January.",
        offerings: [
          {
            name: "Repairing worn steps",
            summary:
              "Cupped treads, cracked nosings, and soft stringers replaced or rebuilt. We look for the rot at the bottom cut, where meltwater sits, before we only cover the symptom.",
          },
          {
            name: "Replacing materials",
            summary:
              "Wood treads swapped for more durable stock, composite, or a metal pan with a grip insert. Risers and skirts are rebuilt when the face is what failed.",
          },
          {
            name: "Updating handrails",
            summary:
              "Loose brackets, rails that are too low, and decorative rails you cannot actually hold. Updated to a profile and height you can use, inside or at the entry.",
          },
          {
            name: "Reinforcing structures",
            summary:
              "Bouncy interior runs and racked exterior stringers stiffened or rebuilt. Posts are re-anchored to framing or to a footing, not to a hollow trimmer.",
          },
          {
            name: "Anti-slip treads & guardrails",
            summary:
              "Grit inserts, grooved treads, and guards built for exterior stairs that see Alberta snow and ice. Openings, heights, and a continuous handrail are set so a shovel and a boot both have a place.",
          },
        ],
      },
    ],
    localNotes: [
      {
        title: "Ice at the entry",
        body: "Exterior treads are pitched to shed water, and the landing is kept out of the downspout’s path. Salt-resistant materials are used where the surface will be de-iced.",
      },
      {
        title: "Headroom in older homes",
        body: "Basement stairs in post-war Edmonton houses are often tight. We measure headroom before we promise a new run that will not fit the joists.",
      },
      {
        title: "Guards you can hold",
        body: "A glass panel is not a handrail. Where the code wants a graspable rail, it is included, including on exterior stairs you use in mittens.",
      },
    ],
    prepare: {
      visit: [
        "Note which stairs are the problem: interior, front entry, deck, or basement.",
        "Say if they ice over, feel soft, or the rail moves.",
        "Clear the stair and the landing so the stringers and the pad can be seen.",
        "Mention a deck, a suite entrance, or a fence gate that shares the same side of the house.",
        "Have someone who can walk the stair with the estimator.",
      ],
      start: [
        "Keep mats, storage, and vehicles off the stair and the landing.",
        "Confirm tread style and rail before material is ordered.",
        "Plan another way in if the entry stair is the one being rebuilt.",
        "Keep pets off the work and away from open risers.",
        "Leave access for the crew and a spot to stage treads.",
      ],
    },
    faqs: [
      {
        question: "Can you replace just the treads?",
        answer:
          "Yes, when the stringers are sound. If the wood is soft at the bottom or the rise is inconsistent enough to be a trip, we will say so and price the rebuild instead of a cover-up.",
      },
      {
        question: "Are glass railings practical in winter?",
        answer:
          "On a covered or interior opening, yes. On a fully exposed exterior stair we will talk about snow, cleaning, and a graspable rail before we specify glass. The anchor has to hit structure either way.",
      },
      {
        question: "Can exterior stair work happen in winter?",
        answer:
          "Repairs and new framed stairs, yes, when we can keep the fasteners and the footings honest. Concrete pads are scheduled for weather that will let them cure. Anti-slip upgrades are a common winter call when a stair has already iced once.",
      },
    ],
  },
  {
    slug: "landscaping",
    name: "Landscaping & Yard Maintenance",
    href: "/services/landscaping",
    icon: "landscape",
    cardText: "Drainage, patios, and seasonal care for clay soil and a short summer.",
    highlights: ["Grading, walls, and patios", "Sod, irrigation, and lighting", "Spring, fall, and lawn programs"],
    metaTitle: "Landscaping & Yard Care in Edmonton",
    metaDescription:
      "Patios, drainage, retaining walls, sod, and seasonal lawn care in Edmonton and on acreages. Grading, irrigation, tree work, and spring and fall cleanups.",
    keywords: [
      "landscaping Edmonton",
      "retaining wall Edmonton",
      "interlock patio Edmonton",
      "yard drainage Edmonton",
      "sod installation Edmonton",
      "spring cleanup Edmonton",
      "acreage landscaping Alberta",
    ],
    heroEyebrow: "Construction, drainage, and seasonal care",
    heroTitle: "Yards built for clay soil and a short growing season.",
    heroText:
      "Edmonton dirt holds water, then heaves. We grade, drain, and build patios and walls that respect that, and we maintain the lawn through the weeks you actually get.",
    intro:
      "Landscape construction and weekly-or-seasonal maintenance are both on the same crew list, so a new patio is not left with downspouts emptying behind the wall. Acreages get the same attention for approaches, loam, and tree work.",
    sectionNote: "Edmonton dirt holds water, then heaves.",
    groups: [
      {
        id: "construction",
        title: "Landscape construction & design",
        lede: "The pretty layer sits on grade, base, and a place for water to go. We design and build the bones of the yard, then the rooms you sit in.",
        offerings: [
          {
            name: "Garden design",
            summary:
              "Plans for beds, paths, and the working parts of a yard: where snow is piled, where the mower turns, and which beds are worth watering in August.",
          },
          {
            name: "Drainage",
            summary:
              "Swales, catch basins, and solid pipe for clay that will not absorb a July storm. Water is taken to a proper outlet, not into the neighbour’s window well.",
          },
          {
            name: "Retaining walls",
            summary:
              "Segmental and timber walls with drained bases and geogrid when the height needs it. Engineering is included when the wall height needs it.",
          },
          {
            name: "Ponds",
            summary:
              "Lined garden ponds and small water features with a pump and a safe edge. We flag the job if it sits on a drainage right-of-way or an environmental setback.",
          },
          {
            name: "Irrigation",
            summary:
              "Zones for lawn and beds, with heads that are not spraying the fence or the sidewalk. Blow-outs are part of the fall conversation so the lines survive January.",
          },
          {
            name: "Shed construction",
            summary:
              "Site-built sheds on a proper base, level, and anchored. Doors are sized for the mower you own, and the roof is pitched away from the fence.",
          },
          {
            name: "Site preparation",
            summary:
              "Stripping sod, setting grades, and making room for a fence, a deck, or a patio. Access for the truck is planned so the front lawn is not the haul road.",
          },
          {
            name: "Sod installation",
            summary:
              "Fresh sod on prepared loam, rolled and watered in. We do not lay it over construction clay and hope. The first two weeks of water are written into the handoff.",
          },
          {
            name: "Outdoor fireplaces",
            summary:
              "Masonry and manufactured outdoor fireplaces with a hearth that is set, not perched on loose pavers. Clearance to the fence, the soffit, and the neighbour is checked first.",
          },
          {
            name: "Outdoor kitchens",
            summary:
              "Counters, grill stubs, and a weather-resistant work surface near the deck. Gas and electrical are roughed in to code, with a winter cover plan.",
          },
          {
            name: "Outdoor lighting",
            summary:
              "Path, step, and accent lighting on low voltage, so the walk from the garage is visible on a December evening. Transformers are placed where you can actually service them.",
          },
          {
            name: "Patios & pavers",
            summary:
              "Interlock and slab patios on a compacted base that accounts for frost. Edges are restrained so the first heave does not open a gap at the step.",
          },
          {
            name: "Land clearing",
            summary:
              "Brush, old fences, and overgrowth cleared on city lots and acreages before construction or a new lawn. Material is hauled, not pushed into the shelterbelt.",
          },
          {
            name: "Fire pits",
            summary:
              "In-ground and raised pits with a non-combustible surround and a seat wall if you want one. Placed for the prevailing wind and for a safe distance from the house.",
          },
          {
            name: "Artificial grass",
            summary:
              "Synthetic lawn over a drained base for dogs, shaded north sides, and small yards that will not grow turf. The edge is secured so it does not lift in a melt.",
          },
          {
            name: "Excavation",
            summary:
              "Digging for walls, patios, additions, and yard drainage. Utilities are located before the bucket goes in.",
          },
          {
            name: "Backfill",
            summary:
              "Structural and landscape backfill placed and compacted in lifts, not dumped against a new foundation in one heap.",
          },
          {
            name: "Grading",
            summary:
              "Positive grade away from the house, the garage, and the neighbour. The work that keeps a new basement suite and a new patio from sharing the same puddle.",
          },
          {
            name: "Loam",
            summary:
              "Screened loam placed at a depth that will actually grow grass, tapered into walks and beds. We quote the volume, not a vague “some topsoil.”",
          },
          {
            name: "Trucking & material delivery",
            summary:
              "Aggregate, loam, mulch, and waste hauled with trucks that fit the street. On tight Edmonton lots we stage material so it is not sitting on the curb for a week.",
          },
        ],
      },
      {
        id: "maintenance",
        title: "Seasonal lawn & yard maintenance",
        lede: "The growing season here is short and intense. Maintenance is timed to breakup, the dry weeks of summer, and the leaf drop, not to a generic national calendar.",
        offerings: [
          {
            name: "Fertilization",
            summary:
              "Seasonal fertilizer matched to a cool-season lawn, with spring and late-summer feeds that do not push soft growth into the first frost.",
          },
          {
            name: "Weed control",
            summary:
              "Selective treatment for dandelion, clover, and the usual invaders in an Edmonton lawn. Applied when the weed is growing, not when the lawn is dormant.",
          },
          {
            name: "Aeration",
            summary:
              "Core aeration for clay that has sealed over. Cores are left to break down unless you want them cleared. Best in the active growing weeks.",
          },
          {
            name: "Power raking",
            summary:
              "Thatch removal when the lawn is spongy underfoot. We do not power-rake a thin lawn into the dirt. Overseeding is offered in the same visit when the thatch was the problem.",
          },
          {
            name: "Lawn edging",
            summary:
              "Cut edges along walks, beds, and driveways so the lawn has a line. Steel or plastic edging is available where a cut edge will not hold.",
          },
          {
            name: "Tilling",
            summary:
              "Garden and renovation tilling to work amendments into a bed or to open a new planting area. Not a substitute for fixing grade against the house.",
          },
          {
            name: "Spring & fall cleanups",
            summary:
              "Spring beds opened after breakup, and fall leaves and annuals cleared before the snow fence goes up. Haul-away is included when the pile will not fit the cart.",
          },
          {
            name: "Yard cleanup",
            summary:
              "One-time cleanups after a renovation, a move, or a season that got away. Debris, old edging, and leftover material leave with us.",
          },
          {
            name: "Hedge shearing",
            summary:
              "Cedars, cotoneaster, and the usual hedges shaped so the bottom stays wider than the top and snow does not split them. Timing avoids the hard prune in deep cold.",
          },
          {
            name: "Tree pruning & removal",
            summary:
              "Pruning for structure and clearance, and removal on private property. Boulevard trees and some private trees need City or county permission. We confirm that before a saw starts.",
          },
          {
            name: "Stump removal",
            summary:
              "Stumps ground below grade so a mower, a fence post, or a new bed can use the spot. Chips are hauled or left, as you prefer.",
          },
          {
            name: "Overseeding",
            summary:
              "Seed and a light cover on thin lawns after aeration or a cleanup. Watering instructions are specific, because seed on dry clay is just bird food.",
          },
          {
            name: "Insect control",
            summary:
              "Targeted treatment for lawn and shrub insects. Where Alberta requires a certified applicator, the work is done under that certification.",
          },
        ],
      },
    ],
    localNotes: [
      {
        title: "Clay does not drain itself",
        body: "We do not promise that water will soak in. If the yard needs a swale or a pipe, the quote says so.",
      },
      {
        title: "Short season",
        body: "Sod, seed, and concrete bases are booked for the weeks they will establish. Fall installs are still good work when water and temperature allow.",
      },
      {
        title: "Tied to the other trades",
        body: "A new fence, deck stair, and downspout should be on one grade plan. Add landscaping to the same quote and we sequence it.",
      },
    ],
    prepare: {
      visit: [
        "Walk the low spots and show where water sits after rain or breakup.",
        "On acreages, flag irrigation, septic, and a dog fence you know about.",
        "Say whether you want grade and drainage, sod, a patio, or a wall.",
        "Note a fence, deck stair, or downspout that has to land on the same grade.",
        "Have someone who can walk the yard.",
      ],
      start: [
        "Move toys, bins, and vehicles off the work area and the truck path.",
        "Mark sprinkler heads and septic you know about before any dig.",
        "Confirm plant, sod, and patio decisions before the order.",
        "Keep pets inside or penned, and say if a gate has to stay usable.",
        "Sod and concrete wait on weather that will let them establish.",
      ],
    },
    faqs: [
      {
        question: "Why does my Edmonton yard hold water?",
        answer:
          "The soil is heavy clay and a lot of lots were graded flat, or graded back toward the house after a renovation. We read the grade, find the low spot, and either reshape it or pipe the water to daylight or a storm connection that is allowed.",
      },
      {
        question: "Can you maintain a yard you did not build?",
        answer:
          "Yes. Cleanups, aeration, hedging, and lawn programs stand on their own. If we see a grade or a dying tree that maintenance will not fix, we will tell you.",
      },
      {
        question: "Do you haul the soil and the old concrete?",
        answer:
          "Yes. Trucking and disposal are line items, not a surprise at the end. On tight streets we plan the truck so we are not blocking a school route longer than we have to.",
      },
    ],
  },
] as const satisfies readonly Service[]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
