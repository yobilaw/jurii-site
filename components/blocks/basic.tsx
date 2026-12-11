import { ButtonLink, Inline } from "@/components/site/ui"
import type { Block, HeroBlock, StatsBlock, TeamProfileRowBlock } from "@/lib/cms/blocks"
import { Section, SectionHead } from "./section"

export function StatsRow({ block }: { block: StatsBlock }) {
  return (
    <Section className="py-8 md:py-10">
      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {block.rows.map((row) => (
          <div key={row.label} className="flex flex-col gap-1 border-t pt-4">
            <dt className="text-sm text-muted-foreground">{row.label}</dt>
            <dd className="break-words text-lg font-semibold">{row.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function TeamRow({ block }: { block: TeamProfileRowBlock }) {
  return (
    <Section>
      <SectionHead heading={block.heading} />
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {block.profiles.map((person) => (
          <li key={person.id} className="flex flex-col gap-3 rounded-2xl border bg-white p-6">
            <span
              aria-hidden="true"
              className="grid size-14 place-items-center rounded-full bg-muted text-xl font-bold text-violet"
            >
              {person.name.charAt(0)}
            </span>
            <h3 className="break-words text-lg font-semibold">{person.name}</h3>
            <p className="break-words text-sm text-muted-foreground">{person.role}</p>
            {person.bio && <p className="text-[15px] leading-relaxed">{person.bio}</p>}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function SimpleHero({ block }: { block: HeroBlock }) {
  return (
    <Section>
      <SectionHead eyebrow={block.eyebrow} heading={block.heading} intro={block.subtitle} />
      {block.primary_cta && (
        <ButtonLink href={block.primary_cta.href} className="mt-6">
          {block.primary_cta.label}
        </ButtonLink>
      )}
    </Section>
  )
}

export const PROSE_TYPES = ["heading", "paragraph", "list", "quote", "cta", "divider"]

export const headingId = (block: Block) => `section-${block.id}`

/** Running text: legal documents and articles. */
export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex max-w-3xl flex-col gap-5 text-[17px] leading-[1.75]">
      {blocks.map((block) => {
        switch (block.type) {
          case "heading": {
            const Tag = block.level <= 2 ? "h2" : "h3"
            return (
              <Tag
                key={block.id}
                id={headingId(block)}
                className="mt-6 text-2xl font-bold leading-tight tracking-tight md:text-3xl"
              >
                {block.text}
              </Tag>
            )
          }
          case "paragraph":
            return (
              <p key={block.id} className="break-words">
                <Inline text={block.text} />
              </p>
            )
          case "list": {
            const Tag = block.style === "number" ? "ol" : "ul"
            return (
              <Tag
                key={block.id}
                className={
                  block.style === "number"
                    ? "list-decimal pl-6"
                    : "list-disc pl-6 marker:text-violet"
                }
              >
                {block.items.map((item) => (
                  <li key={item}>
                    <Inline text={item} />
                  </li>
                ))}
              </Tag>
            )
          }
          case "quote":
            return (
              <blockquote
                key={block.id}
                className="border-l-4 border-l-violet pl-6 text-2xl font-semibold leading-snug"
              >
                {block.text}
              </blockquote>
            )
          case "cta":
            return (
              <ButtonLink key={block.id} href={block.href} className="self-start">
                {block.label}
              </ButtonLink>
            )
          case "divider":
            return <hr key={block.id} />
          default:
            return null
        }
      })}
    </div>
  )
}
