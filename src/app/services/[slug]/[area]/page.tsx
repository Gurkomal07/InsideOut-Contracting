import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { LocalService } from "@/components/local-service"
import { getLocalServicePage, localServiceParams } from "@/data/local-pages"
import { pageMetadata } from "@/lib/seo"

export function generateStaticParams() {
  return localServiceParams()
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; area: string }>
}): Promise<Metadata> {
  const { slug, area } = await params
  const page = getLocalServicePage(slug, area)
  if (!page) return {}

  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.path,
    keywords: page.keywords,
  })
}

export default async function LocalServicePage({
  params,
}: {
  params: Promise<{ slug: string; area: string }>
}) {
  const { slug, area } = await params
  const page = getLocalServicePage(slug, area)
  if (!page) notFound()

  return (
    <main id="main">
      <LocalService page={page} />
    </main>
  )
}
