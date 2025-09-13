import Image from "next/image";
import Spotlight from "@/components/spotlight";

const cards = [
  {
    title: "Solicitors",
    description: "Find and engage the right barrister for each instruction. Share documents securely, monitor progress, and manage payments — all within one trusted system.",
    image: "https://images.unsplash.com/photo-1733348137479-2e726d326d9b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    url: "/solicitors",
  },
  {
    title: "Barristers",
    description: "Receive verified instructions, present your expertise to a wider audience, and collaborate with solicitors through a transparent platform that guarantees both clarity and accountability.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    url: "/barristers",
  },
  {
    title: "Law Students",
    description: "Access resources, build your network, and gain practical exposure to legal collaboration — giving your career an early foundation in the realities of practice.",
    image: "https://images.unsplash.com/photo-1717654298160-d0a8f45df1fc?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    url: "/students",
  },
]

export default function HomeWhoItsForSection() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 md:pb-20">
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-20">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-zinc-800/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-zinc-800/50">
              <span className="inline-flex text-primary">
                Who It's For
              </span>
            </div>
            <h2 className="pb-4 text-3xl font-semibold text-foreground md:text-4xl">
              Connecting the legal community
            </h2>
            <p className="text-lg">
              Jurii connects the legal community in one place.<br /> Jurii is designed to bring together every part of the profession,
              creating a single ecosystem for collaboration across roles, disciplines, and jurisdictions.
            </p>
          </div>
          <Spotlight className="group mx-auto grid max-w-sm items-start gap-6 lg:max-w-none lg:grid-cols-3">
            {cards.map((card, index) => (
              <a
                className={`group/card relative h-full overflow-hidden rounded-2xl p-px before:pointer-events-none before:absolute before:-left-40 before:-top-40 before:z-10 before:h-80 before:w-80 before:translate-x-[var(--mouse-x)] before:translate-y-[var(--mouse-y)] before:rounded-full ${index % 2 == 0 ? "before:bg-secondary" : "before:bg-primary"} before:opacity-0 before:blur-3xl before:transition-opacity before:duration-500 after:pointer-events-none after:absolute after:-left-48 after:-top-48 after:z-30 after:h-64 after:w-64 after:translate-x-[var(--mouse-x)] after:translate-y-[var(--mouse-y)] after:rounded-full ${index % 2 == 0 ? "after:bg-secondary" : "after:bg-primary"} after:opacity-0 after:blur-3xl after:transition-opacity after:duration-500 hover:after:opacity-20 group-hover:before:opacity-100`}
                href={card.url}
              >
                <div className={`relative z-20 h-full overflow-hidden rounded-[inherit] ${index % 2 == 0 ? "bg-primary" : "bg-secondary"} after:absolute after:inset-0 after:bg-linear-to-br after:from-gray-500/50 after:via-gray-800/15 after:to-gray-500/50`}>
                  {/* Arrow */}
                  <div
                    className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full  bg-primary text-background opacity-0 transition-opacity group-hover/card:opacity-100"
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={9}
                      height={8}
                      fill="none"
                    >
                      <path
                        fill="#F4F4F5"
                        d="m4.92 8-.787-.763 2.733-2.68H0V3.443h6.866L4.133.767 4.92 0 9 4 4.92 8Z"
                      />
                    </svg>
                  </div>
                  {/* Image */}
                  <Image
                    className="inline-flex"
                    src={card.image}
                    width={450}
                    height={388}
                    alt={card.title}
                  />
                  {/* Content */}
                  <div className="p-6">
                    <div className="mb-4">
                      <span className="btn-sm relative bg-foreground pl-2 pr-3 py-1.5 text-xs font-semibold before:pointer-events-none">
                        <span className="text-background">
                          {card.title}
                        </span>
                      </span>
                    </div>
                    <p className={`${index % 2 == 0 ? "text-accent" : "text-accent-foreground"}`}>
                      {card.description}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </Spotlight>
        </div>
      </div>
    </section>
  );
}
