import Cta from "@/components/cta";
import HomeFeatures from "@/components/home/features";
import HeroHome from "@/components/home/hero";
import HomeHowItWorksSection from "@/components/home/how-it-works";
import HomeWhatWeDoSection from "@/components/home/what-we-do";
import HomeWhoItsForSection from "@/components/home/who-its-for";
import { Metadata } from "next";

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
      <Cta />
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
