import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { CtaSectionPartial } from "@/components/partials/ctas/cta"
import Spotlight from "@/components/spotlight"
import { Button } from "@/components/ui/button"
import HeroImage from "@/public/images/about-hero.jpg"
import IntroImage from "@/public/images/stock/istockphoto-1363105030.jpg"

export const metadata: Metadata = {
  title: "About Jurii | Building Modern Legal Collaboration Infrastructure",
  description:
    "Learn about Jurii’s mission to modernise legal collaboration through secure, scalable infrastructure that connects legal professionals within a trusted ecosystem.",

  applicationName: "Jurii",

  keywords: [
    "about jurii",
    "legal collaboration platform",
    "lawtech infrastructure",
    "modern legal technology",
    "secure legal workflows",
    "legal professional network",
    "jurii platform",
  ],

  authors: [{ name: "Jurii" }],
  creator: "Jurii",
  publisher: "Jurii",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "About Jurii | Modern Legal Collaboration Infrastructure",
    description:
      "Jurii is building the infrastructure that enables secure, efficient collaboration across the legal profession.",
    url: "https://jurii.io/about",
    siteName: "Jurii",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "https://jurii.io/og/about.png",
        width: 1200,
        height: 630,
        alt: "About Jurii – Modern Legal Collaboration Infrastructure",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "About Jurii | Modern Legal Collaboration Infrastructure",
    description:
      "Discover Jurii’s vision for secure, scalable legal collaboration built for modern practice.",
    images: ["https://jurii.io/og/about.png"],
  },

  alternates: {
    canonical: "https://jurii.io/about",
  },

  category: "lawtech",
}

export default function SolicitorsHome() {
  return (
    <main className="-mt-20 -z-2">
      <section className="relative">
        {/* Dark background */}
        <div
          className="absolute inset-0 bg-neutral pointer-events-none -z-10 mb-48 lg:mb-0 lg:h-120"
          aria-hidden="true"
        >
          <div className="w-full h-full" data-aos="fade">
            <Image
              className="opacity-10 w-full h-full object-cover"
              src={HeroImage}
              width="1440"
              height="497"
              alt="Hero"
            />
          </div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-0">
          <div className="pt-32 md:pt-40">
            {/* Section header */}
            <div className="max-w-3xl mx-auto text-center pb-16">
              <h1 className="text-4xl font-semibold md:pb-5 md:text-5xl">
                Law. Just, Differently.
              </h1>
            </div>

            {/* Hero image */}
            <div
              className="flex justify-center items-center"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <Image
                className="mx-auto"
                src={IntroImage}
                width="1024"
                height="576"
                alt="About intro"
              />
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
              <div
                className={`relative z-20 h-full overflow-hidden rounded-[inherit] bg-primary after:absolute after:inset-0 after:bg-linear-to-br after:from-gray-500/30 after:via-gray-800/15 after:to-gray-500/30`}
              >
                <div className="px-0 py-8">
                  <ul className="flex text-accent">
                    <li className="relative w-1/3 px-1 text-center after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:translate-x-px after:w-0.5 after:h-16 after:bg-foreground after:hidden sm:after:block last:after:hidden">
                      <div className="text-3xl md:text-5xl font-bold mb-2">75K</div>
                      <div className="text-xs sm:text-sm md:text-base font-medium">
                        Paying Customers
                      </div>
                    </li>
                    <li className="relative w-1/3 px-1 text-center after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:translate-x-px after:w-0.5 after:h-16 after:bg-foreground after:hidden sm:after:block last:after:hidden">
                      <div className="text-3xl md:text-5xl font-bold mb-2">$902B</div>
                      <div className="text-xs sm:text-sm md:text-base font-medium">
                        Global Market Size
                      </div>
                    </li>
                    <li className="relative w-1/3 px-1 text-center after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:translate-x-px after:w-0.5 after:h-16 after:bg-foreground after:hidden sm:after:block last:after:hidden">
                      <div className="text-3xl md:text-5xl font-bold mb-2">140</div>
                      <div className="text-xs sm:text-sm md:text-base font-medium">
                        Team Members
                      </div>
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
                  Jurii began with a simple conviction: technology should serve as a bridge to
                  improve access to justice and strengthen the practice of law. In working closely
                  with legal professionals, we saw how the global system often left clients
                  uncertain and practitioners constrained. We set out to create something better
                </p>
                <p className="mb-8 text-justify">
                  Our first step was to design a platform that allowed companies to connect with law
                  firms, and law firms to collaborate with one another more efficiently. From the
                  outset, trust and security were central. Jurii’s smart contract approach links
                  agreements and payments together, giving both sides the assurance that their
                  commitments will be respected
                </p>
                <p className="mb-8 text-justify">
                  As we grow, we continue to refine and extend the platform. Emerging technologies,
                  from intelligent search to machine learning, are applied not for novelty, but for
                  clarity and efficiency. Our ambition is to make Jurii an integral part of
                  professional workflow: a trusted infrastructure for collaboration across borders
                </p>
                <p className="mb-8 text-justify">
                  We invite you to be part of this work. Jurii does not compete with the profession;
                  it exists to support it. Our role is to expand opportunity, strengthen trust, and
                  open a global market for legal practice.
                </p>
                <p className="mb-8 font-bold">The Jurii Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="pb-12 md:pb-20">
            <div className="max-w-3xl mx-auto">
              <div className="text-lg text-foreground">
                <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
                <p className="mb-8 text-justify">
                  Jurii exists to strengthen the foundations of legal practice. By combining
                  technology with trust, we create a secure space where lawyers, firms, and clients
                  can work together across borders. Our mission is simple: to make collaboration
                  clearer, justice more accessible, and opportunity truly global.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="pb-12 md:pb-20">
            <div className="max-w-3xl mx-auto">
              <div className="text-lg text-foreground">
                <h2 className="text-3xl font-semibold mb-4">Looking Ahead</h2>
                <p className="mb-8 text-justify">
                  Jurii is more than a platform. It is a commitment to reshaping the way the legal
                  profession connects, collaborates, and grows. As we expand, our focus remains
                  clear: to build trust, to strengthen access to justice, and to create an open
                  global market for legal practice.
                </p>
                <p className="mb-8 text-justify">
                  We invite lawyers, firms, and clients to join us in this work, not as competitors,
                  but as partners in building a more connected and accountable profession.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaSectionPartial>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="pb-8 text-3xl font-semibold text-background md:text-4xl"
            data-aos="fade-up"
          >
            Redefining law, together
          </h2>
          <p className="pb-8 text-background px-4">
            We welcome conversations with people who share our vision for the future of legal
            practice. Jurii is growing, and we are looking for talent across the world to help us
            build and strengthen this work
          </p>
          <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div data-aos="fade-up" data-aos-delay={400}>
              <Button variant={"secondary"} size={"lg"} className="w-full sm:w-auto" asChild>
                <Link href="#0">
                  <span className="relative inline-flex items-center">See Open Positions</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CtaSectionPartial>
    </main>
  )
}
