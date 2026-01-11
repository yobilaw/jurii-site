import type { FC, ReactNode } from "react"
import Spotlight from "@/components/spotlight"

export interface CardListItem {
  title: string
  description: string
  url?: string
}

interface SectionProps {
  sectionTitle: string
  title: string
  children: ReactNode
  list?: CardListItem[]
}

export const FourStepsPartial: FC<SectionProps> = (props) => {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="mx-auto max-w-3xl text-left md:text-center pb-8">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-zinc-800/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-zinc-800/50">
              <span className="inline-flex text-primary">{props.sectionTitle}</span>
            </div>
            <h2 className="text-3xl font-semibold text-foreground md:text-4xl">{props.title}</h2>
          </div>
          <div className="mx-auto max-w-4xl pb-12 text-left md:text-center md:pb-20">
            <div>{props.children}</div>
          </div>
          <Spotlight className="group mx-auto grid max-w-sm items-start gap-6 lg:max-w-none lg:grid-cols-4">
            {props.list?.map((card, index) => (
              <a
                key={index}
                className={`group/card relative h-full overflow-hidden rounded-2xl p-px before:pointer-events-none before:absolute before:-left-40 before:-top-40 before:z-10 before:h-80 before:w-80 before:translate-x-[var(--mouse-x)] before:translate-y-[var(--mouse-y)] before:rounded-full before:bg-secondary before:opacity-0 before:blur-3xl before:transition-opacity before:duration-500 after:pointer-events-none after:absolute after:-left-48 after:-top-48 after:z-30 after:h-64 after:w-64 after:translate-x-[var(--mouse-x)] after:translate-y-[var(--mouse-y)] after:rounded-full after:bg-secondary after:opacity-0 after:blur-3xl after:transition-opacity after:duration-500 hover:after:opacity-20 group-hover:before:opacity-100`}
                href={card.url ?? "#"}
              >
                <div
                  className={`relative z-20 h-full overflow-hidden rounded-[inherit] bg-background border-2 border-secondary`}
                >
                  {/* Content */}
                  <div className="p-6">
                    <div className="mb-4">
                      <p className="py-1.5 font-semibold">{card.title}</p>
                    </div>
                    <p className={""}>{card.description}</p>
                  </div>
                </div>
              </a>
            ))}
          </Spotlight>
        </div>
      </div>
    </section>
  )
}
