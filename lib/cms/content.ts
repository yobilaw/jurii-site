import "server-only"
import { unstable_cache } from "next/cache"
import { cache } from "react"
import { cmsConfigured, cmsGet, previewItem, tags } from "./client"
import fallbackForms from "./fallback/forms.json"
import fallbackPages from "./fallback/pages.json"
import fallbackSite from "./fallback/site.json"
import type { CmsForm, FooterColumn, Menu, Page, Post, SiteSettings } from "./types"

/**
 * Built-in copy stands in for anything the CMS does not have yet, everywhere
 * except a production deployment that is connected to the CMS: there, an
 * unpublished page must be a 404.
 */
const useFallback = !cmsConfigured || process.env.VERCEL_ENV !== "production"

const pages = fallbackPages as unknown as Record<string, Page>
const forms = fallbackForms as unknown as Record<string, CmsForm>
const site = fallbackSite as unknown as {
  menu: Menu
  footer: FooterColumn[]
  settings: SiteSettings
}

/** Reads that must never take the whole page down (header, footer, settings). */
async function soft<T>(read: Promise<T | null>): Promise<T | null> {
  try {
    return await read
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    return null
  }
}

/**
 * Every published page, in one request. Asking page by page would spend the
 * CMS rate limit on unpublished slugs, because "not found" is never cached.
 */
const listPages = cache(async (): Promise<Page[]> => {
  const read = cmsGet<Page[]>("/pages", [tags.pages])
  // Where the built-in copy can stand in, a CMS error must not break the build.
  return (await (useFallback ? soft(read) : read)) ?? []
})

export const getPage = cache(async (slug: string): Promise<Page | null> => {
  const preview = await previewItem("page", slug)
  if (preview) return preview
  const live = (await listPages()).find((page) => page.slug === slug)
  if (live) return live
  return useFallback && Object.hasOwn(pages, slug) ? pages[slug] : null
})

/** The CMS sends nullable dates as `{ Time, Valid }`. */
function withDate(post: Post): Post {
  const date = post.published_at as unknown as string | { Time: string; Valid: boolean } | null
  if (!date || typeof date === "string") return post
  return { ...post, published_at: date.Valid ? date.Time : null }
}

export const getPost = cache(async (slug: string): Promise<Post | null> => {
  const preview = await previewItem("post", slug)
  if (preview) return withDate(preview as Post)
  const post = await cmsGet<Post>(`/posts/${encodeURIComponent(slug)}`, [tags.post(slug)])
  return post && withDate(post)
})

export const listPosts = cache(async (): Promise<Post[]> => {
  const res = await soft(cmsGet<{ data: Post[] }>("/posts?limit=100", [tags.posts]))
  return res?.data.map(withDate) ?? []
})

export const getMenu = cache(async (): Promise<Menu> => {
  return (await soft(cmsGet<Menu>("/menus/main", [tags.menu("main")]))) ?? site.menu
})

export const getFooter = cache(async (): Promise<FooterColumn[]> => {
  const live = await soft(cmsGet<FooterColumn[]>("/footer", [tags.footer]))
  return live?.length ? live : site.footer
})

export const getSettings = cache(async (): Promise<SiteSettings> => {
  return (await soft(cmsGet<SiteSettings>("/site-settings", [tags.settings]))) ?? site.settings
})

/** Caches the answer even when it is "not published", which `fetch` would not. */
function readForm(key: string) {
  return unstable_cache(
    () => cmsGet<CmsForm>(`/forms/${encodeURIComponent(key)}`, [tags.form(key)]),
    ["cms-form", key],
    { tags: [tags.form(key)], revalidate: 600 },
  )()
}

export const getForm = cache(async (key: string): Promise<CmsForm | null> => {
  const live = await soft(readForm(key))
  // Forms stay visible while unpublished; submitting reports that they are closed.
  return live ?? (Object.hasOwn(forms, key) ? forms[key] : null)
})
