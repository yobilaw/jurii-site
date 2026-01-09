import type { FC, ReactNode } from "react"

interface SectionProps {
  children: ReactNode
}

export const CtaSectionPartial: FC<SectionProps> = (props) => {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="max-w6xl mx-auto">
        <div className="bg-linear-to-r from-gray-800/50 via-transparent py-12 md:py-20">
          {props.children}
        </div>
      </div>
    </section>
  )
}
