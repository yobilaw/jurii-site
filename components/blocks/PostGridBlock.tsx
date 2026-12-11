import { Heading, SmartLink } from "@/components/site/ui"
import type { CustomPostGridBlock } from "@/lib/cms/blocks"
import { listPosts } from "@/lib/cms/content"
import { PostList } from "./post-list"
import { Section } from "./section"

export async function PostGridBlock({ block }: { block: CustomPostGridBlock }) {
  const all = await listPosts()
  const posts = all
    .filter(
      (post) =>
        !block.category ||
        post.categories?.some((c) => c.slug === block.category || c.name === block.category),
    )
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt ?? "",
      categories: post.categories?.map((c) => c.name) ?? [],
    }))

  // With nothing published, a teaser section is hidden and the blog page says so.
  if (posts.length === 0 && block.heading) return null

  return (
    <Section>
      {block.heading && (
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <Heading>{block.heading}</Heading>
          <SmartLink href="/blog" className="font-semibold text-violet">
            All articles →
          </SmartLink>
        </div>
      )}
      {posts.length === 0 ? (
        <p className="rounded-3xl bg-muted p-10 text-center text-lg text-muted-foreground">
          Our first articles are on the way.
        </p>
      ) : (
        <PostList
          posts={posts}
          count={block.count}
          featured={block.show_featured}
          filters={block.show_filters}
          titleTag={block.heading ? "h3" : "h2"}
        />
      )}
    </Section>
  )
}
