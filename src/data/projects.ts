import type { ServiceSlug } from "@/data/catalog"

export type Project = {
  id: string
  title: string
  location: string
  service: ServiceSlug
  /** Other trades this photo can illustrate in the gallery and on a service page. */
  alsoServices?: readonly ServiceSlug[]
  summary: string
  /** File in /public, for example "/projects/cedar-arch-gate.jpg". */
  image: string
  imageAlt: string
  /** Included in the small gallery on the matching service page. */
  onServicePage?: boolean
}

const area = "Edmonton area"

export const projects: readonly Project[] = [
  {
    id: "cedar-arch-gate",
    title: "Stained arched wood gate",
    location: area,
    service: "fencing",
    summary: "A stained wood gate with an arched top and a trellis overhead, set between two houses.",
    image: "/projects/cedar-arch-gate.jpg",
    imageAlt: "Stained arched wood gate with a trellis top between two houses",
    onServicePage: true,
  },
  {
    id: "vertical-board-privacy-fence",
    title: "Stained vertical-board privacy fence",
    location: area,
    service: "fencing",
    summary: "A tall stained privacy fence of vertical boards, with a mid rail and capped posts.",
    image: "/projects/vertical-board-privacy-fence.jpg",
    imageAlt: "Tall stained vertical-board privacy fence beside a lawn",
    onServicePage: true,
  },
  {
    id: "stained-deck-wood-rail",
    title: "Stained wood deck with a wood rail",
    location: area,
    service: "decks",
    summary: "A long stained deck with a wood rail running beside the house.",
    image: "/projects/stained-deck-wood-rail.jpg",
    imageAlt: "Long stained wood deck with a wood rail beside a house",
    onServicePage: true,
  },
  {
    id: "deck-with-stairs-and-beam",
    title: "Stained deck with stairs and an overhead beam",
    location: area,
    service: "decks",
    summary: "A stained deck with wood stairs, a wood rail, and an overhead beam.",
    image: "/projects/deck-with-stairs-and-beam.jpg",
    imageAlt: "Stained wood deck with stairs, a wood rail, and an overhead beam",
    onServicePage: true,
  },
  {
    id: "deck-black-metal-rail",
    title: "Deck with a black metal rail",
    location: area,
    service: "decks",
    summary: "A wood deck with a black metal rail, built along a brick wall.",
    image: "/projects/deck-black-metal-rail.jpg",
    imageAlt: "Wood deck with a black metal rail against a brick wall",
    onServicePage: true,
  },
  {
    id: "low-deck-privacy-screen",
    title: "Low deck with a privacy screen",
    location: area,
    service: "decks",
    summary: "A low stained deck with a tall vertical-board privacy screen at one end.",
    image: "/projects/low-deck-privacy-screen.jpg",
    imageAlt: "Low stained wood deck with a tall privacy screen",
    onServicePage: true,
  },
  {
    id: "deck-wood-rail-black-spindles",
    title: "Deck with a wood rail and black spindles",
    location: area,
    service: "decks",
    summary: "A deck rail with a wood top and bottom rail and black metal spindles.",
    image: "/projects/deck-wood-rail-black-spindles.jpg",
    imageAlt: "Deck with a wood top rail and black metal spindles",
  },
  {
    id: "deck-rail-and-gate",
    title: "Stained deck with a wood rail and side gate",
    location: area,
    service: "decks",
    summary: "A stained deck with a wood rail and a side gate, on a yard that is still bare soil.",
    image: "/projects/deck-rail-and-gate.jpg",
    imageAlt: "Stained wood deck with a wood rail and a side gate",
  },
  {
    id: "ground-level-stained-deck",
    title: "Ground-level stained deck",
    location: area,
    service: "decks",
    summary: "A large ground-level stained deck with no rail, set on the lawn.",
    image: "/projects/ground-level-stained-deck.jpg",
    imageAlt: "Large ground-level stained wood deck with no rail",
  },
  {
    id: "deck-with-wide-steps",
    title: "Stained deck with wide front steps",
    location: area,
    service: "decks",
    summary: "A stained deck with wide front steps and no guard rail.",
    image: "/projects/deck-with-wide-steps.jpg",
    imageAlt: "Stained wood deck with wide front steps and no guard rail",
  },
  {
    id: "new-deck-platform",
    title: "New deck platform",
    location: area,
    service: "decks",
    summary: "A new deck platform on posts, decked and waiting for a rail, over bare soil.",
    image: "/projects/new-deck-platform.jpg",
    imageAlt: "New wood deck platform on posts over bare soil, with no rail yet",
  },
  {
    id: "basement-stair-with-storage",
    title: "Basement stair with open storage",
    location: area,
    service: "stairs",
    alsoServices: ["basements"],
    summary: "A finished basement stair with open shelves under the run and a wood handrail.",
    image: "/projects/basement-stair-with-storage.jpg",
    imageAlt: "Finished basement stair with open storage shelves and a wood handrail",
    onServicePage: true,
  },
  {
    id: "basement-stair-framing",
    title: "Unfinished basement stair and guard",
    location: area,
    service: "stairs",
    summary: "An interior wood stair and guard framed in a basement that still has bare drywall.",
    image: "/projects/basement-stair-framing.jpg",
    imageAlt: "Unfinished interior wood stair and guard in a basement with bare drywall",
    onServicePage: true,
  },
  {
    id: "river-rock-flowering-shrubs",
    title: "River-rock bed with flowering shrubs",
    location: area,
    service: "landscaping",
    summary: "A river-rock bed planted with white flowering shrubs along a walk.",
    image: "/projects/river-rock-flowering-shrubs.jpg",
    imageAlt: "River-rock bed with white flowering shrubs beside a sidewalk",
    onServicePage: true,
  },
  {
    id: "curved-rock-garden",
    title: "Curved river-rock garden",
    location: area,
    service: "landscaping",
    summary: "A curved river-rock bed with shrubs at a brick entrance.",
    image: "/projects/curved-rock-garden.jpg",
    imageAlt: "Curved river-rock bed with shrubs at a brick entrance",
    onServicePage: true,
  },
  {
    id: "hydrangea-flower-bed",
    title: "Mulched flower bed with hydrangeas",
    location: area,
    service: "landscaping",
    summary: "A mulched bed with hydrangeas, mixed perennials, and a flowering trellis.",
    image: "/projects/hydrangea-flower-bed.jpg",
    imageAlt: "Mulched flower bed with pink hydrangeas and a white flowering trellis",
    onServicePage: true,
  },
]

const featuredProjectIds = [
  "cedar-arch-gate",
  "stained-deck-wood-rail",
  "basement-stair-with-storage",
] as const

export function featuredProjects(): readonly Project[] {
  return featuredProjectIds.flatMap((id) => {
    const project = projects.find((item) => item.id === id)
    return project ? [project] : []
  })
}

export function projectsForService(slug: ServiceSlug): readonly Project[] {
  return projects
    .filter(
      (project) =>
        project.onServicePage === true &&
        (project.service === slug || project.alsoServices?.includes(slug)),
    )
    .slice(0, 4)
}
