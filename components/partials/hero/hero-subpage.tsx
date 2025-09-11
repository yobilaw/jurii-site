import Image, { StaticImageData } from "next/image";
import ModalVideo from "../../modal-video";
import { ReactNode } from "react";

interface HeroSubpageProps {
  title: string;
  children?: ReactNode;
  /** Right-side image (required) */
  thumb: StaticImageData | string;
  thumbWidth: number;
  thumbHeight: number;
  thumbAlt: string;
  /** Optional right-side video */
  video?: string;
  videoWidth?: number;
  videoHeight?: number;
}

export default function HeroSubpage({
  title,
  children,
  thumb,
  thumbWidth,
  thumbHeight,
  thumbAlt,
  video,
  videoWidth,
  videoHeight,
}: HeroSubpageProps) {
  return (
    <header className="border-b [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-700/.25),transparent)1] mb-12 md:mb-20">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="max-w-xl mx-auto md:max-w-none md:flex md:items-center md:space-x-8 lg:space-x-16 xl:space-x-20 space-y-16 md:space-y-0">

            {/* Left side */}
            <div
              className="text-center md:text-left md:min-w-[30rem]"
              data-aos="fade-right"
            >
              <h1 className="text-4xl font-semibold pb-5 md:text-5xl">
                {title}
              </h1>
              {children}
            </div>

            {/* Right side */}
            <div data-aos="fade-left" className="shrink-0 md:w-[540px]">
              {video ? (
                <ModalVideo
                  thumb={thumb}
                  thumbWidth={thumbWidth}
                  thumbHeight={thumbHeight}
                  thumbAlt={thumbAlt}
                  video={video}
                  videoWidth={videoWidth ?? 1920}
                  videoHeight={videoHeight ?? 1080}
                />
              ) : (
                <figure className="relative overflow-hidden rounded-2xl before:absolute before:inset-0 before:-z-10 before:bg-linear-to-br before:from-foreground before:via-background/50 before:bg-foreground">
                  <Image
                    width={thumbWidth}
                    height={thumbHeight}
                    src={thumb}
                    alt={thumbAlt}
                    className="rounded-xl"
                  />
                </figure>
              )}
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}
