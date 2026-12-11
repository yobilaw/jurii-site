import type { MetadataRoute } from "next"
import { getPage, listPosts } from "@/lib/cms/content"
import { LEGAL_SLUGS, pagePath } from "@/lib/cms/paths"
import { siteUrl } from "@/lib/site-url"

const SLUGS = [
  "home",
  "solicitors",
  "barristers",
  "firms-and-chambers",
  "find-legal-help",
  "students",
  "about",
  "founding-members",
  "demo",
  "contact",
  "blog",
  "faq",
  "legal",
  ...LEGAL_SLUGS,
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, posts] = await Promise.all([
    Promise.all(SLUGS.map(async (slug) => ((await getPage(slug)) ? slug : null))),
    listPosts(),
  ])
  return [
    ...pages.flatMap((slug) => (slug ? [{ url: new URL(pagePath(slug), siteUrl).href }] : [])),
    ...posts.map((post) => ({ url: new URL(`/blog/${post.slug}`, siteUrl).href })),
  ]
}
