import {
  FileLockIcon,
  IdCardIcon,
  LayersIcon,
  ListCheckIcon,
  MessageSquareIcon,
  UserIcon,
} from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { CtaSectionPartial } from "@/components/partials/ctas/cta"
import { type FaqListItem, FaqSectionPartial } from "@/components/partials/faq-section"
import { type FeatureListItem, FeaturesSection } from "@/components/partials/features"
import { FourStepsPartial } from "@/components/partials/four-steps"
import HeroSubpage from "@/components/partials/hero/hero-subpage"
import { InfoSection1Partial } from "@/components/partials/info-section-1"
import { Button } from "@/components/ui/button"
import solicitor from "@/public/images/stock/istockphoto-522736230-540px.jpg"
import solutionSectionImg from "@/public/images/stock/istockphoto-1067351778-540px.jpg"
import featureSectionImg from "@/public/images/stock/istockphoto-1340018562.jpg"
import painSectionImg from "@/public/images/stock/istockphoto-2193516061-540px.jpg"

export const metadata: Metadata = {
  title: "Solicitors | Jurii",
  description:
    "Jurii enables solicitors to instruct, collaborate, and manage legal work efficiently through a secure, modern legal collaboration platform.",

  applicationName: "Jurii",

  keywords: [
    "solicitors",
    "legal collaboration platform",
    "lawtech for solicitors",
    "instructing barristers",
    "legal workflow software",
    "secure legal communication",
    "jurii solicitors",
  ],

  authors: [{ name: "Jurii" }],
  creator: "Jurii",
  publisher: "Jurii",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Solicitors | Jurii",
    description:
      "A modern platform designed to help solicitors instruct, collaborate, and deliver legal work with confidence.",
    url: "https://jurii.io/solicitors",
    siteName: "Jurii",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "https://jurii.io/og/home.png",
        width: 1200,
        height: 630,
        alt: "Jurii for Solicitors – Modern Legal Collaboration",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Solicitors | Jurii",
    description:
      "Jurii provides solicitors with secure infrastructure for modern legal collaboration and instruction management.",
    images: ["https://jurii.io/og/home.png"],
  },

  alternates: {
    canonical: "https://jurii.io/solicitors",
  },

  category: "lawtech",
}

const featuresList: FeatureListItem[] = [
  {
    title: "Smart Barrister Matching",
    description:
      "Connect with the barrister best suited to each case, aligned by expertise, availability, and subject matter",
    icon: <UserIcon />,
  },
  {
    title: "Secure Document Sharing",
    description:
      "Upload, manage, and share sensitive files within a framework designed for confidentiality and control",
    icon: <FileLockIcon />,
  },
  {
    title: "Professional Profiles",
    description:
      "Present your expertise, experience, and achievements through a Jurii profile — your trusted legal identity for collaboration",
    icon: <IdCardIcon />,
  },
  {
    title: "Instruction Tracking",
    description:
      "Monitor progress at every stage with real-time updates and transparent visibility",
    icon: <ListCheckIcon />,
  },
  {
    title: "Centralized Collaboration",
    description:
      "Keep all communication, messaging, and documents within one secure hub, ensuring clarity and order in every case",
    icon: <MessageSquareIcon />,
  },
  {
    title: "Scalable for Your Practice",
    description:
      "Whether a sole practitioner or part of a growing firm, Jurii adapts to the scale and rhythm of your work.",
    icon: <LayersIcon />,
  },
]

const painTabs = [
  {
    title: "The Search for Counsel",
    description:
      "Relying on personal contacts or informal networks consumes time and offers no guarantee of fit",
  },
  {
    title: "Fragmented Workflows",
    description:
      "Emails, scattered documents, and phone calls make collaboration cumbersome and prone to error",
  },
  {
    title: "Limited Visibility",
    description:
      "Once an instruction is sent, progress is difficult to track, leaving both solicitors and clients without clarity",
  },
]

const solutionTabs = [
  {
    title: "Intelligent Barrister Matching",
    description:
      "Connect with counsel whose expertise, availability, and case profile align with the instruction",
  },
  {
    title: "Streamlined Collaboration",
    description:
      "Replace fragmented emails and phone calls with secure, centralised messaging and document exchange",
  },
  {
    title: "Instruction Visibility",
    description:
      "Follow every stage of the instruction with real-time updates, giving both solicitors and clients confidence throughout",
  },
]

const howItWorkCards = [
  {
    title: "Submit Your Instruction",
    description:
      "Create and send an instruction through Jurii. Share case details and upload documents securely in one place",
  },
  {
    title: "Match with the Right Barrister",
    description:
      "Jurii’s intelligent system identifies and connects you with the barrister best suited to the case, based on expertise and availability",
  },
  {
    title: "Collaborate Securely",
    description:
      "Communicate, exchange documents, and track progress through a centralised platform, with full visibility at every stage",
  },
  {
    title: "Deliver with Confidence",
    description:
      "Receive work securely, manage payments with assurance, and provide clients with outcomes grounded in clarity and accountability.",
  },
]

const faqList: FaqListItem[] = [
  {
    question: "What types of cases can I use Jurii for?",
    answer:
      "Jurii supports a wide range of instructions ranging from commercial disputes and family matters to criminal cases. The matching system identifies barristers whose expertise is suited to the specific requirements of each case.",
  },
  {
    question: "How quickly can I find a barrister?",
    answer:
      "Recommendations are provided within minutes of submitting an instruction, reducing the delays of traditional referral processes",
  },
  {
    question: "Can I track the progress of my instruction?",
    answer:
      "Yes. Each instruction includes real-time tracking so you can monitor status, next steps, and deadlines at any stage.",
  },
  {
    question: "Is my client’s data secure?",
    answer:
      "All documents and communications are encrypted and safeguarded within a secure framework, giving both solicitors and clients confidence in confidentiality",
  },
  {
    question: "How are payments handled?",
    answer:
      "Jurii manages payments through an escrow system. Funds are released only when the work is completed, protecting both solicitor and barrister.",
  },
  {
    question: "Can I invite my whole firm to use Jurii?",
    answer: "Yes. Jurii is designed to scale, whether for a sole practitioner or a larger firm",
  },
]

export default function SolicitorsHome() {
  return (
    <>
      <HeroSubpage
        title="Secure, efficient collaboration with trusted barristers"
        thumb={solicitor}
        thumbWidth={540}
        thumbHeight={520}
        thumbAlt="Modal video thumbnail"
      >
        <p className="text-xl text-gray-400 mb-8">
          Jurii removes the uncertainty from finding and working with barristers. With intelligent
          matching, secure document exchange, and integrated payments, the platform allows
          solicitors to manage instructions with clarity and deliver the best outcomes for their
          clients. At the same time, it preserves the values of trust, accountability, and
          professionalism that define legal practice.
        </p>

        <div className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
          <Button variant="default" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="/join-waitlist">Start Your First Instruction</Link>
          </Button>
          <Button variant="secondary" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">Request a Demo</Link>
          </Button>
        </div>
      </HeroSubpage>
      <InfoSection1Partial
        sectionTitle="Pains"
        title="The Challenges Solicitors Face"
        thumb={painSectionImg}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
        switchOrder={true}
      >
        <p className="text-foreground pb-4">
          For solicitors, every instruction carries pressure: time, accuracy, and client
          expectation. Yet the process of finding the right barrister and managing collaboration
          often creates delays and uncertainty
        </p>

        {/* Buttons */}
        <div className="space-y-4 md:space-y-2">
          {painTabs.map((tab, index) => (
            <div key={index} className="-mx-2 flex gap-2 p-2 text-left">
              <span>
                <span className="font-semibold text-primary">{tab.title}</span>
                <span className=""> - </span>
                <span className="">{tab.description}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="pt-6">
          <p className="mb-4">
            “Before Jurii, hours were lost to chasing updates. Now I have full visibility and more
            time for my clients”
          </p>
          <div className="flex items-center gap-3 italic">
            <div className="text-sm font-medium text-muted-foreground">
              <span>Adam</span>
              <span className=""> - </span>
              <a className="text-muted-foreground transition-colors hover:text-primary" href="#0">
                Early Access Solicitor
              </a>
            </div>
          </div>
        </div>
      </InfoSection1Partial>

      <InfoSection1Partial
        sectionTitle="Solution"
        title="How Jurii Helps Solicitors"
        thumb={solutionSectionImg}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
      >
        <p className="text-foreground pb-4">
          Jurii was created to remove the bottlenecks in solicitor–barrister collaboration. From
          identifying the right counsel to managing instructions securely, the platform brings the
          entire process into one clear, reliable system
        </p>

        {/* Buttons */}
        <div className="space-y-4 md:space-y-2">
          {solutionTabs.map((tab, index) => (
            <div key={index} className="-mx-2 flex gap-2 p-2 text-left">
              <span>
                <span className="font-semibold text-primary">{tab.title}</span>
                <span className=""> - </span>
                <span className="">{tab.description}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="pt-6">
          <p className="mb-4">
            “Jurii has transformed the way I manage instructions. Hours once lost to administration
            are regained, and I always know exactly where my cases stand”
          </p>
          <div className="flex items-center gap-3">
            <div className="text-sm font-medium text-muted-foreground">
              <span>Sarah</span>
              <span className=""> - </span>
              <a className="text-muted-foreground transition-colors hover:text-primary" href="#0">
                Early Access Solicitor
              </a>
            </div>
          </div>
        </div>
      </InfoSection1Partial>

      <FourStepsPartial
        sectionTitle="How It Works for Solicitors"
        title="From instruction to results — everything simplified."
        list={howItWorkCards}
      >
        <p className="text-lg">
          From instruction to outcome , Jurii brings the process into one secure, reliable system.
          By simplifying administration and enhancing visibility, the platform allows solicitors to
          keep their focus where it belongs: on their clients
        </p>
      </FourStepsPartial>

      <FeaturesSection
        sectionTitle="Features for Solicitors"
        title="Built to simplify your instruction process"
        list={featuresList}
        thumb={featureSectionImg}
        thumbAlt="solicitor-features"
      >
        Jurii provides solicitors with a single, secure ecosystem to identify the right barrister,
        manage cases with clarity, and deliver stronger outcomes for clients.
      </FeaturesSection>
      <FaqSectionPartial
        sectionTitle="FAQs"
        title="Frequently Asked Questions (Solicitors)"
        list={faqList}
      >
        We recognise that adopting new technology raises important questions. Jurii has been
        designed to be simple, transparent, and aligned with the way solicitors work. From security
        and payments to case tracking and firm-wide access, here are answers to the questions most
        often asked
      </FaqSectionPartial>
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
                  <span className="relative inline-flex items-center">
                    Start Your First Instruction
                  </span>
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
