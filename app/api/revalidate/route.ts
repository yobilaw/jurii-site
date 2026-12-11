import { revalidateTag } from "next/cache"
import { verifySignature } from "@/lib/cms/webhook"

export async function POST(request: Request) {
  const secret = process.env.CMS_WEBHOOK_SECRET
  if (!secret) return Response.json({ error: "webhook secret not configured" }, { status: 503 })
  const body = await request.text()
  if (!verifySignature(secret, request.headers.get("X-Alinspired-Signature"), body)) {
    return Response.json({ error: "bad signature" }, { status: 401 })
  }
  let payload: { tags?: unknown }
  try {
    payload = JSON.parse(body)
  } catch {
    return Response.json({ error: "bad body" }, { status: 400 })
  }
  const list = Array.isArray(payload.tags)
    ? payload.tags.filter((tag): tag is string => typeof tag === "string" && tag !== "")
    : []
  for (const tag of list) revalidateTag(tag, { expire: 0 })
  return Response.json({ revalidated: list })
}
