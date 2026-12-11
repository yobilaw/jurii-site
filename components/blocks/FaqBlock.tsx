import { ChevronDown } from "lucide-react"
import { Eyebrow, Heading, Inline, SmartLink } from "@/components/site/ui"
import type { CustomFaqBlock } from "@/lib/cms/blocks"
import { Section } from "./section"

type Item = NonNullable<CustomFaqBlock["items"]>[number]

const anchor = (section: string) => `faq-${section.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`

function Questions({ items }: { items: Item[] }) {
  return (
    <div className="border-t border-t-ink">
      {items.map((item) => (
        <details key={item.question} className="group border-b">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="pr-8 pb-5 leading-relaxed text-muted-foreground">
            <Inline text={item.answer} />
          </p>
        </details>
      ))}
    </div>
  )
}

export function FaqBlock({ block }: { block: CustomFaqBlock }) {
  const items = block.items ?? []
  const sections = [...new Set(items.flatMap((item) => (item.section ? [item.section] : [])))]
  return (
    <Section>
      <div className="flex flex-wrap gap-x-20 gap-y-12">
        <div className="flex flex-[1_1_260px] flex-col gap-4 self-start">
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading className={sections.length ? "md:text-3xl" : undefined}>{block.heading}</Heading>
          {block.show_all_link && (
            <SmartLink href="/faq" className="font-semibold text-violet">
              All questions →
            </SmartLink>
          )}
          {sections.length > 0 && (
            <nav aria-label="FAQ sections" className="flex flex-col gap-1">
              {sections.map((section) => (
                <a key={section} href={`#${anchor(section)}`} className="py-2 hover:text-violet">
                  {section}
                </a>
              ))}
            </nav>
          )}
        </div>
        <div className="flex min-w-0 flex-[2_1_320px] flex-col gap-14">
          {sections.length === 0 ? (
            <Questions items={items} />
          ) : (
            sections.map((section) => (
              <div key={section} id={anchor(section)} className="flex flex-col gap-4">
                <h3 className="text-2xl font-bold tracking-tight">{section}</h3>
                <Questions items={items.filter((item) => item.section === section)} />
              </div>
            ))
          )}
        </div>
      </div>
    </Section>
  )
}
