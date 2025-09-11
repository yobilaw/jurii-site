import Image, { StaticImageData } from "next/image";
import { FC, ReactNode } from "react";

export interface FeatureListItem {
  title: string
  description: string
  icon: ReactNode

}

interface FeatureProps {
  sectionTitle?: string;
  title: string;
  children?: ReactNode;
  list?: FeatureListItem[]

  thumb: StaticImageData | string;
  thumbWidth: number;
  thumbHeight: number;
  thumbAlt: string;
}

export const FeaturesSection: FC<FeatureProps> = (props) => {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-4 text-center md:pb-12">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-zinc-800/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-zinc-800/50">
              <span className="inline-flex text-primary">
                {props.sectionTitle ?? "Features"}
              </span>
            </div>
            <h2 className="pb-4 text-3xl font-semibold text-foreground md:text-4xl">
              {props.title}
            </h2>
            <div>
              {props.children}
            </div>
          </div>
          <div className="flex justify-center pb-4 md:pb-12" data-aos="fade-up">
            <figure className="relative overflow-hidden rounded-2xl before:absolute before:inset-0 before:-z-10 before:bg-linear-to-br before:from-foreground before:via-background/50 before:bg-foreground">
              <Image
                className="max-w-none opacity-80"
                src={props.thumb}
                width={props.thumbWidth}
                height={props.thumbHeight}
                alt={props.thumbAlt}
              />
            </figure>
          </div>
          {/* Items */}
          <div className="mx-auto grid max-w-sm gap-12 sm:max-w-none sm:grid-cols-2 md:gap-x-14 md:gap-y-16 lg:grid-cols-3">
            {props.list?.map((feature) => (
              <article>
                <div className="pb-3">
                  {feature.icon}
                </div>
                <h3 className="mb-1 text-md font-semibold text-primary">
                  {feature.title}
                </h3>
                <p className="">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
