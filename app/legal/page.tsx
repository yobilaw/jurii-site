import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Blocks } from "@/components/blocks/render"
import { getPage } from "@/lib/cms/content"
import { pageMetadata } from "@/lib/cms/metadata"

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await getPage("legal"), "/legal")
}

export default async function LegalCentrePage() {
  const page = await getPage("legal")
  if (!page) notFound()
  return <Blocks blocks={page.content.blocks} />
}
