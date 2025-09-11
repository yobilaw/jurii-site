import HeroSubpage from "@/components/partials/hero/hero-subpage";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Link from "next/link";
import { FeatureListItem, FeaturesSection } from "@/components/partials/features";
import { BookOpenIcon, Dot, IdCardIcon, MessageSquareIcon, ScaleIcon, TrendingUpIcon, UsersIcon } from "lucide-react";
import { InfoSection1Partial } from "@/components/partials/info-section-1";
import { FourStepsPartial } from "@/components/partials/four-steps";
import { FaqListItem, FaqSectionPartial } from "@/components/partials/faq-section";
import { CtaSectionPartial } from "@/components/partials/ctas/cta";

export const metadata: Metadata = {
  title: "Students",
  description: "Page description",
};

const featuresList: FeatureListItem[] = [
  {
    title: "Learning Resources",
    description: "Access case studies, insights, and practical guides to strengthen your legal knowledge.",
    icon: <BookOpenIcon />
  },
  {
    title: "Mentorship & Networking",
    description: "Connect with solicitors, barristers, and peers to gain guidance, mentorship, and build professional relationships",
    icon: <UsersIcon />
  },
  {
    title: "Pro Bono Opportunities",
    description: "Get involved in supervised pro bono work, giving you valuable experience while contributing to real cases",
    icon: <ScaleIcon />
  },
  {
    title: "Career Profiles",
    description: "Showcase your background, interests, and aspirations with a Jurii student profile that grows with you",
    icon: <IdCardIcon />
  },
  {
    title: "Collaboration Hub",
    description: "Learn how legal teams work by exploring secure, centralized communication and collaboration tools",
    icon: <MessageSquareIcon />
  },
  {
    title: "Scalable for Your Journey",
    description: "Whether you’re just starting law school or preparing for practice, Jurii adapts to support your next step.",
    icon: <TrendingUpIcon />
  },
]

const painTabs = [



  {
    title: "Limited Practical Experience",
    description:
      "Classroom learning alone doesn’t prepare students for real-world legal collaboration.",
  },
  {
    title: "Lack of Professional Connections",
    description:
      "Without strong networks, it’s difficult to access mentorship or future career opportunities.",
  },
  {
    title: "Unclear Career Pathways",
    description:
      "Many students feel unsure how to transition from study into practice, leaving them unprepared for the demands of the profession.",
  },
];

const solutionTabs = [
  {
    title: "Practical Exposure",
    description:
      "Gain hands-on experience through simulated and real-world collaboration opportunities.",
  },
  {
    title: "Build Your Network",
    description:
      "Connect with solicitors, barristers, and other students to grow relationships that support your career.",
  },
  {
    title: "Career Readiness",
    description:
      "Access resources, insights, and mentorship to prepare for life beyond university and stand out in a competitive field.",
  },
];

const howItWorkCards = [
  {
    title: "Create Your Student Profile",
    description: "Set up your Jurii profile to showcase your background, interests, and career goals.",
  },
  {
    title: "Access Resources",
    description: "Explore learning materials, case studies, and insights designed to build real-world skills.",
  },
  {
    title: "Connect with Professionals",
    description: "Network with solicitors, barristers, and peers to gain guidance and mentorship.",
  },
  {
    title: "Build Career-Ready Skills",
    description: "Participate in collaborative opportunities and gain practical exposure that gives you a head start in your legal career.",
  },
]


const faqList: FaqListItem[] = [
  {
    question: "What can I use Jurii for as a student?",
    answer: "Jurii helps students gain practical exposure through resources, pro bono opportunities, and networking with solicitors and barristers",
  },
  {
    question: "Can I get involved in real cases?",
    answer: "Yes. While students don’t manage instructions directly, you can take part in supervised pro bono work and learning opportunities that give you real-world insight",
  },
  {
    question: "How will Jurii help me prepare for my career?",
    answer: "Jurii provides access to mentorship, professional networking, and tools that help you understand solicitor–barrister collaboration, making you career-ready.",
  },
  {
    question: "Do I need experience to join Jurii?",
    answer: "No prior experience is needed. Jurii is designed to support students at all stages — from first-year law students to those about to enter practice",
  },
  {
    question: "Will my data and activity be secure?",
    answer: "Absolutely. All profiles, communications, and documents are protected with bank-level encryption, ensuring your privacy and security.",
  },
  {
    question: "Is Jurii free for students?",
    answer: "Yes. Jurii offers free access to students so you can focus on building skills and connections without financial barriers",
  },
]

export default function StudentsHome() {
  return (
    <>
      <HeroSubpage
        title="Learn, connect, and prepare for your legal career"
        thumb="https://images.unsplash.com/photo-1717654298160-d0a8f45df1fc?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        thumbWidth={540}
        thumbHeight={520}
        thumbAlt="Modal video thumbnail"
        video="/videos/video.mp4"
      >
        <p className="text-xl text-gray-400 mb-8">
          Jurii gives law students access to resources, mentoring opportunities, and real-world exposure
          to solicitor–barrister collaboration. Build your network, gain practical experience,
          and get a head start in your legal journey.
        </p>

        <div className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
          <Button variant="default" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">Join as a Student</Link>
          </Button>
          <Button variant="secondary" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="#0">Explore Opportunities</Link>
          </Button>
        </div>
      </HeroSubpage>
      <InfoSection1Partial
        sectionTitle="Pains"
        title="The Challenges Law Students Face"
        thumb={"https://images.unsplash.com/photo-1622743630729-8af8d81f197d?q=80&w=1048&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
        switchOrder={true}
      >
        <p className="text-foreground pb-4">
          For law students, building a career is about more than lectures and textbooks —
          it’s about gaining practical exposure, networking with professionals, and standing out in a
          competitive field. Yet many students struggle to find the right opportunities to grow.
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
            “Jurii gave me opportunities to connect with real legal professionals and gain practical insights I couldn’t get at university”
          </p>
          <div className="flex items-center gap-3">
            <div className="text-sm font-medium text-muted-foreground">
              <span className=""> - </span>
              <a
                className="text-muted-foreground transition-colors hover:text-primary"
                href="#0"
              >
                Early Access Law Student
              </a>
            </div>
          </div>
        </div>
      </InfoSection1Partial>

      <InfoSection1Partial
        sectionTitle="Solution"
        title="How Jurii Helps Law Students"
        thumb={"https://images.unsplash.com/photo-1622743630729-8af8d81f197d?q=80&w=1048&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
      >
        <p className="text-foreground pb-4">
          Jurii was created to give law students the practical experience and connections they need to succeed.
          By opening access to resources, mentors, and real-world collaboration, Jurii helps students bridge the gap between education and practice.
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
            “Jurii gave me opportunities to connect with professionals and gain the kind of practical knowledge I’d never find in a classroom”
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
        sectionTitle="How It Works for Law Students"
        title="From learning to networking — everything made easier."
        list={howItWorkCards}
      >
        <p className="text-lg">
          Jurii helps law students bridge the gap between university and practice.
          From accessing resources to connecting with professionals, every step is
          designed to give you practical exposure and career confidence.
        </p>
      </FourStepsPartial>

      <FeaturesSection
        sectionTitle="Features for Law Students"
        title="Built to give you experience, exposure, and a head start in your career"
        list={featuresList}
        thumb={"https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
        thumbAlt="solicitor-features"
        thumbWidth={1104}
        thumbHeight={384}
      >
        Jurii helps students go beyond textbooks by connecting them with real-world legal professionals, practical opportunities, and career-building resources.
      </FeaturesSection>
      <FaqSectionPartial
        sectionTitle="FAQs"
        title="Frequently Asked Questions (Law Students)"
        list={faqList}
      >
        We know students often wonder how Jurii can help them gain experience and prepare for their careers.
        That’s why we’ve designed Jurii to be simple, supportive, and focused on building your future in law.
        Here are answers to the most common questions students ask before getting started.
      </FaqSectionPartial>
      <CtaSectionPartial>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="pb-8 text-3xl font-semibold text-background md:text-4xl" data-aos="fade-up">
            Ready to take the next step in your legal journey?
          </h2>
          <p className="pb-8 text-background ">
            Jurii helps law students gain practical exposure, connect with legal professionals,
            and build the skills needed for a successful career. Join today and start preparing for the future of law
          </p>
          <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div data-aos="fade-up" data-aos-delay={400}>
              <Button variant={'secondary'} size={'lg'} className="w-full sm:w-auto" asChild>
                <Link href="#0">
                  <span className="relative inline-flex items-center">
                    Join as a Student
                  </span>
                </Link>
              </Button>
            </div>
            <div data-aos="fade-up" data-aos-delay={600}>
              <Button variant={'outline'} size={'lg'} className="text-background w-full sm:w-auto" asChild>
                <Link href="#0">
                  <span className="relative inline-flex items-center">
                    Explore Opportunities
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
