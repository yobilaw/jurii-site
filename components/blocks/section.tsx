import type { ReactNode } from "react"
import { Container, Eyebrow, Heading } from "@/components/site/ui"
import { cn } from "@/lib/utils"

export function Section({
  id,
  className,
  children,
}: {
  id?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={cn("py-14 md:py-20", className)}>
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHead({
  eyebrow,
  heading,
  intro,
  dark,
}: {
  eyebrow?: string
  heading?: string
  intro?: string
  dark?: boolean
}) {
  if (!eyebrow && !heading && !intro) return null
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      {eyebrow && <Eyebrow className={dark ? "text-lilac" : undefined}>{eyebrow}</Eyebrow>}
      {heading && <Heading className={dark ? "text-white" : undefined}>{heading}</Heading>}
      {intro && (
        <p className={cn("text-lg leading-relaxed", dark ? "text-mist" : "text-muted-foreground")}>
          {intro}
        </p>
      )}
    </div>
  )
}
