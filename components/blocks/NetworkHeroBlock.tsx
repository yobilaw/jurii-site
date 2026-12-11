import { Search } from "lucide-react"
import type { ReactNode } from "react"
import { Hub, HubPair } from "@/components/site/hub"
import { NetworkCanvas } from "@/components/site/network-canvas"
import { ButtonLink, Container, Eyebrow } from "@/components/site/ui"
import type { CustomNetworkHeroBlock } from "@/lib/cms/blocks"
import { cn } from "@/lib/utils"

const title = "whitespace-pre-line text-balance font-bold tracking-[-0.04em]"

export function NetworkHeroBlock({
  block,
  aside,
}: {
  block: CustomNetworkHeroBlock
  aside?: ReactNode
}) {
  const dark = block.variant === "ink"
  const buttons = (block.primary_cta || block.secondary_cta) && (
    <div className={cn("flex flex-wrap gap-3", block.variant !== "network" && "justify-center")}>
      {block.primary_cta && (
        <ButtonLink href={block.primary_cta.url} variant={dark ? "inverse" : "primary"}>
          {block.primary_cta.label}
        </ButtonLink>
      )}
      {block.secondary_cta && (
        <ButtonLink href={block.secondary_cta.url} variant={dark ? "ghost" : "outline"}>
          {block.secondary_cta.label}
        </ButtonLink>
      )}
    </div>
  )

  if (block.variant === "hub_pair") {
    return (
      <section className="py-14 md:py-20">
        <Container className="flex flex-col items-center gap-10 text-center">
          <HubPair left={block.left_label} right={block.right_label} />
          <h1 className={cn(title, "text-6xl leading-[0.95] md:text-8xl lg:text-[128px]")}>
            {block.heading}
          </h1>
          {block.subtitle && (
            <p className="max-w-2xl text-xl leading-relaxed text-muted-foreground">
              {block.subtitle}
            </p>
          )}
          {buttons}
          {block.footnote && <p className="text-sm text-muted-foreground">{block.footnote}</p>}
        </Container>
      </section>
    )
  }

  if (block.variant === "ink") {
    return (
      <section className="relative overflow-hidden bg-ink pt-20 text-white">
        <Container className="relative z-10 flex flex-col items-center gap-7 text-center">
          <Hub size={88} ring />
          {block.eyebrow && <Eyebrow className="text-lilac">{block.eyebrow}</Eyebrow>}
          <h1 className={cn(title, "max-w-5xl text-4xl leading-none md:text-7xl lg:text-[88px]")}>
            {block.heading}
          </h1>
          {block.subtitle && (
            <p className="max-w-2xl text-lg leading-relaxed text-mist">{block.subtitle}</p>
          )}
          {buttons}
        </Container>
        <NetworkCanvas dark className="h-[340px] md:h-[460px]" />
      </section>
    )
  }

  if (block.variant === "search") {
    return (
      <section className="relative overflow-hidden py-16 md:py-24">
        <NetworkCanvas className="absolute inset-0 hidden opacity-50 [mask-image:radial-gradient(ellipse_45%_75%_at_center,transparent_60%,black_100%)] md:block" />
        <Container className="relative flex flex-col items-center gap-6 text-center">
          {block.eyebrow && <Eyebrow className="text-violet">{block.eyebrow}</Eyebrow>}
          <h1 className={cn(title, "max-w-4xl text-4xl leading-[1.02] md:text-7xl")}>
            {block.heading}
          </h1>
          {block.subtitle && (
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {block.subtitle}
            </p>
          )}
          {/* The directory is not built yet, so this is plainly marked as coming. */}
          <div className="flex min-h-14 w-full max-w-xl items-center gap-3 rounded-xl border border-input bg-white px-5 text-left text-muted-foreground">
            <Search className="size-5 shrink-0" aria-hidden="true" />
            Directory search opens at launch
          </div>
          {block.topics && (
            <ul className="flex max-w-2xl flex-wrap justify-center gap-2">
              {block.topics.map((topic) => (
                <li key={topic.label} className="rounded-full border bg-white px-4 py-2 text-sm">
                  {topic.label}
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    )
  }

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <NetworkCanvas className="absolute inset-y-0 right-0 hidden w-2/3 opacity-80 [mask-image:linear-gradient(to_right,transparent_25%,black_70%)] md:block" />
      <Container className="relative flex flex-wrap items-center gap-14">
        <div className="flex flex-[1_1_480px] flex-col gap-6">
          {block.eyebrow && <Eyebrow className="text-violet">{block.eyebrow}</Eyebrow>}
          <h1 className={cn(title, "max-w-3xl text-4xl leading-[1.02] md:text-7xl")}>
            {block.heading}
          </h1>
          {block.subtitle && (
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              {block.subtitle}
            </p>
          )}
          {buttons}
        </div>
        {aside && <div className="flex flex-[1_1_360px] justify-center">{aside}</div>}
      </Container>
    </section>
  )
}
