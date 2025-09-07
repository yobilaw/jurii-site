import Cta from "@/components/cta";
import HeroSubpage from "@/components/partials/hero/hero-subpage";
import HomeFeatures from "@/components/home/features";
import HomeHowItWorksSection from "@/components/home/how-it-works";
import HomeWhatWeDoSection from "@/components/home/what-we-do";
import HomeWhoItsForSection from "@/components/home/who-its-for";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Link from "next/link";
import { FeatureListItem, FeaturesSection } from "@/components/partials/features";
import { FileLockIcon, IdCardIcon, LayersIcon, ListCheckIcon, MessageSquareIcon, UserIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Solcitors",
  description: "Page description",
};

const featuresList: FeatureListItem[] = [
  {
    title: "Smart Barrister Matching",
    description: "Instantly connect with the most suitable barrister based on expertise, availability, and case type",
    icon: <UserIcon />
  },
  {
    title: "Secure Document Sharing",
    description: "Upload, manage, and share sensitive files with bank-level security and full control",
    icon: <FileLockIcon />
  },
  {
    title: "Professional Profiles",
    description: "Showcase your expertise, experience, and achievements with a Jurii profile — your legal identity online, built for trust and collaboration.",
    icon: <IdCardIcon />
  },
  {
    title: "Instruction Tracking",
    description: "Monitor progress at every stage with real-time updates and status visibility",
    icon: <ListCheckIcon />
  },
  {
    title: "Centralized Collaboration",
    description: "Keep all case communication, messaging, and documents in one secure hub — no more scattered emails",
    icon: <MessageSquareIcon />
  },
  {
    title: "Scalable for Your Practice",
    description: "Whether you’re a solo solicitor or part of a growing firm, Jurii adapts to your workflow",
    icon: <LayersIcon />
  },
]
export default function SolicitorsHome() {
  return (
    <>
      <HeroSubpage
        title="Secure, efficient collaboration with trusted barristers"
        thumb="https://images.unsplash.com/photo-1733348137479-2e726d326d9b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        thumbWidth={540}
        thumbHeight={520}
        thumbAlt="Modal video thumbnail"
        video="/videos/video.mp4"
      >
        <p className="text-xl text-gray-400 mb-8">
          Jurii takes the stress out of finding and working with barristers.
          From smart matching and secure document sharing to built-in payments,
          Jurii helps solicitors streamline instructions and focus on client success.
        </p>

        <div className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
          <Button variant="default" size="lg" asChild>
            <Link href="#0">Start Your First Instruction</Link>
          </Button>
          <Button variant="secondary" size="lg" asChild>
            <Link href="#0">Book A Demo</Link>
          </Button>
        </div>
      </HeroSubpage>
      <FeaturesSection
        sectionTitle="Features for Solicitors"
        title="Built to simplify your instruction process"
        list={featuresList}
        thumb={"https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
        thumbAlt="solicitor-features"
        thumbWidth={1104}
        thumbHeight={384}
      >
        Jurii gives solicitors the tools to quickly find the right barrister, manage cases securely, and deliver better results for clients — all in one streamlined platform.
      </FeaturesSection>
      <HomeWhatWeDoSection />
      <HomeWhoItsForSection />
      <HomeHowItWorksSection />
      <HomeFeatures />
      <Cta />
    </>
  );
}
