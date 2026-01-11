import type { Metadata } from "next"
import Link from "next/link"
import HomeFeatures from "@/components/home/features"
import HeroHome from "@/components/home/hero"
import HomeHowItWorksSection from "@/components/home/how-it-works"
import HomeWhatWeDoSection from "@/components/home/what-we-do"
import HomeWhoItsForSection from "@/components/home/who-its-for"
import { CtaSectionPartial } from "@/components/partials/ctas/cta"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Jurii | Modern Legal Collaboration Platform",
  description:
    "Jurii is a secure legal collaboration platform that enables solicitors and barristers to connect, instruct, and work together efficiently across jurisdictions.",

  applicationName: "Jurii",

  keywords: [
    "legal collaboration platform",
    "lawtech",
    "solicitor barrister collaboration",
    "legal instructions platform",
    "secure legal communication",
    "legal workflow software",
    "legal case collaboration",
    "legal marketplace infrastructure",
    "jurii",
  ],

  authors: [{ name: "Jurii" }],
  creator: "Jurii",
  publisher: "Jurii",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Jurii | Modern Legal Collaboration Platform",
    description:
      "A modern platform for secure legal collaboration, enabling professionals to connect, instruct, and deliver legal work with confidence.",
    url: "https://jurii.io",
    siteName: "Jurii",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "https://jurii.io/og/home.png",
        width: 1200,
        height: 630,
        alt: "Jurii – Modern Legal Collaboration Platform",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Jurii | Modern Legal Collaboration Platform",
    description:
      "Jurii is a secure platform for modern legal collaboration, built to streamline instructions and professional workflows.",
    images: ["https://jurii.io/og/home.png"],
  },

  alternates: {
    canonical: "https://jurii.io/",
  },

  category: "lawtech",
}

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
          <h2
            className="pb-8 text-3xl font-semibold text-background md:text-4xl"
            data-aos="fade-up"
          >
            Transform the way you practice law
          </h2>
          <p className="pb-8 text-background ">Begin your journey with Jurii</p>
          <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div data-aos="fade-up" data-aos-delay={400}>
              <Button variant={"secondary"} className="w-full sm:w-auto" size={"lg"} asChild>
                <Link href={"/join-waitlist"} className="cursor-pointer">
                  <span className="relative inline-flex items-center">Get Started</span>
                </Link>
              </Button>
            </div>
            <div data-aos="fade-up" data-aos-delay={600}>
              <Button
                variant={"secondary"}
                size={"lg"}
                className="bg-accent w-full sm:w-auto"
                asChild
              >
                <Link href="/request-demo">
                  <span className="relative inline-flex items-center">Request a Demo</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CtaSectionPartial>
    </>
  )
}
