import HeroSubpage from "@/components/partials/hero/hero-subpage";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Link from "next/link";
import { FeatureListItem, FeaturesSection } from "@/components/partials/features";
import { FileLockIcon, IdCardIcon, LayersIcon, ListCheckIcon, MessageSquareIcon, UserIcon } from "lucide-react";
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
    description: "Connect with the barrister best suited to each case, aligned by expertise, availability, and subject matter",
    icon: <UserIcon />
  },
  {
    title: "Secure Document Sharing",
    description: "Upload, manage, and share sensitive files within a framework designed for confidentiality and control",
    icon: <FileLockIcon />
  },
  {
    title: "Professional Profiles",
    description: "Present your expertise, experience, and achievements through a Jurii profile — your trusted legal identity for collaboration",
    icon: <IdCardIcon />
  },
  {
    title: "Instruction Tracking",
    description: "Monitor progress at every stage with real-time updates and transparent visibility",
    icon: <ListCheckIcon />
  },
  {
    title: "Centralized Collaboration",
    description: "Keep all communication, messaging, and documents within one secure hub, ensuring clarity and order in every case",
    icon: <MessageSquareIcon />
  },
  {
    title: "Scalable for Your Practice",
    description: "Whether a sole practitioner or part of a growing firm, Jurii adapts to the scale and rhythm of your work.",
    icon: <LayersIcon />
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
];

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
];

const howItWorkCards = [
  {
    title: "Submit Your Instruction",
    description: "Create and send an instruction through Jurii. Share case details and upload documents securely in one place",
  },
  {
    title: "Match with the Right Barrister",
    description: "Jurii’s intelligent system identifies and connects you with the barrister best suited to the case, based on expertise and availability",
  },
  {
    title: "Collaborate Securely",
    description: "Communicate, exchange documents, and track progress through a centralised platform, with full visibility at every stage",
  },
  {
    title: "Deliver with Confidence",
    description: "Receive work securely, manage payments with assurance, and provide clients with outcomes grounded in clarity and accountability.",
  },
]


const faqList: FaqListItem[] = [
  {
    question: "What types of cases can I use Jurii for?",
    answer: "Jurii supports a wide range of instructions ranging from commercial disputes and family matters to criminal cases. The matching system identifies barristers whose expertise is suited to the specific requirements of each case.",
  },
  {
    question: "How quickly can I find a barrister?",
    answer: "Recommendations are provided within minutes of submitting an instruction, reducing the delays of traditional referral processes",
  },
  {
    question: "Can I track the progress of my instruction?",
    answer: "Yes. Each instruction includes real-time tracking so you can monitor status, next steps, and deadlines at any stage.",
  },
  {
    question: "Is my client’s data secure?",
    answer: "All documents and communications are encrypted and safeguarded within a secure framework, giving both solicitors and clients confidence in confidentiality",
  },
  {
    question: "How are payments handled?",
    answer: "Jurii manages payments through an escrow system. Funds are released only when the work is completed, protecting both solicitor and barrister.",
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
        thumb="https://images.unsplash.com/photo-1733348137479-2e726d326d9b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        thumbWidth={540}
        thumbHeight={520}
        thumbAlt="Modal video thumbnail"
        video="/videos/video.mp4"
      >
        <p className="text-xl text-gray-400 mb-8">
          Jurii removes the uncertainty from finding and working with barristers. With intelligent matching, secure document exchange, and integrated payments, the platform allows solicitors to manage instructions with clarity and deliver the best outcomes for their clients. At the same time, it preserves the values of trust, accountability, and professionalism that define legal practice.

        </p>

        <div className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
          <Button variant="default" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">Start Your First Instruction</Link>
          </Button>
          <Button variant="secondary" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">Request a Demo</Link>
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
          For solicitors, every instruction carries pressure: time, accuracy, and client expectation. Yet the process of finding the right barrister and managing collaboration often creates delays and uncertainty
        </p>

        {/* Buttons */}
        <div className="space-y-2">
          <div>
            {painTabs.map((tab, index) => (
              <div
                className='-mx-2 flex gap-2 p-2 text-left'
              >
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
            “Before Jurii, hours were lost to chasing updates. Now I have full visibility and more time for my clients”
          </p>
          <div className="flex items-center gap-3 italic">
            <div className="text-sm font-medium text-muted-foreground">
              <span>Adam</span>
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
          Jurii was created to remove the bottlenecks in solicitor–barrister collaboration. From identifying the right counsel to managing instructions securely, the platform brings the entire process into one clear, reliable system
        </p>

        {/* Buttons */}
        <div className="space-y-2">
          <div>
            {solutionTabs.map((tab, index) => (
              <div
                className='-mx-2 flex gap-2 p-2 text-left'
              >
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
            “Jurii has transformed the way I manage instructions. Hours once lost to administration are regained, and I always know exactly where my cases stand”
          </p>
          <div className="flex items-center gap-3">
            <div className="text-sm font-medium text-muted-foreground">
              <span>Sarah</span>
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
          From instruction to outcome , Jurii brings the process into one secure, reliable system.
          By simplifying administration and enhancing visibility, the platform allows solicitors to keep their focus where it belongs: on their clients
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
        Jurii provides solicitors with a single, secure ecosystem to identify the right barrister, manage cases with clarity, and deliver stronger outcomes for clients.
      </FeaturesSection>
      <FaqSectionPartial
        sectionTitle="FAQs"
        title="Frequently Asked Questions (Solicitors)"
        list={faqList}
      >
        We recognise that adopting new technology raises important questions. Jurii has been designed to be simple, transparent, and aligned with the way solicitors work. From security and payments to case tracking and firm-wide access, here are answers to the questions most often asked
      </FaqSectionPartial>
      <CtaSectionPartial>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="pb-8 text-3xl font-semibold text-background md:text-4xl" data-aos="fade-up">
            Ready to simplify your instructions?
          </h2>
          <p className="pb-8 text-background ">
            Jurii gives solicitors a single, secure system to find the right barrister, manage cases with clarity, and deliver stronger outcomes for clients. Start your first instruction today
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
                    Request a Demo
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
