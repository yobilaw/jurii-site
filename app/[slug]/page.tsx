import type { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"
import { Blocks } from "@/components/blocks/render"
import { JsonLd } from "@/components/site/json-ld"
import { getPage } from "@/lib/cms/content"
import { pageMetadata } from "@/lib/cms/metadata"
import { LEGAL_SLUGS, pagePath } from "@/lib/cms/paths"
import { faqPage } from "@/lib/structured-data"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return pageMetadata(await getPage(slug), pagePath(slug))
}

export default async function CmsPage({ params }: Props) {
  const { slug } = await params
  if (slug === "home" || LEGAL_SLUGS.includes(slug)) permanentRedirect(pagePath(slug))
  if (slug === "not-found") notFound()
  const page = await getPage(slug)
  if (!page) notFound()
  // Only the FAQ page claims to be one; other pages repeat a few questions.
  const faq = slug === "faq" ? faqPage(page.content.blocks) : null
  return (
    <>
      {faq && <JsonLd data={faq} />}
      <Blocks blocks={page.content.blocks} />
    </>
  )
}
