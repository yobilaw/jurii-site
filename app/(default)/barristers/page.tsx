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
  title: "Barrister",
  description: "Page description",
};

const featuresList: FeatureListItem[] = [
  {
    title: "Verified Instructions",
    description: "Receive complete and consistent briefs from trusted solicitors, reducing uncertainty and saving time.",
    icon: <UserIcon />
  },
  {
    title: "Secure Document Exchange",
    description: "Upload, manage, and share sensitive files within a system built for confidentiality and control",
    icon: <FileLockIcon />
  },
  {
    title: "Professional Profiles",
    description: "Create a Jurii profile that presents your expertise and experience, making it easier for solicitors to find and instruct you",
    icon: <IdCardIcon />
  },
  {
    title: "Transparent Tracking",
    description: "Monitor each instruction with real-time updates, ensuring clear visibility of progress and next steps",
    icon: <ListCheckIcon />
  },
  {
    title: "Centralised Collaboration",
    description: "Communicate and exchange documents with solicitors in one secure hub, maintaining order and accountability",
    icon: <MessageSquareIcon />
  },
  {
    title: "Scalable for Practice",
    description: "Whether practising independently or within chambers, Jurii adapts to the scale and rhythm of your work",
    icon: <LayersIcon />
  },
]

const painTabs = [
  {
    title: "Unclear Instructions",
    description:
      "Briefs frequently arrive incomplete or inconsistent, forcing additional exchanges before work can begin",
  },
  {
    title: "Dependence on Referrals",
    description:
      "Relying on word of mouth or narrow networks limits opportunity and slows professional growth",
  },
  {
    title: "Uncertain Payments",
    description:
      "Chasing invoices and waiting on delayed transfers makes financial planning difficult and unpredictable",
  },
];

const solutionTabs = [
  {
    title: "Verified Instructions",
    description:
      "Receive complete, reliable briefs from trusted solicitors, saving time and reducing uncertainty",
  },
  {
    title: "Showcase Your Expertise",
    description:
      "Build a professional profile that highlights your skills and experience, helping solicitors find you for the right cases",
  },
  {
    title: "Secure Payments",
    description:
      "Get paid on time through Jurii’s escrow system, with full transparency and peace of mind",
  },
];

const howItWorkCards = [
  {
    title: "Receive Verified Instructions",
    description: "Complete, consistent briefs arrive from trusted solicitors, matched to your expertise and availability",
  },
  {
    title: "Review and Accept Work",
    description: "Examine the details of each instruction and accept the matters that align with your practice",
  },
  {
    title: "Collaborate in One Hub",
    description: "Communicate and exchange documents securely in a centralised platform, with full visibility at every stage of progress",
  },
  {
    title: "Get Paid with Confidence",
    description: "Payments are managed through Jurii’s escrow system and released with transparency, ensuring reliability in every engagement",
  },
]


const faqList: FaqListItem[] = [
  {
    question: "What types of instructions will I receive on Jurii?",
    answer: "Jurii connects barristers with verified solicitors across multiple practice areas — from commercial disputes to family law and criminal matters. You will only receive instructions relevant to your stated expertise",
  },
  {
    question: "How quickly can I start receiving instructions?",
    answer: "Once your Jurii profile is complete, solicitors can identify and instruct you immediately. Verified briefs can arrive within hours, reducing the delays of traditional referral processes.",
  },
  {
    question: "Can I choose which instructions to accept?",
    answer: "Yes. Barristers retain full control. Jurii provides complete details of each brief in advance so you can review and accept only the matters that align with your practice",
  },
  {
    question: "How does Jurii handle payments?",
    answer: "Payments are managed through Jurii’s escrow system. Funds are released upon completion of work, ensuring transparency and reliability",
  },
  {
    question: "Is my data secure?",
    answer: "All documents, profiles, and communications are encrypted and safeguarded within a system designed for confidentiality and control",
  },
  {
    question: "Can I use Jurii as an individual or with chambers?",
    answer: "Yes. Jurii is designed to scale, whether for a self-employed barrister or for practice within chambers",
  },
]

export default function BarristersHome() {
  return (
    <>
      <HeroSubpage
        title="Clarity, Security, and Lasting Solicitor Relationships"
        thumb="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        thumbWidth={540}
        thumbHeight={520}
        thumbAlt="Modal video thumbnail"
        video="/videos/video.mp4"
      >
        <p className="text-xl text-gray-400 mb-8">
          Jurii enables barristers to connect with verified solicitors, manage instructions with clarity, and receive payment securely. From presenting expertise to collaborating within a trusted system, the platform provides the tools to grow practice with confidence
        </p>

        <div className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
          <Button variant="default" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">Create Your Profile</Link>
          </Button>
          <Button variant="secondary" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">
              Request a Demo
            </Link>
          </Button>
        </div>
      </HeroSubpage>
      <InfoSection1Partial
        sectionTitle="Pains"
        title="The Challenges Barristers Face"
        thumb={"https://images.unsplash.com/photo-1622743630729-8af8d81f197d?q=80&w=1048&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
        switchOrder={true}
      >
        <p className="text-foreground pb-4">
          For barristers, every instruction is an opportunity. Yet, the way instructions are managed often creates unnecessary friction. Unclear briefs, reliance on informal networks, and uncertain payments turn what should be straightforward into something fragmented and unpredictable.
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
            “Before Jurii, I spent hours clarifying instructions and waiting for payments. Now I receive clear briefs and know that my work will be paid for with certainty”
          </p>
          <div className="flex items-center gap-3 italic">
            <div className="text-sm font-medium text-muted-foreground">
              <span>Nathan</span>
              <span className=""> - </span>
              <a
                className="text-muted-foreground transition-colors hover:text-primary"
                href="#0"
              >
                Early Access Barrister
              </a>
            </div>
          </div>
        </div>
      </InfoSection1Partial>

      <InfoSection1Partial
        sectionTitle="Solution"
        title="How Jurii Helps Barristers"
        thumb={"https://images.unsplash.com/photo-1622743630729-8af8d81f197d?q=80&w=1048&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
      >
        <p className="text-foreground pb-4">
          Jurii was designed to give barristers clarity, security, and more opportunities.
          From receiving verified instructions to managing collaboration and payments in one place,
          Jurii makes it easier to focus on delivering results instead of chasing admin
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
            “Jurii has transformed how I handle instructions. I get clearer briefs, better communication, and payments I can rely on — all in one platform”
          </p>
          <div className="flex items-center gap-3 italic">
            <div className="text-sm font-medium text-muted-foreground">
              <span>Anna</span>
              <span className=""> - </span>
              <a
                className="text-muted-foreground transition-colors hover:text-primary"
                href="#0"
              >
                Early Access Barrister
              </a>
            </div>
          </div>
        </div>
      </InfoSection1Partial>

      <FourStepsPartial
        sectionTitle="How It Works for Barrister"
        title="From instruction to payment — everything made clear"
        list={howItWorkCards}
      >
        <p className="text-lg">
          Jurii brings every step into one secure and transparent system. The platform is designed to reduce administrative burden, giving barristers the clarity to focus on advocacy
        </p>
      </FourStepsPartial>

      <FeaturesSection
        sectionTitle="Features for Barristers"
        title="Expand your reach"
        list={featuresList}
        thumb={"https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
        thumbAlt="solicitor-features"
        thumbWidth={1104}
        thumbHeight={384}
      >
        Jurii provides barristers with a secure platform to present expertise, gain visibility, and receive quality instructions. From verified briefs to assured payments, the system is designed to support practice with clarity and reliability, allowing barristers to focus on advocacy rather than administration.
      </FeaturesSection>
      <FaqSectionPartial
        sectionTitle="FAQs"
        title="Frequently Asked Questions (Barristers)"
        list={faqList}
      >
        We recognise that barristers value clarity in instructions, reliability in payment, and visibility within the profession. Jurii was designed to bring these elements together in a secure and transparent system. Here are answers to the questions most often asked
      </FaqSectionPartial>
      <CtaSectionPartial>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="pb-8 text-3xl font-semibold text-background md:text-4xl" data-aos="fade-up">
            Ready to Strengthen Your Practice?
          </h2>
          <p className="pb-8 text-background ">
            Jurii connects barristers with verified solicitors and trusted partners, providing clear instructions, secure collaboration, and assured payments, all within one platform. Create your profile today and begin building lasting professional relationships
          </p>
          <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div data-aos="fade-up" data-aos-delay={400}>
              <Button variant={'secondary'} size={'lg'} className="w-full sm:w-auto" asChild>
                <Link href="#0">
                  <span className="relative inline-flex items-center">
                    Create Your Profile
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
