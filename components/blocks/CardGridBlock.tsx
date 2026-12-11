import {
  BookOpen,
  Calendar,
  Check,
  FileText,
  Globe,
  Inbox,
  Lock,
  type LucideIcon,
  Mail,
  Search,
  Send,
  Shield,
  User,
  Users,
} from "lucide-react"
import { SmartLink } from "@/components/site/ui"
import type { CardGridBlock as CardGrid } from "@/lib/cms/blocks"
import { cn } from "@/lib/utils"
import { Section, SectionHead } from "./section"

const icons: Record<string, LucideIcon> = {
  "book-open": BookOpen,
  calendar: Calendar,
  check: Check,
  "file-text": FileText,
  globe: Globe,
  inbox: Inbox,
  lock: Lock,
  mail: Mail,
  search: Search,
  send: Send,
  shield: Shield,
  user: User,
  users: Users,
}

const columns = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
}

export function CardGridBlock({ block }: { block: CardGrid }) {
  // Cards with no heading, icon or link read as a row of principles.
  const plain = !block.heading && block.cards.every((card) => !card.icon && !card.cta)
  // Without a section heading the card titles are the next level down from h1.
  const Title = block.heading ? "h3" : "h2"
  return (
    <Section>
      <SectionHead heading={block.heading} intro={block.intro} />
      <ul className={cn("grid gap-6", columns[block.columns], block.heading && "mt-12")}>
        {block.cards.map((card, i) => {
          const Icon = card.icon ? (icons[card.icon.name] ?? Check) : null
          return (
            <li
              key={card.id}
              className={cn(
                "flex flex-col gap-3.5",
                plain ? "border-t-2 border-t-violet pt-5" : "rounded-2xl border bg-white p-7",
                block.alignment === "center" && "items-center text-center",
              )}
            >
              {Icon ? (
                <span className="grid size-12 place-items-center rounded-xl bg-muted">
                  <Icon className="size-[22px] text-violet" aria-hidden="true" />
                </span>
              ) : (
                block.heading &&
                !card.cta && (
                  <span className="font-mono text-[13px] text-violet">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )
              )}
              <Title className="text-xl font-semibold tracking-tight">{card.title}</Title>
              {card.body && (
                <p className="break-words text-[15px] leading-relaxed text-muted-foreground">
                  {card.body}
                </p>
              )}
              {card.cta && (
                <SmartLink href={card.cta.href} className="mt-auto pt-2 font-semibold text-violet">
                  {card.cta.label} <span className="sr-only">: {card.title}</span> →
                </SmartLink>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
