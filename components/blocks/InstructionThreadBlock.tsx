import { Lock } from "lucide-react"
import { Container, Eyebrow, Heading, SmartLink } from "@/components/site/ui"
import type { CustomInstructionThreadBlock } from "@/lib/cms/blocks"
import { cn } from "@/lib/utils"

export function InstructionThreadBlock({ block }: { block: CustomInstructionThreadBlock }) {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="flex flex-wrap items-center gap-x-16 gap-y-12 rounded-[32px] bg-muted p-6 md:p-16">
          <div className="flex flex-[1_1_280px] flex-col gap-5">
            {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
            <Heading className="md:text-4xl">{block.heading}</Heading>
            {block.body && (
              <p className="text-[17px] leading-relaxed text-muted-foreground">{block.body}</p>
            )}
            {block.link && (
              <SmartLink href={block.link.url} className="font-semibold text-violet">
                {block.link.label} →
              </SmartLink>
            )}
          </div>
          <figure
            aria-label="Example instruction thread"
            className="flex flex-[1.3_1_260px] flex-col gap-3.5 rounded-2xl bg-white p-5 shadow-[0_40px_80px_-36px_rgba(22,10,58,0.4)] md:p-6"
          >
            <figcaption className="flex items-center justify-between gap-3">
              <span>
                <span className="block text-xs text-muted-foreground">Example instruction</span>
                <span className="text-lg font-semibold">{block.thread_title}</span>
              </span>
              {block.thread_status && (
                <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-ink">
                  {block.thread_status}
                </span>
              )}
            </figcaption>
            {block.messages?.map((message) => (
              <div
                key={message.text}
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-3 text-sm leading-snug",
                  message.outgoing ? "self-end bg-violet text-white" : "self-start bg-muted",
                )}
              >
                <span className="mb-0.5 block text-xs font-semibold">{message.sender}</span>
                {message.text}
              </div>
            ))}
            {block.attachment_name && (
              <div className="flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-[13px]">
                <Lock className="size-4 text-violet" aria-hidden="true" />
                {block.attachment_name}
              </div>
            )}
          </figure>
        </div>
      </Container>
    </section>
  )
}
