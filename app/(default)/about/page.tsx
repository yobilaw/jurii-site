import { Metadata } from "next";
import Image from "next/image";
import HeroImage from '@/public/images/about-hero.jpg';
import IntroImage from '@/public/images/stock/istockphoto-1363105030.jpg';
import Spotlight from "@/components/spotlight";
import { CtaSectionPartial } from "@/components/partials/ctas/cta";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Jurii",
  description: "Page description",
};


export default function SolicitorsHome() {
  return (
    <main className="mt-[-80px]">
      <section className="relative">
        {/* Dark background */}
        <div className="absolute inset-0 bg-neutral pointer-events-none -z-10 mb-48 lg:mb-0 lg:h-[30rem]" aria-hidden="true">
          <div className="w-full h-full" data-aos="fade">
            <Image className="opacity-10 w-full h-full object-cover" src={HeroImage} width="1440" height="497" alt="Hero" />
          </div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-0">
          <div className="pt-32 md:pt-40">
            {/* Section header */}
            <div className="max-w-3xl mx-auto text-center pb-16">
              <h1 className="text-4xl font-semibold md:pb-5 md:text-5xl">
                We are reshaping the future of the legal industry
              </h1>
            </div>

            {/* Hero image */}
            <div className="flex justify-center items-center" data-aos="fade-up" data-aos-delay="100">
              <Image className="mx-auto" src={IntroImage} width="1024" height="576" alt="About intro" />
            </div>
          </div>
        </div>
      </section>
      <section className="-translate-y-1/2 hidden md:block">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Spotlight className="max-w-3xl mx-auto">
            <a
              className={`group/card relative h-full overflow-hidden rounded-2xl p-px before:pointer-events-none before:absolute before:-left-40 before:-top-40 before:z-10 before:h-80 before:w-80 before:translate-x-[var(--mouse-x)] before:translate-y-[var(--mouse-y)] before:rounded-full before:bg-secondary before:opacity-0 before:blur-3xl before:transition-opacity before:duration-500 after:pointer-events-none after:absolute after:-left-48 after:-top-48 after:z-30 after:h-64 after:w-64 after:translate-x-[var(--mouse-x)] after:translate-y-[var(--mouse-y)] after:rounded-full after:bg-secondary after:opacity-0 after:blur-3xl after:transition-opacity after:duration-500 hover:after:opacity-20 group-hover:before:opacity-100`}
              href="#"
            >
              <div className={`relative z-20 h-full overflow-hidden rounded-[inherit] bg-primary after:absolute after:inset-0 after:bg-linear-to-br after:from-gray-500/30 after:via-gray-800/15 after:to-gray-500/30`}>
                <div className="px-0 py-8">
                  <ul className="flex text-accent">
                    <li className="relative w-1/3 px-1 text-center after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:translate-x-px after:w-0.5 after:h-16 after:bg-foreground after:hidden sm:after:block last:after:hidden">
                      <div className="text-3xl md:text-5xl font-bold mb-2">75K</div>
                      <div className="text-xs sm:text-sm md:text-base font-medium">Paying Customers</div>
                    </li>
                    <li className="relative w-1/3 px-1 text-center after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:translate-x-px after:w-0.5 after:h-16 after:bg-foreground after:hidden sm:after:block last:after:hidden">
                      <div className="text-3xl md:text-5xl font-bold mb-2">$902B</div>
                      <div className="text-xs sm:text-sm md:text-base font-medium">Global Market Size</div>
                    </li>
                    <li className="relative w-1/3 px-1 text-center after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:translate-x-px after:w-0.5 after:h-16 after:bg-foreground after:hidden sm:after:block last:after:hidden">
                      <div className="text-3xl md:text-5xl font-bold mb-2">140</div>
                      <div className="text-xs sm:text-sm md:text-base font-medium">Team Members</div>
                    </li>
                  </ul>
                </div>
              </div>
            </a>
          </Spotlight>
        </div>
      </section>
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="pb-12 md:pb-20">
            <div className="max-w-3xl mx-auto">
              <div className="text-lg text-foreground">
                <h2 className="text-3xl font-semibold mb-4">Our Story</h2>
                <p className="mb-8 text-justify">
                  Our story began with a simple idea - to use technology to build a bridge to improve access to justice. Working with legal
                  professionals, we saw first-hand how the traditional global legal system often left people feeling confused, overwhelmed and in a
                  state of injustice. We knew things needed to change for the better.
                </p>
                <p className="mb-8 text-justify">
                  We started by developing a legal tech platform that would connect companies with law firms as well as allow for law firms to refer
                  their clients to other law firms in a more streamlined and efficient way. Our main concern was trust and security, which is why we
                  came up with a unique smart contract approach the locked payments and contracts together to allow for both parties to feel confident
                  that their efforts will be rewarded.
                </p>
                <p className="mb-8 text-justify">
                  As we grow, we will continue to innovate and push the boundaries of technology to enhance the user experience. We look to integrating
                  cutting edge technology including ai and machine learning to make sure our platform becomes even more efficient and effective. We also
                  look to expand our offerings to include a wider range of services to make our platform an integral part of our users workflow.
                </p>
                <p className="mb-8 text-justify">
                  We would love to welcome you to join our growing global legal network and start building stronger relationships today. Our pledge to
                  you is that you can be sure we will not be in competition with your business, we are your partners to expanding your business to a new
                  open global legal market
                </p>
                <p className="mb-8 font-bold">The Jurii Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaSectionPartial>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="pb-8 text-3xl font-semibold text-background md:text-4xl" data-aos="fade-up">
            Want to be part of the journey?
          </h2>
          <p className="pb-8 text-background ">
            We are always open to talk to great people who want to help us shape the future of work, and we have job openings all over the world.
          </p>
          <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div data-aos="fade-up" data-aos-delay={400}>
              <Button variant={'secondary'} size={'lg'} className="w-full sm:w-auto" asChild>
                <Link href="#0">
                  <span className="relative inline-flex items-center">
                    See Open Positions
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CtaSectionPartial>
    </main>
  )
}
