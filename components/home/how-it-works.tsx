"use client";

import Image from "next/image";
import Img01 from "@/public/images/stock/istockphoto-1353222468-540px.jpg";

const tabs = [
  {
    title: "Create Instruction",
    description:
      "Initiate a new instruction with the required details",
  },
  {
    title: "Smart Matching",
    description:
      "The platform identifies and suggests barristers whose expertise aligns with the case",
  },
  {
    title: "Secure Collaboration",
    description:
      "Documents are exchanged, communication is tracked, and progress is monitored, all within one trusted system",
  },
  {
    title: "Payments & Completion",
    description:
      "Built-in payment systems and a full audit trail ensure that every engagement is concluded with clarity and accountability",
  },
];

export default function HomeHowItWorksSection() {

  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="flex flex-col items-center justify-between pb-12 md:flex-row md:gap-8 md:pb-20 lg:gap-16">
            {/* Left content */}
            <div className="shrink-0 md:w-[500px] sm:pl-7 pb-7 sm:pb-0">
              <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-zinc-800/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-zinc-800/50">
                <span className="inline-flex text-primary">
                  How It Works
                </span>
              </div>
              <div className="relative mb-6">
                <div className="mb-4">
                  <h2 className="pb-4 text-3xl font-semibold text-foreground md:text-4xl">
                    From instruction to collaboration in just a few steps
                  </h2>
                  <p className="text-foreground">
                    From instruction to collaboration in a few measured steps, Jurii provides a secure and transparent process for the legal community.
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
                  “Jurii transformed the way I connect with barristers — what used to take days now takes minutes”
                </p>
                <div className="flex items-center gap-3 italic">
                  <div className="text-sm font-medium text-muted-foreground">
                    <span>Sophie</span>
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
