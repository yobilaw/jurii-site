import type { CustomFaqBlock } from "@/lib/cms/blocks"
import { getPage } from "@/lib/cms/content"
import { FaqBlock } from "./FaqBlock"

/**
 * Every shared question is written once, on the FAQ page. A block elsewhere
 * names a list, and shows the questions ticked for it.
 */
export async function SharedFaqBlock({ block }: { block: CustomFaqBlock }) {
  const list = block.shared_list
  if (!list) return <FaqBlock block={block} />
  const faq = await getPage("faq")
  const items = (faq?.content.blocks ?? [])
    .flatMap((b) => (b.type === "custom:faq" ? (b.items ?? []) : []))
    .filter((item) => item.show_on?.includes(list))
    // Without a section they show as one plain list, with no search or headings.
    .map(({ question, answer }) => ({ question, answer }))
  if (items.length === 0) return null
  return <FaqBlock block={{ ...block, items }} />
}
