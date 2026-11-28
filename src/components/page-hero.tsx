import Link from "next/link"

import { PhotoBanner } from "@/components/photo-banner"
import type { ServiceIcon } from "@/data/services"

const crewPhotos: Record<ServiceIcon, { src: string; alt: string }> = {
  fence: { src: "/services/fencing-crew.jpg", alt: "Crew installing a wood privacy fence" },
  deck: { src: "/services/decks-crew.jpg", alt: "Crew building a wood deck" },
  basement: { src: "/services/basements-crew.jpg", alt: "Crew finishing a basement" },
  stairs: { src: "/services/stairs-crew.jpg", alt: "Crew building an interior stair" },
  landscape: { src: "/services/landscaping-crew.jpg", alt: "Crew planting a yard" },
}

const pagePhotos = [
  { src: "/services/decks-crew.jpg", alt: "Crew building a wood deck" },
  { src: "/services/landscaping-crew.jpg", alt: "Crew planting a yard" },
  { src: "/services/basements-crew.jpg", alt: "Crew finishing a basement" },
  { src: "/services/fencing-crew.jpg", alt: "Crew installing a wood privacy fence" },
  { src: "/projects/vertical-board-privacy-fence.jpg", alt: "A finished wood privacy fence" },
  { src: "/projects/deck-with-wide-steps.jpg", alt: "A wood deck with wide steps" },
  { src: "/projects/hydrangea-flower-bed.jpg", alt: "A planted flower bed along a lawn" },
  { src: "/projects/cedar-arch-gate.jpg", alt: "A wood fence with an arched gate" },
] as const

function heroPhoto(visual: ServiceIcon | "yard" | undefined, title: string) {
  if (visual && visual !== "yard") return crewPhotos[visual]
  const index = [...title].reduce((sum, char) => sum + char.charCodeAt(0), 0) % pagePhotos.length
  return pagePhotos[index]
}

export function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
  visual,
}: {
  eyebrow: string
  title: string
  text: string
  crumbs: { name: string; href?: string }[]
  visual?: ServiceIcon | "yard"
}) {
  const photo = heroPhoto(visual, title)

  return (
    <div className="px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12 lg:pt-10">
      <PhotoBanner
        src={photo.src}
        alt={photo.alt}
        priority
        className="rise mx-auto min-h-[22rem] max-w-[100rem] rounded-[1.75rem] sm:min-h-[26rem]"
      >
        <div className="flex min-h-[22rem] max-w-3xl flex-col justify-center px-5 py-10 sm:min-h-[26rem] sm:px-10 lg:px-14 lg:py-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-300">
              {crumbs.map((crumb, index) => (
                <li key={crumb.name} className="flex min-w-0 items-center gap-2">
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-white">
                      {crumb.name}
                    </Link>
                  ) : (
                    <span className="text-white">{crumb.name}</span>
                  )}
                  {index < crumbs.length - 1 ? <span aria-hidden="true">/</span> : null}
                </li>
              ))}
            </ol>
          </nav>
          <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">{eyebrow}</p>
          <h1 className="font-display mt-3 max-w-3xl text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">{text}</p>
        </div>
      </PhotoBanner>
    </div>
  )
}
