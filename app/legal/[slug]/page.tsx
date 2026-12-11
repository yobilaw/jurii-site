import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { headingId, Prose } from "@/components/blocks/basic"
import { Container, Eyebrow } from "@/components/site/ui"
import type { HeadingBlock } from "@/lib/cms/blocks"
import { getPage } from "@/lib/cms/content"
import { pageMetadata } from "@/lib/cms/metadata"
import { LEGAL_SLUGS, pagePath } from "@/lib/cms/paths"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (!LEGAL_SLUGS.includes(slug)) return {}
  return pageMetadata(await getPage(slug), pagePath(slug))
}

export default async function LegalDocumentPage({ params }: Props) {
  const { slug } = await params
  const page = LEGAL_SLUGS.includes(slug) ? await getPage(slug) : null
  if (!page) notFound()
  const headings = page.content.blocks.filter(
    (block): block is HeadingBlock => block.type === "heading",
  )

  return (
    <Container className="py-16 md:py-20">
      <div className="mb-10 flex flex-col gap-4">
        <Eyebrow>
          <Link href="/legal" className="text-violet">
            Legal centre
          </Link>
        </Eyebrow>
        <h1 className="text-balance text-4xl font-bold tracking-[-0.03em] md:text-6xl">
          {page.title}
        </h1>
      </div>
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
        {headings.length > 1 && (
          <nav aria-label="On this page" className="shrink-0 self-start lg:sticky lg:top-6 lg:w-56">
            <Eyebrow className="mb-3">On this page</Eyebrow>
            <ul className="flex flex-col gap-2 text-[15px]">
              {headings.map((heading) => (
                <li key={heading.id}>
                  <a href={`#${headingId(heading)}`} className="hover:text-violet">
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <Prose blocks={page.content.blocks} />
      </div>
    </Container>
  )
}
