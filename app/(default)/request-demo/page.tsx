import type { Metadata } from "next"
import Link from "next/link"
import { CtaSectionPartial } from "@/components/partials/ctas/cta"
import { InfoSection1Partial } from "@/components/partials/info-section-1"
import { RequestDemoForm } from "@/components/partials/request-demo/request-femo-form"
import { Button } from "@/components/ui/button"
import sectionImg from "@/public/images/540px_logo_nodes.jpg"

export const metadata: Metadata = {
  title: "Request a Demo | Jurii",
  description:
    "Request a demo of Jurii, a modern legal collaboration platform. Demos are offered to a limited number of legal professionals during early access.",

  applicationName: "Jurii",

  keywords: [
    "jurii demo",
    "request a demo lawtech",
    "legal collaboration platform demo",
    "lawtech for solicitors",
    "lawtech for barristers",
    "legal workflow software demo",
  ],

  authors: [{ name: "Jurii" }],
  creator: "Jurii",
  publisher: "Jurii",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Request a Demo | Jurii",
    description:
      "Jurii offers demos to a limited number of legal professionals during early access. Request a demo to explore modern legal collaboration.",
    url: "https://jurii.io/request-demo",
    siteName: "Jurii",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "https://jurii.io/og/home.png",
        width: 1200,
        height: 630,
        alt: "Jurii – Request a Demo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Request a Demo | Jurii",
    description:
      "Request a demo of Jurii, a secure legal collaboration platform currently available by early access.",
    images: ["https://jurii.io/og/home.png"],
  },

  alternates: {
    canonical: "https://jurii.io/request-demo",
  },

  category: "lawtech",
}

export default function RequestDemoPage() {
  return (
    <>
      <InfoSection1Partial
        title="Request a demo"
        thumb={sectionImg}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
        thumbOpacity={100}
      >
        <p className="mb-6 text-muted-foreground max-w-lg">
          Jurii is currently in early access. Demos are offered to a limited number of legal
          professionals. Submit your details and we’ll be in touch if a demo is available.
        </p>
        <RequestDemoForm />
      </InfoSection1Partial>
      <CtaSectionPartial>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="pb-8 text-3xl font-semibold text-background md:text-4xl"
            data-aos="fade-up"
          >
            Ready to simplify your instructions?
          </h2>
          <p className="pb-8 text-background px-4">
            Jurii gives solicitors a single, secure system to find the right barrister, manage cases
            with clarity, and deliver stronger outcomes for clients. Start your first instruction
            today
          </p>
          <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div data-aos="fade-up" data-aos-delay={400}>
              <Button variant={"secondary"} size={"lg"} className="w-full sm:w-auto" asChild>
                <Link href="/join-waitlist">
                  <span className="relative inline-flex items-center">Join Waiting List</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CtaSectionPartial>
    </>
  )
}
