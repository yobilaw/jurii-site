import type { Metadata } from "next"
import Link from "next/link"
import { CtaSectionPartial } from "@/components/partials/ctas/cta"
import { InfoSection1Partial } from "@/components/partials/info-section-1"
import { JoinWaitlistForm } from "@/components/partials/waitlist/join-waitlist-form"
import { Button } from "@/components/ui/button"
import sectionImg from "@/public/images/540px_logo_nodes.jpg"

export const metadata: Metadata = {
  title: "Join the Waitlist | Jurii",
  description:
    "Jurii is a modern legal collaboration platform currently available by invite only. Join the waitlist to register your interest and be notified when access becomes available.",

  applicationName: "Jurii",

  keywords: [
    "jurii waitlist",
    "legal collaboration platform",
    "lawtech early access",
    "legal professionals waitlist",
    "invite only lawtech",
    "jurii early access",
  ],

  authors: [{ name: "Jurii" }],
  creator: "Jurii",
  publisher: "Jurii",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Join the Jurii Waitlist",
    description:
      "Jurii is onboarding a small group of legal professionals. Join the waitlist to register your interest in a modern, secure legal collaboration platform.",
    url: "https://jurii.io/join-waitlist",
    siteName: "Jurii",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "https://jurii.io/og/home.png",
        width: 1200,
        height: 630,
        alt: "Jurii – Join the Waitlist",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Join the Jurii Waitlist",
    description:
      "Jurii is currently invite-only. Join the waitlist to register your interest and receive updates when access becomes available.",
    images: ["https://jurii.io/og/home.png"],
  },

  alternates: {
    canonical: "https://jurii.io/join-waitlist",
  },

  category: "lawtech",
}

export default function JoinWaitListPage() {
  return (
    <>
      <InfoSection1Partial
        title="Jurii is currently by invitation only"
        thumb={sectionImg}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
        thumbOpacity={100}
      >
        <p className="mb-6 text-muted-foreground max-w-lg">
          We’re onboarding a small group of legal professionals. Join the waitlist and we’ll contact
          you when access becomes available.
        </p>
        <JoinWaitlistForm />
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
