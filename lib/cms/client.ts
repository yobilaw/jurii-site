import "server-only"
import { cookies, draftMode } from "next/headers"
import { tags } from "./tags"
import type { Page, Post } from "./types"

export const PREVIEW_COOKIE = "alinspired_preview"

const baseUrl = process.env.CMS_API_URL?.replace(/\/+$/, "")
const apiKey = process.env.CMS_API_KEY

/** Without a URL and key the site renders the copy in `./fallback`. */
export const cmsConfigured = Boolean(baseUrl && apiKey)

export class CmsError extends Error {
  constructor(
    public status: number,
    path: string,
  ) {
    super(`CMS request to ${path} failed with status ${status}`)
    this.name = "CmsError"
  }
}

export function cmsFetch(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers)
  headers.set("X-API-Key", apiKey ?? "")
  headers.set("Accept", "application/json")
  return fetch(`${baseUrl}${path}`, { ...init, headers, signal: AbortSignal.timeout(10_000) })
}

const RETRY_SECONDS = [1, 2, 4]

/** A read that waits and tries again when the CMS rate limit (429) is hit. */
export async function cmsRead(path: string, init: RequestInit = {}) {
  for (let attempt = 0; ; attempt++) {
    const res = await cmsFetch(path, init)
    if (res.status !== 429 || attempt === RETRY_SECONDS.length) return res
    const asked = Number(res.headers.get("Retry-After")) || 0
    const seconds = Math.min(Math.max(asked, RETRY_SECONDS[attempt]), 10)
    await new Promise((resolve) => setTimeout(resolve, seconds * 1000))
  }
}

/** A cached read. Returns null for 404 or when the CMS is not configured. */
export async function cmsGet<T>(path: string, cacheTags: string[]): Promise<T | null> {
  if (!cmsConfigured) return null
  const res = await cmsRead(path, { next: { tags: cacheTags, revalidate: 600 } })
  if (res.status === 404) return null
  if (!res.ok) throw new CmsError(res.status, path)
  return (await res.json()) as T
}

export async function getPreview(
  token: string,
): Promise<{ content_type: "page" | "post"; item: Page | Post } | null> {
  if (!cmsConfigured) return null
  const res = await cmsFetch(`/preview?token=${encodeURIComponent(token)}`, { cache: "no-store" })
  if (res.status === 401 || res.status === 404) return null
  // The token is a credential, so the error names the path without it.
  if (!res.ok) throw new CmsError(res.status, "/preview")
  return res.json()
}

/** The draft being previewed, if it is this item. */
export async function previewItem(type: "page" | "post", slug: string) {
  if (!(await draftMode()).isEnabled) return null
  const token = (await cookies()).get(PREVIEW_COOKIE)?.value
  if (!token) return null
  const preview = await getPreview(token)
  if (preview?.content_type !== type || preview.item.slug !== slug) return null
  return preview.item
}

export { tags }
