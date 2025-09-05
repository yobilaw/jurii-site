export const metadata = {
  title: "Home - Open PRO",
  description: "Page description",
};

import HeroHome from "@/components/home/hero";
import HomeWhatWeDoSection from "@/components/home/what-we-do";

export default function Home() {
  return (
    <>
      <HeroHome />
      <HomeWhatWeDoSection />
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
