import { cookies, draftMode } from "next/headers"
import { redirect } from "next/navigation"
import { getPreview, PREVIEW_COOKIE } from "@/lib/cms/client"
import { pagePath } from "@/lib/cms/paths"

// The URL the CMS "Preview" button opens: /api/preview?token=…
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token")
  const preview = token ? await getPreview(token) : null
  if (!token || !preview) {
    return new Response("This preview link has expired. Click Preview again in the CMS.", {
      status: 401,
    })
  }
  ;(await draftMode()).enable()
  ;(await cookies()).set(PREVIEW_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 3600,
  })
  const { slug } = preview.item
  redirect(preview.content_type === "post" ? `/blog/${encodeURIComponent(slug)}` : pagePath(slug))
}
