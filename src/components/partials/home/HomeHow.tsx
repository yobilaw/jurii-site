import Image from 'next/image';
import React from 'react';
import { Link } from 'react-daisyui';

import FeaturesImage01 from '../../../assets/images/stock/istockphoto-1311059363.jpg';
import FeaturesImage02 from '../../../assets/images/stock/istockphoto-1436357937.jpg';
import FeaturesImage03 from '../../../assets/images/stock/istockphoto-1340018562.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircle, faPlaneUp } from '@fortawesome/free-solid-svg-icons';

const HomeHow = () => {
  return (
    <section className="relative">
      {/* Dark background */}
      <div
        className="absolute inset-0 bg-neutral pointer-events-none -z-10 [clip-path:polygon(0_0,_5760px_0,_5760px_calc(100%_-_352px),_0_100%)] h-96 md:h-auto md:mb-64"
        aria-hidden="true"
      ></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="max-w-3xl mx-auto text-center pb-10 md:pb-18">
            <h2 className="h2 text-gray-50 mb-4">How to join Jurii ?</h2>
            <p className="text-xl text-gray-50">Joining jurii whether your a company or a law firm or a self employed lawyer is quick and easy.</p>
          </div>

          {/* Section content */}
          <div className="max-w-sm mx-auto md:max-w-none grid gap-12 md:grid-cols-3 md:gap-x-10 md:gap-y-10 items-start">
            {/* 1st article */}
            <article data-aos="fade-up">
              <Link className="relative block group mt-8 mb-4" href="#0">
                <div
                  className="absolute inset-0 pointer-events-none border-2 border-secondary opacity-20 translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition duration-300 ease-out -z-10"
                  aria-hidden="true"
                ></div>
                <div className="overflow-hidden">
                  <Image
                    className="w-full aspect-square object-cover group-hover:scale-105 transition duration-700 ease-out"
                    src={FeaturesImage01}
                    width="342"
                    height="342"
                    alt="News 01"
                  />
                </div>
                <div className="w-16 h-16 absolute -top-8 left-8">
                  <span className="fa-layers fa-fw fa-3x mb-4">
                    <FontAwesomeIcon icon={faCircle} className="text-primary drop-shadow-md" transform="grow-6" />
                    <span className="fa-layers-text fa-inverse font-architects-daughter fa-xs font-extrabold">1</span>
                  </span>
                </div>
              </Link>
              <h3 className="h4 mb-2">
                <Link className="text-gray-800 hover:underline hover:decoration-blue-100" href="#0">
                  Registration
                </Link>
              </h3>
              <p className="text-lg text-gray-500">Complete the registration form to kick off the process</p>
            </article>

            {/* 2nd article */}
            <article data-aos="fade-up" data-aos-delay="100">
              <Link className="relative block group mt-8 mb-4" href="#0">
                <div
                  className="absolute inset-0 pointer-events-none border-2 border-secondary opacity-20 translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition duration-300 ease-out -z-10"
                  aria-hidden="true"
                ></div>
                <div className="overflow-hidden">
                  <Image
                    className="w-full aspect-square object-cover group-hover:scale-105 transition duration-700 ease-out"
                    src={FeaturesImage02}
                    width="342"
                    height="342"
                    alt="News 02"
                  />
                </div>
                <div className="w-16 h-16 absolute -top-8 left-8">
                  <span className="fa-layers fa-fw fa-3x mb-4">
                    <FontAwesomeIcon icon={faCircle} className="text-primary drop-shadow-md" transform="grow-6" />
                    <span className="fa-layers-text fa-inverse font-architects-daughter fa-xs font-extrabold">2</span>
                  </span>
                </div>
              </Link>
              <h3 className="h4 mb-2">
                <Link className="text-gray-800 hover:underline hover:decoration-blue-100" href="#0">
                  Jurii Verification
                </Link>
              </h3>
              <p className="text-lg text-gray-500">Our verification team will review your application and asses your eligibility.</p>
            </article>

            {/* 3rd article */}
            <article data-aos="fade-up" data-aos-delay="200">
              <Link className="relative block group mt-8 mb-4" href="#0">
                <div
                  className="absolute inset-0 pointer-events-none border-2 border-secondary opacity-20 translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition duration-300 ease-out -z-10"
                  aria-hidden="true"
                ></div>
                <div className="overflow-hidden">
                  <Image
                    className="w-full aspect-square object-cover group-hover:scale-105 transition duration-700 ease-out"
                    src={FeaturesImage03}
                    width="342"
                    height="342"
                    alt="News 03"
                  />
                </div>
                <div className="w-16 h-16 absolute -top-8 left-8">
                  <span className="fa-layers fa-fw fa-3x mb-4">
                    <FontAwesomeIcon icon={faCircle} className="text-primary drop-shadow-md" transform="grow-6" />
                    <span className="fa-layers-text fa-inverse font-architects-daughter fa-xs font-extrabold">3</span>
                  </span>
                </div>
              </Link>
              <h3 className="h4 mb-2">
                <Link className="text-gray-800 hover:underline hover:decoration-blue-100" href="#0">
                  Start Your Journey
                </Link>
              </h3>
              <p className="text-lg text-gray-500">
                Once verified you will receive a welcome kit, and you can start your journey and building your bridges/network.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHow;
