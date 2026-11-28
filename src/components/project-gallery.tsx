"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

import type { ServiceSlug } from "@/data/catalog"
import type { Project } from "@/data/projects"

export type GalleryFilter = {
  id: ServiceSlug | "all"
  label: string
}

export function ProjectGallery({
  projects,
  filters,
}: {
  projects: readonly Project[]
  filters: readonly GalleryFilter[]
}) {
  const [filter, setFilter] = useState<GalleryFilter["id"]>("all")
  const visible =
    filter === "all"
      ? projects
      : projects.filter(
          (project) => project.service === filter || project.alsoServices?.includes(filter),
        )

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-3" role="toolbar" aria-label="Filter projects">
        {filters.map((item) => {
          const active = filter === item.id
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.id)}
              className={`min-h-11 shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition duration-200 ${active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-300 hover:-translate-y-0.5 hover:bg-slate-100"}`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <ul key={filter} className="rise mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => {
          const serviceSlug =
            filter !== "all" &&
            (project.service === filter || project.alsoServices?.includes(filter))
              ? filter
              : project.service
          return (
            <li key={project.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="relative aspect-[4/3]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase">
                  {project.location}
                </p>
                <h3 className="font-display mt-2 text-xl text-slate-900">
                  <Link href={`/services/${serviceSlug}`} className="hover:text-amber-800">
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{project.summary}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
