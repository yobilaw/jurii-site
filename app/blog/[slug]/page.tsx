import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Blocks } from "@/components/blocks/render"
import { JsonLd } from "@/components/site/json-ld"
import { Container, Eyebrow } from "@/components/site/ui"
import { getPost } from "@/lib/cms/content"
import { pageMetadata } from "@/lib/cms/metadata"
import { article } from "@/lib/structured-data"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return pageMetadata(await getPost(slug), `/blog/${slug}`)
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const published = post.published_at ? new Date(post.published_at) : null

  return (
    <article>
      <JsonLd data={article(post)} />
      <Container className="flex max-w-3xl flex-col gap-6 pt-16 pb-4">
        <Eyebrow>
          <Link href="/blog" className="text-violet">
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
        {published && !Number.isNaN(published.getTime()) && (
          <time dateTime={published.toISOString()} className="text-sm text-muted-foreground">
            {published.toLocaleDateString("en-GB", { dateStyle: "long" })}
          </time>
        )}
      </Container>
      <div className="mx-auto max-w-3xl pb-16">
        <Blocks blocks={post.content.blocks} />
      </div>
    </article>
  )
}
