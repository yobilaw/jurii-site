import type { Metadata } from "next"
import type { Page } from "./types"

export function pageMetadata(page: Page | null, path: string): Metadata {
  if (!page) return {}
  const description = page.seo_description || page.excerpt || undefined
  return {
    title: page.seo_title || page.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: page.seo_title || page.title,
      description,
      url: path,
      images: page.og_image ? [page.og_image.url] : undefined,
    },
  }
}
