import Link from "next/link"
import NodeBackground from "../hero-background/nodeBackground"
import { Button } from "../ui/button"

export default function HeroHome() {
  return (
    <section className="relative h-screen overflow-hidden w-full">
      <NodeBackground />
      <div className="relative z-10 h-full">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-full flex flex-col justify-center">
          <div className="py-12 md:py-20">
            <div className="pb-12 text-center md:pb-20">
              <h1
                className="text-4xl font-bold pb-5 md:text-5xl uppercase tracking-tight"
                data-aos="fade-up"
              >
                Connect - Choose - Collaborate
              </h1>
              <div className="mx-auto max-w-3xl">
                <p className="mb-8 text-xl" data-aos="fade-up" data-aos-delay={200}>
                  Embrace the future: a faster, smarter way to connect with the right lawyers
                  <br />
                  Join a global network designed to strengthen relationships
                </p>
                <div className="mx-auto max-w-xs space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:max-w-none sm:justify-center">
                  <div data-aos="fade-up" data-aos-delay={400}>
                    <Button variant={"default"} size={"lg"} className="w-full sm:w-auto" asChild>
                      <Link href="/join-waitlist">Get Started</Link>
                    </Button>
                  </div>
                  <div data-aos="fade-up" data-aos-delay={600}>
                    <Button variant={"secondary"} size={"lg"} className="w-full sm:w-auto" asChild>
                      <Link href="/request-demo">Request a Demo</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
