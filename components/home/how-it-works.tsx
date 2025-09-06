"use client";

import Image from "next/image";
import CarouselImg01 from "@/public/images/carousel-01.png";

const tabs = [
  {
    title: "Create Instruction",
    description:
      "Solicitors set up a new instruction with all required details",
    img: CarouselImg01,
    imgAlt: "Carousel image 01",
  },
  {
    title: "Smart Matching",
    description:
      "Our system suggests the most suitable barristers based on expertise",
    img: CarouselImg01,
    imgAlt: "Carousel image 02",
  },
  {
    title: "Secure Collaboration",
    description:
      "Exchange documents, communicate, and track progress all in one place",
    img: CarouselImg01,
    imgAlt: "Carousel image 03",
  },
  {
    title: "Payments & Completion",
    description:
      "Built-in payment and audit trail ensure transparency from start to finish",
    img: CarouselImg01,
    imgAlt: "Carousel image 03",
  },
];

export default function HomeHowItWorksSection() {

  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="flex flex-col items-center justify-between pb-12 md:flex-row md:gap-8 md:pb-20 lg:gap-16">
            {/* Left content */}
            <div className="shrink-0 md:w-[500px] *:pl-7">
              <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-zinc-800/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-zinc-800/50">
                <span className="inline-flex text-primary">
                  How It Works
                </span>
              </div>
              <div className="relative mb-6 border-l [border-image:linear-gradient(to_bottom,transparent,--theme(--color-zinc-800/.25),transparent)1] after:absolute after:left-0 after:top-0 after:h-4 after:w-px after:origin-bottom after:-translate-y-full after:animate-shine after:bg-[linear-gradient(180deg,transparent,--theme(--color-zinc-500/.5)_25%,--theme(--color-zinc-500)_50%,--theme(--color-zinc-900/.5)_75%,transparent)] after:opacity-0">
                <div className="mb-4">
                  <h2 className="pb-4 text-3xl font-semibold text-foreground md:text-4xl">
                    From instruction to collaboration in just a few steps
                  </h2>
                  <p className="text-foreground">
                    Jurii makes legal collaboration seamless by guiding solicitors, barristers, and students through a simple and secure process
                  </p>
                </div>

                {/* Buttons */}
                <div className="space-y-2">
                  <div>
                    {tabs.map((tab, index) => (
                      <div
                        className='-mx-2 flex gap-2 p-2 text-left'
                      >
                        <svg
                          className={`shrink-0 fill-foreground`}
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                        >
                          <path d="m14.092 5.207-8.207 8.207-3.592-3.591 1.414-1.415 2.178 2.178 6.793-6.793 1.414 1.414Z" />
                        </svg>
                        <span>
                          <span className="font-medium text-primary">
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
                <div>
                  <Image
                    width={540}
                    height={520}
                    src={"https://images.unsplash.com/photo-1587470049607-de08c66f308c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
                    alt="image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
