import type { CustomStepsBlock } from "@/lib/cms/blocks"
import { cn } from "@/lib/utils"
import { Section, SectionHead } from "./section"

export function StepsBlock({ block, id }: { block: CustomStepsBlock; id?: string }) {
  const dark = block.theme === "ink"
  return (
    <Section id={id} className={cn(dark && "bg-ink py-20 md:py-28")}>
      <SectionHead
        eyebrow={block.eyebrow}
        heading={block.heading}
        intro={block.intro}
        dark={dark}
      />
      <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {block.steps?.map((step, i) => (
          <li
            key={step.title}
            className={cn("flex flex-col gap-3 border-t pt-5", dark && "border-ink-line")}
          >
            <span className={cn("font-mono text-[13px]", dark ? "text-lilac" : "text-violet")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={cn("text-xl font-semibold", dark && "text-white")}>{step.title}</h3>
            <p
              className={cn(
                "text-[15px] leading-relaxed",
                dark ? "text-mist" : "text-muted-foreground",
              )}
            >
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
