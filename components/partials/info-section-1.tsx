"use client"

import Image, { type StaticImageData } from "next/image"
import type { FC, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface InfoSectionProps {
  sectionTitle?: string
  title: string
  children: ReactNode
  switchOrder?: boolean

  thumb: StaticImageData | string
  thumbWidth: number
  thumbHeight: number
  thumbAlt: string
  thumbOpacity?: number
}

export const InfoSection1Partial: FC<InfoSectionProps> = (props) => {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="flex flex-col items-center justify-between md:flex-row md:gap-8 lg:gap-16">
            {/* Left content */}
            <div
              className={`shrink-0 md:w-[500px] ${props.switchOrder ? "" : "sm:pl-7"} pb-7 sm:pb-0`}
            >
              {props.sectionTitle && (
                <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-zinc-800/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-zinc-800/50">
                  <span className="inline-flex text-primary">{props.sectionTitle}</span>
                </div>
              )}
              <div className="relative mb-6">
                <h2 className="pb-4 text-3xl font-semibold text-foreground md:text-4xl">
                  {props.title}
                </h2>
                <div>{props.children}</div>
              </div>
            </div>

            {/* Right content */}
            <div
              className={`${props.switchOrder ? "order-last sm:order-first" : "order-last"} shrink-0 md:w-[540px]`}
              data-aos="fade-up"
            >
              <div className="relative flex flex-col">
                <figure
                  className={cn(
                    "relative overflow-hidden rounded-2xl",
                    !props.thumbOpacity &&
                      "before:absolute before:inset-0 before:-z-10 before:bg-linear-to-br before:from-foreground before:via-background/50 before:bg-foreground",
                  )}
                >
                  <Image
                    className={`opacity-${props.thumbOpacity ? props.thumbOpacity : "80"}`}
                    width={props.thumbWidth}
                    height={props.thumbHeight}
                    src={props.thumb}
                    alt={props.thumbAlt}
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
