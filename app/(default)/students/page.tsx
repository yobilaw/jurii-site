import {
  BookOpenIcon,
  IdCardIcon,
  MessageSquareIcon,
  ScaleIcon,
  TrendingUpIcon,
  UsersIcon,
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
import solutionSectionImg from "@/public/images/stock/istockphoto-1067351778-540px.jpg"
import painSectionImg from "@/public/images/stock/istockphoto-1480254699-540px.jpg"
import featureSectionImg from "@/public/images/stock/istockphoto-2173915109.jpg"
import student from "@/public/images/stock/istockphoto-2190428324-540px.jpg"

export const metadata: Metadata = {
  title: "Students | Jurii",
  description:
    "Jurii supports law students by providing access to modern legal collaboration tools, helping them understand professional workflows and prepare for legal practice.",

  applicationName: "Jurii",

  keywords: [
    "law students",
    "legal education technology",
    "lawtech for students",
    "legal collaboration tools",
    "legal workflows",
    "jurii students",
  ],

  authors: [{ name: "Jurii" }],
  creator: "Jurii",
  publisher: "Jurii",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Students | Jurii",
    description:
      "Tools and infrastructure designed to help law students engage with modern legal collaboration and professional workflows.",
    url: "https://jurii.io/students",
    siteName: "Jurii",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "https://jurii.io/og/home.png",
        width: 1200,
        height: 630,
        alt: "Jurii for Students – Modern Legal Collaboration",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Students | Jurii",
    description:
      "Jurii helps law students understand and engage with modern legal collaboration and workflows.",
    images: ["https://jurii.io/og/home.png"],
  },

  alternates: {
    canonical: "https://jurii.io/students",
  },

  category: "lawtech",
}

const featuresList: FeatureListItem[] = [
  {
    title: "Learning Resources",
    description:
      "Access case studies, insights, and practical guides designed to strengthen understanding and build legal knowledge",
    icon: <BookOpenIcon />,
  },
  {
    title: "Mentorship & Networking",
    description:
      "Connect with solicitors, barristers, and peers to receive guidance, mentorship, and form lasting professional relationships",
    icon: <UsersIcon />,
  },
  {
    title: "Pro Bono Opportunities",
    description:
      "Participate in supervised pro bono work, gaining valuable experience while contributing to real cases",
    icon: <ScaleIcon />,
  },
  {
    title: "Career Profiles",
    description:
      "Create a Jurii profile that reflects your background, interests, and aspirations,  evolving with you as your career develops.",
    icon: <IdCardIcon />,
  },
  {
    title: "Collaboration Hub",
    description:
      "Experience how legal teams operate by engaging with secure, centralised communication and collaboration tools",
    icon: <MessageSquareIcon />,
  },
  {
    title: "Scalable for Your Journey",
    description:
      "Whether at the beginning of law school or preparing to enter practice, Jurii adapts to support each stage of your development",
    icon: <TrendingUpIcon />,
  },
]

const painTabs = [
  {
    title: "Limited Practical Experience",
    description:
      "Classroom study alone does not prepare students for the realities of legal collaboration",
  },
  {
    title: "Lack of Professional Connections",
    description:
      "Without established networks, access to mentorship and future opportunities remains limited",
  },
  {
    title: "Unclear Career Pathways",
    description:
      "The transition from study to practice is often uncertain, leaving students unprepared for the profession’s demands",
  },
]

const solutionTabs = [
  {
    title: "Practical Exposure",
    description:
      "Engage in both simulated and real-world collaboration, gaining insight into the realities of legal practice",
  },
  {
    title: "Build Your Network",
    description:
      "Connect with solicitors, barristers, and peers in a trusted environment that supports long-term professional growth",
  },
  {
    title: "Career Readiness",
    description:
      "Access guidance, resources, and mentorship to prepare for life beyond university with confidence and clarity",
  },
]

const howItWorkCards = [
  {
    title: "Create Your Profile",
    description:
      "Establish a Jurii profile that reflects your background, interests, and career aspirations",
  },
  {
    title: "Access Resources",
    description:
      "Explore materials, case studies, and insights designed to build practical understanding beyond the classroom",
  },
  {
    title: "Connect with Professionals",
    description:
      "Engage with solicitors, barristers, and peers in a secure environment that fosters guidance and mentorship",
  },
  {
    title: "Develop Career-Ready Skills",
    description:
      "Take part in collaborative opportunities that provide the practical foundation for entry into the profession",
  },
]

const faqList: FaqListItem[] = [
  {
    question: "What can I use Jurii for as a student?",
    answer:
      "Jurii provides practical exposure through resources, pro bono opportunities, and networking with solicitors and barristers",
  },
  {
    question: "Can I get involved in real cases?",
    answer:
      "Yes. While students do not manage instructions directly, you may participate in supervised pro bono work and learning opportunities that provide real-world insight",
  },
  {
    question: "How will Jurii help me prepare for my career?",
    answer:
      "Jurii offers access to mentorship, professional networks, and collaborative tools that build understanding of solicitor–barrister practice and support career readiness",
  },
  {
    question: "Do I need experience to join Jurii?",
    answer:
      "No prior experience is required. Jurii is designed to support students at all stages — from first-year study to the point of entering practice",
  },
  {
    question: "Will my data and activity be secure?",
    answer:
      "All profiles, communications, and documents are encrypted and safeguarded within a system built for confidentiality and security",
  },
  {
    question: "Is Jurii free for students?",
    answer:
      "Yes. Jurii offers free access for students so that skills and connections can be developed without financial barriers",
  },
]

export default function StudentsHome() {
  return (
    <>
      <HeroSubpage
        title="Learn, connect, and prepare for your legal career"
        thumb={student}
        thumbWidth={540}
        thumbHeight={520}
        thumbAlt="Modal video thumbnail"
      >
        <p className="text-xl text-gray-400 mb-8">
          Jurii gives law students access to resources, mentoring opportunities, and real-world
          exposure to the work of solicitors and barristers. Within a secure and trusted platform,
          students can build networks and take confident steps toward their future in law.
        </p>

        <div className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
          <Button variant="default" size="lg" className="w-full sm:w-auto" asChild>
            <Link href="/join-waitlist">Join as a Student</Link>
          </Button>
          {/* <Button variant="secondary" size="lg" className="w-full sm:w-auto" asChild> */}
          {/*   <Link href="#0">Explore Opportunities</Link> */}
          {/* </Button> */}
        </div>
      </HeroSubpage>
      <InfoSection1Partial
        sectionTitle="Pains"
        title="The Challenges Law Students Face"
        thumb={painSectionImg}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
        switchOrder={true}
      >
        <p className="text-foreground pb-4">
          For law students, preparing for a career in practice requires more than lectures and
          textbooks. It demands practical exposure, professional networks, and clarity in career
          pathways. Yet many students struggle to find meaningful opportunities for growth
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
            “Jurii gave me the chance to connect with legal professionals and gain practical insight
            that study alone could not provide”
          </p>
          <div className="flex items-center gap-3 italic">
            <div className="text-sm font-medium text-muted-foreground">
              <span>Zara</span>
              <span className=""> - </span>
              <a className="text-muted-foreground transition-colors hover:text-primary" href="#0">
                Early Access Law Student
              </a>
            </div>
          </div>
        </div>
      </InfoSection1Partial>

      <InfoSection1Partial
        sectionTitle="Solution"
        title="How Jurii Helps Law Students"
        thumb={solutionSectionImg}
        thumbAlt="solicitor-features"
        thumbWidth={540}
        thumbHeight={520}
      >
        <p className="text-foreground pb-4">
          Jurii was created to provide law students with the practical exposure and professional
          connections essential for a career in practice. By opening access to resources, mentoring,
          and collaborative opportunities, the platform helps bridge the gap between study and
          profession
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
            “Jurii enabled me to connect with professionals and gain practical knowledge that study
            alone could not provide”
          </p>
          <div className="flex items-center gap-3 italic">
            <div className="text-sm font-medium text-muted-foreground">
              <span>Anna</span>
              <span className=""> - </span>
              <a className="text-muted-foreground transition-colors hover:text-primary" href="#0">
                Early Access Law Student
              </a>
            </div>
          </div>
        </div>
      </InfoSection1Partial>

      <FourStepsPartial
        sectionTitle="How It Works for Law Students"
        title="From study to practice- everything made easier"
        list={howItWorkCards}
      >
        <p className="text-lg">
          Jurii gives students a defined path into the profession. Through resources, networks, and
          collaboration, the platform delivers practical experience and the assurance to begin a
          career in law with confidence
        </p>
      </FourStepsPartial>

      <FeaturesSection
        sectionTitle="Features for Law Students"
        title="Designed to provide experience, exposure, and preparation for practice"
        list={featuresList}
        thumb={featureSectionImg}
        thumbAlt="solicitor-features"
      >
        Jurii helps students move beyond textbooks into real-world engagement. The platform connects
        students with legal professionals, practical opportunities, and resources that support the
        transition into the profession
      </FeaturesSection>
      <FaqSectionPartial
        sectionTitle="FAQs"
        title="Frequently Asked Questions (Law Students)"
        list={faqList}
      >
        We recognise that students often ask how Jurii can help them gain experience and prepare for
        the profession. Jurii was designed to be simple, supportive, and focused on building
        readiness for practice. Here are answers to the questions most often raised.
      </FaqSectionPartial>
      <CtaSectionPartial>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="pb-8 text-3xl font-semibold text-background md:text-4xl"
            data-aos="fade-up"
          >
            Ready to Take the Next Step?
          </h2>
          <p className="pb-8 text-background px-4">
            Jurii provides law students with practical exposure, connections to legal professionals,
            and the skills required for entry into the profession. Join today and prepare with
            confidence for the future of law
          </p>
          <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div data-aos="fade-up" data-aos-delay={400}>
              <Button variant={"secondary"} size={"lg"} className="w-full sm:w-auto" asChild>
                <Link href="#0">
                  <span className="relative inline-flex items-center">Join as a Student</span>
                </Link>
              </Button>
            </div>
            {/* <div data-aos="fade-up" data-aos-delay={600}> */}
            {/*   <Button */}
            {/*     variant={"secondary"} */}
            {/*     size={"lg"} */}
            {/*     className="bg-accent w-full sm:w-auto" */}
            {/*     asChild */}
            {/*   > */}
            {/*     <Link href="/join-waitlist"> */}
            {/*       <span className="relative inline-flex items-center">Explore Opportunities</span> */}
            {/*     </Link> */}
            {/*   </Button> */}
            {/* </div> */}
          </div>
        </div>
      </CtaSectionPartial>
    </>
  )
}
