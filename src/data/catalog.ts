export const serviceSlugList = [
  "fencing",
  "decks",
  "basements",
  "stairs",
  "landscaping",
] as const

export type ServiceSlug = (typeof serviceSlugList)[number]

export const communities = [
  "Edmonton",
  "St. Albert",
  "Sherwood Park",
  "Spruce Grove",
  "Leduc",
  "Beaumont",
  "Red Deer",
  "Other Capital Region",
] as const

export type Community = (typeof communities)[number]
