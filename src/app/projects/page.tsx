import { JsonLd } from "@/components/json-ld"
import { ProjectGallery } from "@/components/project-gallery"
import { PageHero } from "@/components/page-hero"
import { projects } from "@/data/projects"
import { services } from "@/data/services"
import { breadcrumbSchema, projectListSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Edmonton Fence, Deck & Yard Projects",
  description:
    "Fence, deck, basement, stair, and landscaping projects in Edmonton, St. Albert, Sherwood Park, Spruce Grove, Leduc, and Beaumont.",
  path: "/projects",
  keywords: ["Edmonton fence projects", "deck photos Edmonton", "landscaping portfolio Edmonton"],
})

export default function ProjectsPage() {
  return (
    <main id="main">
      <JsonLd data={projectListSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <PageHero
        eyebrow="Projects"
        title="Fences, decks, stairs, and yards."
        text="Job photos from the Edmonton area. Filter by trade to see fences, decks, basement stairs, and landscaping."
        visual="yard"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Projects" },
        ]}
      />
      <section className="reveal mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12">
        <ProjectGallery
          projects={projects}
          filters={[
            { id: "all", label: "All work" },
            ...services.map((service) => ({ id: service.slug, label: service.name })),
          ]}
        />
      </section>
    </main>
  )
}
