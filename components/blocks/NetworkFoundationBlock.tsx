import { NetworkCanvas } from "@/components/site/network-canvas"
import { Container, Eyebrow, Heading } from "@/components/site/ui"
import type { CustomNetworkFoundationBlock } from "@/lib/cms/blocks"

export function NetworkFoundationBlock({ block }: { block: CustomNetworkFoundationBlock }) {
  return (
    <section className="relative overflow-hidden bg-ink pt-20 md:pt-28">
      <Container className="relative z-10 flex flex-wrap items-end justify-between gap-8">
        <div className="flex flex-col gap-6">
          {block.eyebrow && <Eyebrow className="text-lilac">{block.eyebrow}</Eyebrow>}
          <Heading className="text-4xl leading-none text-white md:text-7xl">
            {block.heading}
          </Heading>
        </div>
        {block.body && <p className="max-w-sm text-lg leading-relaxed text-mist">{block.body}</p>}
      </Container>
      <NetworkCanvas dark className="h-[420px] md:h-[640px]" />
    </section>
  )
}
