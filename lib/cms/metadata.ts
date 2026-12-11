import type { Metadata } from "next"
import type { Page } from "./types"

export function pageMetadata(page: Page | null, path: string): Metadata {
  if (!page) return {}
  const title = page.seo_title || page.title
  const description = page.seo_description || page.excerpt || undefined
  // An image chosen in the CMS wins; otherwise one is drawn from the title.
  const generated = path.startsWith("/blog/") ? `/og${path}` : `/og/${page.slug}`
  const image = page.og_image?.url ?? generated
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Jurii",
      locale: "en_GB",
      type: path.startsWith("/blog/") ? "article" : "website",
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
