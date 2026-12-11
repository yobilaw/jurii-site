import { Check } from "lucide-react"
import { NetworkArt } from "@/components/site/network-art"
import { ButtonLink, Container, Eyebrow, Heading } from "@/components/site/ui"
import type { CustomFoundersBandBlock } from "@/lib/cms/blocks"

export function FoundersBandBlock({ block }: { block: CustomFoundersBandBlock }) {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="relative flex flex-wrap items-center gap-12 overflow-hidden rounded-[32px] bg-ink p-8 md:p-16">
          <NetworkArt
            seed={5}
            showHub={false}
            className="absolute inset-0 opacity-30 [mask-image:linear-gradient(to_right,transparent_20%,black)]"
          />
          <div className="relative flex flex-[1_1_320px] flex-col gap-5">
            {block.eyebrow && <Eyebrow className="text-lilac">{block.eyebrow}</Eyebrow>}
            <Heading className="text-white">{block.heading}</Heading>
            {block.body && (
              <p className="max-w-xl text-lg leading-relaxed text-mist">{block.body}</p>
            )}
            <div className="flex flex-wrap gap-3">
              {block.primary_cta && (
                <ButtonLink href={block.primary_cta.url} variant="inverse">
                  {block.primary_cta.label}
                </ButtonLink>
              )}
              {block.secondary_cta && (
                <ButtonLink href={block.secondary_cta.url} variant="ghost">
                  {block.secondary_cta.label} →
                </ButtonLink>
              )}
            </div>
          </div>
          {block.points && (
            <ul className="relative flex flex-[1_1_240px] flex-col gap-3.5 text-white">
              {block.points.map((point) => (
                <li key={point.text} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-mint" aria-hidden="true" />
                  {point.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  )
}
