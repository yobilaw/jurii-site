import type { Block, Post } from "./cms/types"
import { siteUrl } from "./site-url"

const context = "https://schema.org"

export function organization(name: string) {
  return { "@context": context, "@type": "Organization", name, url: siteUrl }
}

export function article(post: Post) {
  return {
    "@context": context,
    "@type": "Article",
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.published_at || undefined,
    image: new URL(`/og/blog/${post.slug}`, siteUrl).href,
    mainEntityOfPage: new URL(`/blog/${post.slug}`, siteUrl).href,
    publisher: organization("Jurii"),
  }
}

export function faqPage(blocks: Block[]) {
  const questions = blocks.flatMap((block) =>
    block.type === "custom:faq" ? (block.items ?? []) : [],
  )
  if (!questions.length) return null
  return {
    "@context": context,
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        // Plain text: markdown links keep their words only.
        text: item.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, ""),
      },
    })),
  }
}
