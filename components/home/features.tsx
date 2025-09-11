import { FileLockIcon, IdCardIcon, LayersIcon, ListCheckIcon, MessageSquareIcon, UserIcon } from "lucide-react";
import Image from "next/image";
import Img01 from "@/public/images/stock/istockphoto-1391883596.jpg";

const featuresList = [
  {
    title: "Smart Matching",
    description: "Quickly connect with the right barrister or contributor using our intelligent matching system.",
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
    title: "Collaboration Hub",
    description: "Centralized messaging and task management to keep all communication in one place",
    icon: <MessageSquareIcon />
  },
  {
    title: "Scalable for All",
    description: "Whether you’re a solo practitioner, growing firm, or student, Jurii grows with you",
    icon: <LayersIcon />
  },
]
export default function HomeFeatures() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 md:pb-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-4 text-center md:pb-12">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-zinc-800/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-zinc-800/50">
              <span className="inline-flex text-primary">
                Features
              </span>
            </div>
            <h2 className="pb-4 text-3xl font-semibold text-foreground md:text-4xl">
              Built for modern legal collaboration
            </h2>
            <p className="text-lg">Jurii simplifies complex legal workflows so solicitors, barristers, and students can work together faster, smarter, and more securely — all in one platform.</p>
          </div>
          <div className="flex justify-center pb-4 md:pb-12" data-aos="fade-up">
            <figure className="relative overflow-hidden rounded-2xl before:absolute before:inset-0 before:-z-10 before:bg-linear-to-br before:from-foreground before:via-background/50 before:bg-foreground">
              <Image
                className="max-w-none opacity-80"
                src={Img01}
                width={1104}
                height={384}
                alt="Features"
              />
            </figure>
          </div>
          {/* Items */}
          <div className="mx-auto grid max-w-sm gap-12 sm:max-w-none sm:grid-cols-2 md:gap-x-14 md:gap-y-16 lg:grid-cols-3">

            {featuresList.map((feature, index) => (
              <article>
                <div className="pb-3">
                  {feature.icon}
                </div>
                <h3 className="mb-1 text-md font-semibold text-primary">
                  {feature.title}
                </h3>
                <p className="">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
