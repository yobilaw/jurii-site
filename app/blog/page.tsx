import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Blocks } from "@/components/blocks/render"
import { getPage } from "@/lib/cms/content"
import { pageMetadata } from "@/lib/cms/metadata"

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await getPage("blog"), "/blog")
}

export default async function BlogPage() {
  const page = await getPage("blog")
  if (!page) notFound()
  return <Blocks blocks={page.content.blocks} />
}
