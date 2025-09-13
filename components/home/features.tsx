import { FileLockIcon, IdCardIcon, LayersIcon, ListCheckIcon, MessageSquareIcon, UserIcon } from "lucide-react";
import Image from "next/image";
import Img01 from "@/public/images/stock/istockphoto-1391883596.jpg";

const featuresList = [
  {
    title: "Smart Matching",
    description: "Connect with the right counsel or collaborator through an intelligent system that aligns expertise with need",
    icon: <UserIcon />
  },
  {
    title: "Secure Document Sharing",
    description: "Upload, manage, and exchange sensitive files within a secure framework that ensures confidentiality and control.",
    icon: <FileLockIcon />
  },
  {
    title: "Professional Profiles",
    description: "Present your expertise, experience, and achievements through a Jurii profile, a trusted legal identity for collaboration",
    icon: <IdCardIcon />
  },
  {
    title: "Instruction Tracking",
    description: "Follow every matter from initiation to completion with real-time updates and transparent progress monitoring",
    icon: <ListCheckIcon />
  },
  {
    title: "Collaboration Hub",
    description: "Centralised messaging and task management keep all communication and coordination in one place",
    icon: <MessageSquareIcon />
  },
  {
    title: "Scalable for All",
    description: "Whether a solo practitioner, an established firm, or a student entering the profession, Jurii adapts and grows with you.",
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
              Built for the future of legal collaboration
            </h2>
            <p className="text-lg">
              Jurii streamlines complex legal workflows and connects the <br /> legal profession within one secure ecosystem
            </p>
          </div>
          <div className="flex justify-center pb-12" data-aos="fade-up">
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
