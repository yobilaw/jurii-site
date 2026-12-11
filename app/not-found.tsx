import { Blocks } from "@/components/blocks/render"
import { getPage } from "@/lib/cms/content"

export default async function NotFound() {
  const page = await getPage("not-found")
  if (page) return <Blocks blocks={page.content.blocks} />
  return <h1 className="px-5 py-24 text-center text-4xl font-bold">Page not found</h1>
}
