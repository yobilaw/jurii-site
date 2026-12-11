import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { headingId, Prose } from "@/components/blocks/basic"
import { PrintButton } from "@/components/site/print-button"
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
  // A first paragraph starting "Last updated" is the version line, shown under the title.
  const [first, ...rest] = page.content.blocks
  const versionLine =
    first?.type === "paragraph" && first.text.startsWith("Last updated") ? first.text : null
  const blocks = versionLine ? rest : page.content.blocks
  const headings = blocks.filter((block): block is HeadingBlock => block.type === "heading")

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
        {versionLine && (
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
            {versionLine.split("·").map((part) => (
              <li key={part} className="break-all">
                {part.trim()}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
        <div data-print-hide className="shrink-0 self-start lg:sticky lg:top-6 lg:w-56">
          {headings.length > 1 && (
            <nav aria-label="Contents">
              <Eyebrow className="mb-3">Contents</Eyebrow>
              <ol className="flex flex-col gap-2 text-[15px]">
                {headings.map((heading, i) => (
                  <li key={heading.id}>
                    <a href={`#${headingId(heading)}`} className="flex gap-2.5 hover:text-violet">
                      <span className="font-mono text-[13px] leading-6 text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <PrintButton />
        </div>
        <Prose blocks={blocks} />
      </div>
    </Container>
  )
}
