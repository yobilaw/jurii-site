import HeroHome from "@/components/home/hero";
import HomeWhatWeDoSection from "@/components/home/what-we-do";
import WhoItsForSection from "@/components/home/who-its-for";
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
      <WhoItsForSection />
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
