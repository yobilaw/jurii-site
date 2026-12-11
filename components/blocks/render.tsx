import type { ReactNode } from "react"
import type { Block, CustomProfileCardBlock } from "@/lib/cms/blocks"
import { PROSE_TYPES, Prose, SimpleHero, StatsRow, TeamRow } from "./basic"
import { CardGridBlock } from "./CardGridBlock"
import { ContactCtaBlock } from "./ContactCtaBlock"
import { FoundersBandBlock } from "./FoundersBandBlock"
import { InstructionThreadBlock } from "./InstructionThreadBlock"
import { NetworkFoundationBlock } from "./NetworkFoundationBlock"
import { NetworkHeroBlock } from "./NetworkHeroBlock"
import { PostGridBlock } from "./PostGridBlock"
import { ProfileCardBlock } from "./ProfileCardBlock"
import { SharedFaqBlock } from "./SharedFaqBlock"
import { SpecListBlock } from "./SpecListBlock"
import { StatementBlockBlock } from "./StatementBlockBlock"
import { StepsBlock } from "./StepsBlock"
import { Section } from "./section"
import { Unsupported } from "./unsupported"

function renderOne(block: Block, id?: string): ReactNode {
  switch (block.type) {
    case "custom:network_hero":
      return <NetworkHeroBlock block={block} />
    case "custom:profile_card":
      return <ProfileCardBlock block={block} />
    case "custom:network_foundation":
      return <NetworkFoundationBlock block={block} />
    case "custom:steps":
      return <StepsBlock block={block} id={id} />
    case "custom:spec_list":
      return <SpecListBlock block={block} />
    case "custom:instruction_thread":
      return <InstructionThreadBlock block={block} />
    case "custom:statement_block":
      return <StatementBlockBlock block={block} />
    case "custom:founders_band":
      return <FoundersBandBlock block={block} />
    case "custom:faq":
      return <SharedFaqBlock block={block} />
    case "custom:post_grid":
      return <PostGridBlock block={block} />
    case "cardGrid":
      return <CardGridBlock block={block} />
    case "contactCta":
      return <ContactCtaBlock block={block} />
    case "stats":
      return <StatsRow block={block} />
    case "teamProfileRow":
      return <TeamRow block={block} />
    case "hero":
      return <SimpleHero block={block} />
    default:
      return <Unsupported type={block.type} />
  }
}

/**
 * Renders a page. Neighbouring blocks that belong together are grouped: running
 * text shares a column, profile cards share a row, and a single profile card
 * straight after a hero sits beside it.
 */
export function Blocks({ blocks }: { blocks: Block[] }) {
  const out: ReactNode[] = []
  let firstSteps = true
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i]
    const next = blocks[i + 1]

    if (
      block.type === "custom:network_hero" &&
      block.variant === "network" &&
      next?.type === "custom:profile_card" &&
      blocks[i + 2]?.type !== "custom:profile_card"
    ) {
      out.push(
        <NetworkHeroBlock key={block.id} block={block} aside={<ProfileCardBlock block={next} />} />,
      )
      i++
      continue
    }

    if (block.type === "custom:profile_card") {
      const cards: CustomProfileCardBlock[] = [block]
      while (blocks[i + 1]?.type === "custom:profile_card") {
        cards.push(blocks[++i] as CustomProfileCardBlock)
      }
      out.push(
        <Section key={block.id}>
          <div className="flex flex-wrap justify-center gap-6">
            {cards.map((card) => (
              <ProfileCardBlock key={card.id} block={card} />
            ))}
          </div>
        </Section>,
      )
      continue
    }

    if (PROSE_TYPES.includes(block.type)) {
      const run: Block[] = [block]
      while (blocks[i + 1] && PROSE_TYPES.includes(blocks[i + 1].type)) run.push(blocks[++i])
      out.push(
        <Section key={block.id} className="py-8 md:py-10">
          <Prose blocks={run} />
        </Section>,
      )
      continue
    }

    // The first "steps" block is what "How it works" links point to.
    let id: string | undefined
    if (block.type === "custom:steps" && firstSteps) {
      id = "how"
      firstSteps = false
    }
    out.push(
      <div key={block.id} className="contents">
        {renderOne(block, id)}
      </div>,
    )
  }
  return out
}
