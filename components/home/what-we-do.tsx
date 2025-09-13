"use client";

import Image from "next/image";
import Img01 from "@/public/images/stock/istockphoto-939031194-540px.jpg";

const tabs = [
  {
    title: "Smart Matching",
    description:
      "Jurii makes it possible to identify the right legal professional for each instruction with speed and precision",
  },
  {
    title: "Secure Collaboration",
    description:
      "Documents and communication can be shared with full transparency, ensuring control and confidence at every stage.",
  },
  {
    title: "Built for Growth",
    description:
      "From small practices to independent barristers to students, Jurii provides a structure that grows with you.",
  },
];

export default function HomeWhatWeDoSection() {

  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="flex flex-col items-center justify-between pb-12 md:flex-row md:gap-8 md:pb-20 lg:gap-16">
            {/* Left content */}
            <div className="shrink-0 md:w-[500px] sm:pl-7 pb-7 sm:pb-0">
              <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-zinc-800/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-zinc-800/50">
                <span className="inline-flex text-primary">
                  What We Do
                </span>
              </div>
              <div className="relative mb-6">
                <div className="mb-4">
                  <h2 className="pb-4 text-3xl font-semibold text-foreground md:text-4xl">
                    Simplify legal collaboration &amp; expaning opportunities
                  </h2>
                  <p className="text-foreground">
                    Jurii enables legal professionals to connect, share work securely, and collaborate without friction.
                    Behind the scenes, the platform manages the complex demands of compliance, payments, and secure communication, so that attention can remain on the work that matters most
                  </p>
                </div>

                {/* Buttons */}
                <div className="space-y-2">
                  <div>
                    {tabs.map((tab, index) => (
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
              </div>
              <div>
                <p className="mb-4">
                  “Jurii transformed the way I manage instructions — reducing a process that once took days to only hours, while giving me complete visibility and peace of mind”
                </p>
                <div className="flex items-center gap-3 italic">
                  <div className="text-sm font-medium text-muted-foreground">
                    <span>James</span>
                    <span className=""> - </span>
                    <a
                      className="text-muted-foreground transition-colors hover:text-primary"
                      href="#0"
                    >
                      Early Access User
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right content */}
            <div className="shrink-0 md:w-[540px]" data-aos="fade-up">
              <div className="relative flex flex-col">
                <figure className="relative overflow-hidden rounded-2xl before:absolute before:inset-0 before:-z-10 before:bg-linear-to-br before:from-foreground before:via-background/50 before:bg-foreground">
                  <Image
                    className="opacity-80"
                    width={540}
                    height={520}
                    src={Img01}
                    alt="image"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
