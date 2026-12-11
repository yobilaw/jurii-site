import { Check } from "lucide-react"
import { Hub } from "@/components/site/hub"
import type { CustomStatementBlockBlock } from "@/lib/cms/blocks"
import { Section } from "./section"

export function StatementBlockBlock({ block }: { block: CustomStatementBlockBlock }) {
  return (
    <Section>
      <div className="flex flex-wrap gap-x-16 gap-y-8 rounded-3xl border bg-white p-6 md:p-10">
        <div className="flex flex-[1_1_240px] flex-col gap-3">
          <Hub size={52} />
          <h2 className="text-2xl font-bold tracking-tight">{block.heading}</h2>
        </div>
        <ul className="flex flex-[2_1_300px] flex-col gap-3.5">
          {block.points?.map((point) => (
            <li key={point.text} className="flex gap-3 leading-relaxed">
              <Check className="mt-1 size-5 shrink-0 text-violet" aria-hidden="true" />
              {point.text}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
