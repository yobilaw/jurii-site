import { Eyebrow, Heading, SmartLink } from "@/components/site/ui"
import type { CustomSpecListBlock } from "@/lib/cms/blocks"
import { cn } from "@/lib/utils"
import { Section } from "./section"

export function SpecListBlock({ block }: { block: CustomSpecListBlock }) {
  return (
    <Section>
      <div className="flex flex-wrap gap-x-20 gap-y-12">
        <div className="flex flex-[1_1_300px] flex-col gap-5">
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <Heading>{block.heading}</Heading>
          {block.intro && (
            <p className="text-[17px] leading-relaxed text-muted-foreground">{block.intro}</p>
          )}
        </div>
        <ul className="min-w-0 flex-[1.6_1_320px] border-t border-t-ink">
          {block.rows?.map((row, i) => {
            const body = (
              <>
                {block.numbered && (
                  <span className="w-10 pt-1 font-mono text-[13px] text-violet">
                    .{String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <span className="text-xl font-semibold sm:w-60">{row.title}</span>
                <span className="flex-[1_1_220px] text-[15px] leading-relaxed text-muted-foreground">
                  {row.description}
                  {row.href && <span aria-hidden="true"> →</span>}
                </span>
              </>
            )
            const layout = cn("flex flex-wrap gap-x-6 gap-y-2 px-2 py-6")
            return (
              <li key={row.title} className="border-b">
                {row.href ? (
                  <SmartLink href={row.href} className={cn(layout, "hover:bg-muted")}>
                    {body}
                  </SmartLink>
                ) : (
                  <div className={layout}>{body}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
