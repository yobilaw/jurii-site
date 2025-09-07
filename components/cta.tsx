import Link from "next/link";
import { Button } from "./ui/button";

export default function Cta() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="max-w6xl mx-auto">
        <div className="bg-linear-to-r from-gray-800/50 via-transparent py-12 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="pb-8 text-3xl font-semibold text-background md:text-4xl" data-aos="fade-up">
              Transform the way you collaborate in law
            </h2>
            <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-x-4">
              <div data-aos="fade-up" data-aos-delay={400}>
                <Button variant={'secondary'} size={'lg'} asChild>
                  <Link href="#0">
                    <span className="relative inline-flex items-center">
                      Get Started
                    </span>
                  </Link>
                </Button>
              </div>
              <div data-aos="fade-up" data-aos-delay={600}>
                <Button variant={'outline'} size={'lg'} className="text-background" asChild>
                  <Link href="#0">
                    <span className="relative inline-flex items-center">
                      Book A Demo
                    </span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
