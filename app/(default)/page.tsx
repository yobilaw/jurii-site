export const metadata = {
  title: "Home - Open PRO",
  description: "Page description",
};

import HeroHome from "@/components/home/hero";

export default function Home() {
  return (
    <>
      <HeroHome />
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
