import ModalVideo from "../modal-video";
import { Button } from "../ui/button";
import Link from "next/link";
import Img01 from "@/public/images/stock/istockphoto-1195630162.jpg";

export default function HeroHome() {

  return (
    <header className="border-b [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-700/.25),transparent)1]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="pb-12 text-center md:pb-20">
            <h1
              className="text-4xl font-semibold pb-5 md:text-5xl"
              data-aos="fade-up"
            >
              Connect, Choose &amp; Collaborate
            </h1>
            <div className="mx-auto max-w-3xl">
              <p className="mb-8 text-xl" data-aos="fade-up" data-aos-delay={200}>
                Embrace the future: a faster, smarter way to connect with the right lawyers<br />
                Join a global network designed to strengthen relationships
              </p>
              <div className="mx-auto max-w-xs space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:max-w-none sm:justify-center">
                <div data-aos="fade-up" data-aos-delay={400}>
                  <Button variant={'default'} size={'lg'} className="w-full sm:w-auto" asChild>
                    <Link href="#0">
                      Get Started
                    </Link>
                  </Button>
                </div>
                <div data-aos="fade-up" data-aos-delay={600}>
                  <Button variant={'secondary'} size={'lg'} className="w-full sm:w-auto" asChild>
                    <Link href="#0">
                      Request a Demo
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Modal video */}

          <ModalVideo
            thumb={Img01}
            thumbWidth={1104}
            thumbHeight={576}
            thumbAlt="Modal video thumbnail"
            video="/videos/video.mp4"
            videoWidth={1920}
            videoHeight={1080}
          />
        </div>
      </div>
    </header>
  );
}
