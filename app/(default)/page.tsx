import Cta from "@/components/cta";
import HomeFeatures from "@/components/home/features";
import HeroHome from "@/components/home/hero";
import HomeHowItWorksSection from "@/components/home/how-it-works";
import HomeWhatWeDoSection from "@/components/home/what-we-do";
import HomeWhoItsForSection from "@/components/home/who-its-for";
import { CtaSectionPartial } from "@/components/partials/ctas/cta";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home - Open PRO",
  description: "Page description",
};

export default function Home() {
  return (
    <>
      <HeroHome />
      <HomeWhatWeDoSection />
      <HomeWhoItsForSection />
      <HomeHowItWorksSection />
      <HomeFeatures />
      <CtaSectionPartial>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="pb-8 text-3xl font-semibold text-background md:text-4xl" data-aos="fade-up">
            Transform the way you do law
          </h2>
          <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-x-4">
            <div data-aos="fade-up" data-aos-delay={400}>
              <Button variant={'secondary'} size={'lg'} asChild>
                <Link href="#0">
                  <span className="relative inline-flex items-center">
                    Get Started
                  </span>
                </Link>
              </Button>
            </div>
            <div data-aos="fade-up" data-aos-delay={600}>
              <Button variant={'outline'} size={'lg'} className="text-background" asChild>
                <Link href="#0">
                  <span className="relative inline-flex items-center">
                    Book A Demo
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CtaSectionPartial>
      {/*
      <PageIllustration />
      <Workflows />
      <Features />
      <SplitCarousel />
      <Pricing />
      <Cta />
      */}
    </>
  );
}
