"use client";

import Image from "next/image";
import Img01 from "@/public/images/stock/istockphoto-939031194-540px.jpg";
import { Dot } from "lucide-react";

const tabs = [
  {
    title: "Smart Matching",
    description:
      "Instantly find the right legal professional for your instruction",
  },
  {
    title: "Secure Collaboration",
    description:
      "Share documents and communicate with full control and transparency",
  },
  {
    title: "Built for Growth",
    description:
      "Whether your a small practice, indepndent barrister, or strudent, Jurii scales with you",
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
                    Simplify legal collaboration &amp; unlock new opportunities
                  </h2>
                  <p className="text-foreground">
                    Jurii makes it easy for legal professionals connect, share work securely, and collaborate without friction.
                    Behind the scenes, our platform handles the heavey lifting -compliance, payments, and secure communication - so you can focus on the work that matters.
                  </p>
                </div>

                {/* Buttons */}
                <div className="space-y-2">
                  <div>
                    {tabs.map((tab, index) => (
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
              </div>
              <div>
                <p className="mb-4">
                  “Jurii is a game-changer. It cut my instruction process from days to hours, while giving me full visibility and peace of mind”
                </p>
                <div className="flex items-center gap-3">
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
