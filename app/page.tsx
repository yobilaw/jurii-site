import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Blocks } from "@/components/blocks/render"
import { getPage } from "@/lib/cms/content"
import { pageMetadata } from "@/lib/cms/metadata"

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("home")
  const meta = pageMetadata(page, "/")
  // The home title stands alone, without the "· Jurii" suffix.
  return page ? { ...meta, title: { absolute: page.seo_title || page.title } } : meta
}

export default async function HomePage() {
  const page = await getPage("home")
  if (!page) notFound()
  return <Blocks blocks={page.content.blocks} />
}
