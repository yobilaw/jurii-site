import HeroSubpage from "@/components/partials/hero/hero-subpage";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Link from "next/link";
import { FeatureListItem, FeaturesSection } from "@/components/partials/features";
import { Dot, FileLockIcon, IdCardIcon, LayersIcon, ListCheckIcon, MessageSquareIcon, UserIcon } from "lucide-react";
import { InfoSection1Partial } from "@/components/partials/info-section-1";
import { FourStepsPartial } from "@/components/partials/four-steps";
import { FaqListItem, FaqSectionPartial } from "@/components/partials/faq-section";
import { CtaSectionPartial } from "@/components/partials/ctas/cta";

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

const painTabs = [
  {
    title: "Finding the Right Barrister",
    description:
      "Searching through contacts or relying on word of mouth wastes valuable time",
  },
  {
    title: "Manual, Time-Consuming Workflows",
    description:
      "Endless emails, scattered documents, and phone calls make collaboration inefficient",
  },
  {
    title: "Lack of Visibility",
    description:
      "Once an instruction is sent, tracking progress becomes difficult, leaving both solicitors and clients in the dark",
  },
];

const solutionTabs = [
  {
    title: "Smart Barrister Matching",
    description:
      "Instantly connect with the right barrister based on expertise, availability, and case type",
  },
  {
    title: "Streamlined Collaboration",
    description:
      "Replace endless emails and phone calls with secure, centralized messaging and document sharing",
  },
  {
    title: "Full Instruction Visibility",
    description:
      "Track every stage of the instruction with real-time updates, giving you and your clients peace of mind",
  },
];

const howItWorkCards = [
  {
    title: "Submit Your Instruction",
    description: "Easily create and send an instruction through Jurii. Share case details and upload documents securely, all in one place.",
  },
  {
    title: "Get Matched with Barrister",
    description: "Our smart matching system connects you instantly with the barrister best suited to your case, based on expertise and availability.",
  },
  {
    title: "Collaborate Securely",
    description: "Work with your barrister in a centralized hub. Share updates, manage documents, and track progress with full visibility at every stage.",
  },
  {
    title: "Deliver Results with Confidence",
    description: "Receive work securely, manage payments through Jurii, and deliver better outcomes for your clients with less admin stress.",
  },
]


const faqList: FaqListItem[] = [
  {
    question: "What types of cases can I use Jurii for?",
    answer: "Jurii supports a wide range of instructions — from commercial disputes and family matters to criminal cases. Our smart matching system helps connect you with the right barrister for your specific needs.",
  },
  {
    question: "How quickly can I find a barrister?",
    answer: "With Jurii’s intelligent matching, you can receive recommendations within minutes of submitting your instruction. No more waiting days for referrals.",
  },
  {
    question: "Can I track the progress of my instruction?",
    answer: "Yes. Every instruction comes with real-time tracking so you always know the current status, next steps, and deadlines.",
  },
  {
    question: "Is my client’s data secure?",
    answer: "Absolutely. All documents and communications are encrypted with bank-level security, giving you and your clients complete peace of mind.",
  },
  {
    question: "How are payments handled?",
    answer: "Jurii manages payments through a secure escrow system. Funds are released only once the work is completed, protecting both you and your barrister.",
  },
  {
    question: "Can I invite my whole firm to use Jurii?",
    answer: "Yes. Whether you’re a solo practitioner or part of a larger firm, Jurii is designed to scale with your practice.",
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
          <Button variant="default" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">Start Your First Instruction</Link>
          </Button>
          <Button variant="secondary" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">Book A Demo</Link>
          </Button>
        </div>
      </HeroSubpage>
      <InfoSection1Partial
        sectionTitle="Pains"
        title="The Challenges Solicitors Face"
        thumb={"https://images.unsplash.com/photo-1622743630729-8af8d81f197d?q=80&w=1048&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
        switchOrder={true}
      >
        <p className="text-foreground pb-4">
          For solicitors, every instruction comes with pressure: time, accuracy, and client expectations.
          Yet the process of finding the right barrister and managing collaboration often slows everything down.
        </p>

        {/* Buttons */}
        <div className="space-y-2">
          <div>
            {painTabs.map((tab, index) => (
              <div
                className='-mx-2 flex gap-2 p-2 text-left'
              >
                <Dot className="" size={32} />
                <span>
                  <span className="font-semibold text-primary">
                    {tab.title}
                  </span>
                  <span className=""> - </span>
                  <span className="">
                    {tab.description}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="pt-4">
          <p className="mb-4">
            “Before Jurii, I spent hours chasing updates and coordinating with barristers. Now, I have full visibility and more time for my clients.”
          </p>
          <div className="flex items-center gap-3">
            <div className="text-sm font-medium text-muted-foreground">
              <span className=""> - </span>
              <a
                className="text-muted-foreground transition-colors hover:text-primary"
                href="#0"
              >
                Early Access Solicitor
              </a>
            </div>
          </div>
        </div>
      </InfoSection1Partial>

      <InfoSection1Partial
        sectionTitle="Solution"
        title="How Jurii Helps Solicitors"
        thumb={"https://images.unsplash.com/photo-1622743630729-8af8d81f197d?q=80&w=1048&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
      >
        <p className="text-foreground pb-4">
          Jurii was built to remove the bottlenecks in solicitor–barrister collaboration.
          From finding the right barrister to managing instructions securely, everything is simplified and streamlined in one platform.
        </p>

        {/* Buttons */}
        <div className="space-y-2">
          <div>
            {solutionTabs.map((tab, index) => (
              <div
                className='-mx-2 flex gap-2 p-2 text-left'
              >
                <Dot className="" size={32} />
                <span>
                  <span className="font-semibold text-primary">
                    {tab.title}
                  </span>
                  <span className=""> - </span>
                  <span className="">
                    {tab.description}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="pt-4">
          <p className="mb-4">
            “Jurii has completely changed the way I manage instructions. I save hours on admin and always know exactly where my cases stand.”
          </p>
          <div className="flex items-center gap-3">
            <div className="text-sm font-medium text-muted-foreground">
              <span className=""> - </span>
              <a
                className="text-muted-foreground transition-colors hover:text-primary"
                href="#0"
              >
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
          Jurii takes the hassle out of managing instructions.
          From creating a case to receiving results, everything is streamlined in one secure platform.
          Save hours of admin and keep your focus where it matters — on your clients.
        </p>
      </FourStepsPartial>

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
      <FaqSectionPartial
        sectionTitle="FAQs"
        title="Frequently Asked Questions (Solicitors)"
        list={faqList}
      >
        We know solicitors often have questions when adopting new technology.
        That’s why we’ve made Jurii simple, transparent, and tailored to the way you work.
        From security and payments to case tracking and firm-wide access, here are answers to the most common questions solicitors ask before getting started.
      </FaqSectionPartial>
      <CtaSectionPartial>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="pb-8 text-3xl font-semibold text-background md:text-4xl" data-aos="fade-up">
            Ready to simplify your instructions?
          </h2>
          <p className="pb-8 text-background ">
            Jurii makes it effortless to connect with the right barrister, manage your cases, and deliver results faster. Start your first instruction today and see the difference.
          </p>
          <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div data-aos="fade-up" data-aos-delay={400}>
              <Button variant={'secondary'} size={'lg'} className="w-full sm:w-auto" asChild>
                <Link href="#0">
                  <span className="relative inline-flex items-center">
                    Start Your First Instruction
                  </span>
                </Link>
              </Button>
            </div>
            <div data-aos="fade-up" data-aos-delay={600}>
              <Button variant={'outline'} size={'lg'} className="text-background w-full sm:w-auto" asChild>
                <Link href="#0">
                  <span className="relative inline-flex items-center">
                    Book A Demo
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CtaSectionPartial>
    </>
  );
}
