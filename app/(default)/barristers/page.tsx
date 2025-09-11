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
  title: "Barrister",
  description: "Page description",
};

const featuresList: FeatureListItem[] = [
  {
    title: "Verified Instructions",
    description: "Receive complete, reliable briefs from trusted solicitors, saving time and reducing uncertainty",
    icon: <UserIcon />
  },
  {
    title: "Secure Document Sharing",
    description: "Upload, manage, and share sensitive files with bank-level security and full control",
    icon: <FileLockIcon />
  },
  {
    title: "Boost Your Exposure",
    description: "Create a professional profile that highlights your expertise, making it easy for solicitors to find and instruct you",
    icon: <IdCardIcon />
  },
  {
    title: "Transparent Tracking",
    description: "Stay on top of instructions with real-time updates and clear visibility of case progress",
    icon: <ListCheckIcon />
  },
  {
    title: "Secure Collaboration",
    description: "Communicate and share documents with solicitors in one secure hub, ensuring nothing gets lost in endless email chains",
    icon: <MessageSquareIcon />
  },
  {
    title: "Scalable for Your Practice",
    description: "Whether you’re an independent barrister or part of chambers, Jurii adapts to your workflow",
    icon: <LayersIcon />
  },
]

const painTabs = [
  {
    title: "Unclear Instructions",
    description:
      "Many briefs arrive incomplete or inconsistent, forcing extra back-and-forth just to get started.",
  },
  {
    title: "Reliance on Referrals",
    description:
      "Depending on word of mouth or existing networks limits opportunities and slows growth",
  },
  {
    title: "Payment Uncertainty",
    description:
      "Chasing invoices and waiting for late payments makes financial management difficult and unpredictable",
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
    description: "Get complete, reliable briefs from trusted solicitors, matched to your expertise and availability",
  },
  {
    title: "Review & Accept Work",
    description: "Easily review the details of each instruction and accept the ones that fit your practice",
  },
  {
    title: "Collaborate Seamlessly",
    description: "Communicate and share documents securely in one hub, with full visibility of case progress",
  },
  {
    title: "Get Paid with Confidence",
    description: "Payments are managed through Jurii’s secure escrow system, ensuring you’re paid on time, every time.",
  },
]


const faqList: FaqListItem[] = [
  {
    question: "What types of instructions will I receive on Jurii?",
    answer: "Jurii connects you with verified solicitors across multiple practice areas — from commercial disputes to family law and criminal cases. You’ll only receive instructions relevant to your expertise.",
  },
  {
    question: "How quickly can I start receiving instructions?",
    answer: "Once your Jurii profile is set up, solicitors can find and match with you immediately. Verified instructions can arrive within hours — far faster than traditional referral processes.",
  },
  {
    question: "Can I choose which instructions to accept?",
    answer: "Yes. You remain in full control. Jurii gives you the details upfront so you can review the brief and accept the instructions that fit your practice.",
  },
  {
    question: "How does Jurii handle payments?",
    answer: "Payments are managed through Jurii’s secure escrow system. Funds are released as soon as the work is completed, ensuring you’re always paid on time.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. All documents, profiles, and communications are encrypted with bank-level security, protecting your practice and your clients.",
  },
  {
    question: "Can I use Jurii as an individual or with chambers?",
    answer: "Yes. Jurii is designed to work whether you’re a self-employed barrister or part of chambers, scaling with your practice as needed.",
  },
]

export default function BarristersHome() {
  return (
    <>
      <HeroSubpage
        title="Receive quality instructions and build lasting solicitor relationships"
        thumb="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        thumbWidth={540}
        thumbHeight={520}
        thumbAlt="Modal video thumbnail"
        video="/videos/video.mp4"
      >
        <p className="text-xl text-gray-400 mb-8">
          Jurii helps barristers connect with verified solicitors, manage instructions clearly, and get paid securely.
          From showcasing your expertise to collaborating seamlessly, Jurii gives you the tools to grow your practice with confidence
        </p>

        <div className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
          <Button variant="default" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">Create Your Profile</Link>
          </Button>
          <Button variant="secondary" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">Book A Demo</Link>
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
          For barristers, every instruction is an opportunity — but the way instructions are managed today often creates unnecessary friction.
          From unclear briefs to delayed payments, the process can add stress instead of efficiency.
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
            “Before Jurii, I often spent too much time clarifying instructions and worrying about payments. Now, I get clear briefs and know I’ll be paid on time.”
          </p>
          <div className="flex items-center gap-3">
            <div className="text-sm font-medium text-muted-foreground">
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
            “Jurii has transformed how I handle instructions. I get clearer briefs, better communication, and payments I can rely on — all in one platform”
          </p>
          <div className="flex items-center gap-3">
            <div className="text-sm font-medium text-muted-foreground">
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
          Jurii helps barristers focus on advocacy, not admin. From receiving instructions to getting paid, every step is streamlined in one secure, transparent platform.
        </p>
      </FourStepsPartial>

      <FeaturesSection
        sectionTitle="Features for Barristers"
        title="Grow your exposure and receive instructions faster"
        list={featuresList}
        thumb={"https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
        thumbAlt="solicitor-features"
        thumbWidth={1104}
        thumbHeight={384}
      >
        Jurii gives barristers the platform to showcase their expertise, stand out to solicitors,
        and receive quality instructions quickly. From verified briefs to secure payments, everything
        is designed to help you focus on your practice — not chasing work.
      </FeaturesSection>
      <FaqSectionPartial
        sectionTitle="FAQs"
        title="Frequently Asked Questions (Barristers)"
        list={faqList}
      >
        We know barristers value clear instructions, reliable payments, and better exposure.
        That’s why we’ve built Jurii to make receiving and managing instructions simple, secure, and transparent.
        Here are answers to the most common questions barristers ask before getting started.
      </FaqSectionPartial>
      <CtaSectionPartial>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="pb-8 text-3xl font-semibold text-background md:text-4xl" data-aos="fade-up">
            Ready to grow your exposure and receive instructions faster?
          </h2>
          <p className="pb-8 text-background ">
            Jurii connects you directly with solicitors, giving you verified instructions, seamless collaboration,
            and guaranteed payments — all in one secure platform. Create your profile today and start building stronger solicitor relationships.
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
