import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"
import { headingId, PROSE_TYPES, Prose } from "@/components/blocks/basic"
import { FoundersBandBlock } from "@/components/blocks/FoundersBandBlock"
import { PostList } from "@/components/blocks/post-list"
import { Blocks } from "@/components/blocks/render"
import { ShareLinks } from "@/components/blog/share-links"
import { Hub } from "@/components/site/hub"
import { JsonLd } from "@/components/site/json-ld"
import { NetworkArt, seedFor } from "@/components/site/network-art"
import { Container, Eyebrow, Heading, SmartLink } from "@/components/site/ui"
import type { Block, CustomFoundersBandBlock, HeadingBlock } from "@/lib/cms/blocks"
import { getPage, getPost, listPosts } from "@/lib/cms/content"
import { pageMetadata } from "@/lib/cms/metadata"
import type { Post } from "@/lib/cms/types"
import { siteUrl } from "@/lib/site-url"
import { article } from "@/lib/structured-data"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return pageMetadata(await getPost(slug), `/blog/${slug}`)
}

/** About 220 words a minute, counting every piece of text in the blocks. */
function readingMinutes(blocks: Block[]) {
  const text = blocks
    .map((block) => ("text" in block ? block.text : "items" in block ? String(block.items) : ""))
    .join(" ")
  return Math.max(1, Math.round(text.split(/\s+/).length / 220))
}

/** Running text shares a column; anything else renders as it would on a page. */
function Body({ blocks }: { blocks: Block[] }) {
  const out: ReactNode[] = []
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i]
    if (!PROSE_TYPES.includes(block.type)) {
      out.push(<Blocks key={block.id} blocks={[block]} />)
      continue
    }
    const run = [block]
    while (blocks[i + 1] && PROSE_TYPES.includes(blocks[i + 1].type)) run.push(blocks[++i])
    out.push(<Prose key={block.id} blocks={run} />)
  }
  return <div className="flex flex-col gap-8">{out}</div>
}

/** Up to three other articles, those in the same category first. */
function related(posts: Post[], current: Post) {
  const mine = new Set(current.categories?.map((c) => c.name))
  const shares = (post: Post) => Number(post.categories?.some((c) => mine.has(c.name)) ?? false)
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => shares(b) - shares(a))
    .slice(0, 3)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt ?? "",
      categories: post.categories?.map((c) => c.name) ?? [],
    }))
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const [posts, home] = await Promise.all([listPosts(), getPage("home")])
  const more = related(posts, post)
  const band = home?.content.blocks.find(
    (block): block is CustomFoundersBandBlock => block.type === "custom:founders_band",
  )
  const blocks = post.content.blocks
  const headings = blocks.filter(
    (block): block is HeadingBlock => block.type === "heading" && block.level === 2,
  )
  const date = post.published_at ? new Date(post.published_at) : null
  const published = date && !Number.isNaN(date.getTime()) ? date : null

  return (
    <>
      <JsonLd data={article(post)} />
      <article>
        <Container className="flex max-w-4xl flex-col gap-6 pt-16 pb-10">
          <Eyebrow>
            <Link href="/blog" className="text-violet underline">
              Blog
            </Link>
            {post.categories?.[0] && ` / ${post.categories[0].name}`}
          </Eyebrow>
          <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-6xl">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>
          )}
          {/* The CMS does not send an author, so articles are signed by the team. */}
          <div className="flex items-center gap-3">
            <Hub size={44} />
            <div className="text-sm">
              <p className="font-semibold">The Jurii team</p>
              <p className="text-muted-foreground">
                {published && (
                  <>
                    <time dateTime={published.toISOString()}>
                      {published.toLocaleDateString("en-GB", { dateStyle: "long" })}
                    </time>
                    {" · "}
                  </>
                )}
                {readingMinutes(blocks)} min read
              </p>
            </div>
          </div>
        </Container>

        <Container>
          <div className="h-60 overflow-hidden rounded-[28px] bg-ink md:h-[420px]">
            {post.featured_image?.url ? (
              // biome-ignore lint/performance/noImgElement: the CMS image host is not known at build time
              <img src={post.featured_image.url} alt="" className="size-full object-cover" />
            ) : (
              <NetworkArt seed={seedFor(post.slug)} />
            )}
          </div>
        </Container>

        <Container className="flex flex-col gap-10 py-14 lg:flex-row lg:gap-20">
          <aside className="flex shrink-0 flex-col gap-6 self-start lg:sticky lg:top-6 lg:w-56">
            {headings.length > 1 && (
              <nav aria-label="On this page">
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
            <div>
              <Eyebrow className="mb-3">Share</Eyebrow>
              <ShareLinks url={new URL(`/blog/${post.slug}`, siteUrl).href} title={post.title} />
            </div>
          </aside>
          <div className="min-w-0 max-w-3xl flex-1">
            <Body blocks={blocks} />
          </div>
        </Container>
      </article>

      {more.length > 0 && (
        <Container className="flex flex-col gap-10 py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading>Keep reading</Heading>
            <SmartLink href="/blog" className="font-semibold text-violet">
              All articles →
            </SmartLink>
          </div>
          <PostList posts={more} count={3} />
        </Container>
      )}
      {band && <FoundersBandBlock block={band} />}
    </>
  )
}
