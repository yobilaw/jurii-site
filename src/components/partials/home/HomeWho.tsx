import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheck,
  faCircle,
  faPlaneUp,
  faMoneyBill,
  faBriefcase,
  faTowerBroadcast,
  faFileContract,
  faBuilding,
  faBolt,
  faPhotoFilm,
  faGlobe,
} from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-daisyui';

const HomeWho = () => {
  return (
    <section>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="mx-auto text-center pb-12">
            <h2 className="h2 mb-4">What is Jurii ?</h2>
            <p className="text-xl text-gray-500 text-justify md:text-center">
              At jurii we don’t discriminate on who can use the platform, everyone is vetted to make sure they are who they say they are, and are
              capable of taking cases on and meet our high quality standards of practice. whatever your area of law our platform is there for you.
            </p>
          </div>
          {/* Items */}
          <div
            className="relative max-w-sm mx-auto grid gap-16 grid-cols-2 lg:grid-cols-3 lg:gap-y-20 items-start md:max-w-2xl lg:max-w-none pb-12"
            data-aos-id-blocks
          >
            {/* 1st item */}
            <div className="relative flex flex-col items-center" data-aos="fade-up" data-aos-anchor="[data-aos-id-blocks]">
              <span className="fa-layers fa-fw fa-3x mb-4">
                <FontAwesomeIcon icon={faCircle} className="text-secondary drop-shadow-md" transform="grow-3" />
                <FontAwesomeIcon icon={faPlaneUp} transform="shrink-8" inverse />
              </span>
              <h3 className="h5 md:h4 mb-2 text-center">Aviation Law</h3>
              {/* <p className="text-lg text-gray-500">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p> */}
            </div>

            {/* 2nd item */}
            <div className="relative flex flex-col items-center" data-aos="fade-up" data-aos-anchor="[data-aos-id-blocks]" data-aos-delay="100">
              <span className="fa-layers fa-fw fa-3x mb-4">
                <FontAwesomeIcon icon={faCircle} className="text-secondary drop-shadow-md" transform="grow-3" />
                <FontAwesomeIcon icon={faMoneyBill} transform="shrink-8" inverse />
              </span>
              <h3 className="h5 md:h4 mb-2 text-center">Bankruptcy Law</h3>
              {/* <p className="text-lg text-gray-500">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p> */}
            </div>

            {/* 3rd item */}
            <div className="relative flex flex-col items-center" data-aos="fade-up" data-aos-anchor="[data-aos-id-blocks]" data-aos-delay="200">
              <span className="fa-layers fa-fw fa-3x mb-4">
                <FontAwesomeIcon icon={faCircle} className="text-secondary drop-shadow-md" transform="grow-3" />
                <FontAwesomeIcon icon={faBriefcase} transform="shrink-8" inverse />
              </span>
              <h3 className="h5 md:h4 mb-2 text-center">Business Law</h3>
              {/* <p className="text-lg text-gray-500">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p> */}
            </div>

            {/* 4th item */}
            <div className="relative flex flex-col items-center" data-aos="fade-up" data-aos-anchor="[data-aos-id-blocks]" data-aos-delay="300">
              <span className="fa-layers fa-fw fa-3x mb-4">
                <FontAwesomeIcon icon={faCircle} className="text-secondary drop-shadow-md" transform="grow-3" />
                <FontAwesomeIcon icon={faTowerBroadcast} transform="shrink-8" inverse />
              </span>
              <h3 className="h5 md:h4 mb-2 text-center">Communications Law</h3>
              {/* <p className="text-lg text-gray-500">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p> */}
            </div>

            {/* 5th item */}
            <div className="relative flex flex-col items-center" data-aos="fade-up" data-aos-anchor="[data-aos-id-blocks]" data-aos-delay="400">
              <span className="fa-layers fa-fw fa-3x mb-4">
                <FontAwesomeIcon icon={faCircle} className="text-secondary drop-shadow-md" transform="grow-3" />
                <FontAwesomeIcon icon={faFileContract} transform="shrink-8" inverse />
              </span>
              <h3 className="h5 md:h4 mb-2 text-center">Contract Law</h3>
              {/* <p className="text-lg text-gray-500">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p> */}
            </div>

            {/* 6th item */}
            <div className="relative flex flex-col items-center" data-aos="fade-up" data-aos-anchor="[data-aos-id-blocks]" data-aos-delay="500">
              <span className="fa-layers fa-fw fa-3x mb-4">
                <FontAwesomeIcon icon={faCircle} className="text-secondary drop-shadow-md" transform="grow-3" />
                <FontAwesomeIcon icon={faBuilding} transform="shrink-8" inverse />
              </span>
              <h3 className="h5 md:h4 mb-2 text-center">Corporate Law</h3>
              {/* <p className="text-lg text-gray-500">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p> */}
            </div>

            {/* 7th item */}
            <div className="relative flex flex-col items-center" data-aos="fade-up" data-aos-anchor="[data-aos-id-blocks]" data-aos-delay="300">
              <span className="fa-layers fa-fw fa-3x mb-4">
                <FontAwesomeIcon icon={faCircle} className="text-secondary drop-shadow-md" transform="grow-3" />
                <FontAwesomeIcon icon={faBolt} transform="shrink-8" inverse />
              </span>
              <h3 className="h5 md:h4 mb-2 text-center">Energy Law</h3>
              {/* <p className="text-lg text-gray-500">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p> */}
            </div>

            {/* 8th item */}
            <div className="relative flex flex-col items-center" data-aos="fade-up" data-aos-anchor="[data-aos-id-blocks]" data-aos-delay="400">
              <span className="fa-layers fa-fw fa-3x mb-4">
                <FontAwesomeIcon icon={faCircle} className="text-secondary drop-shadow-md" transform="grow-3" />
                <FontAwesomeIcon icon={faPhotoFilm} transform="shrink-8" inverse />
              </span>
              <h3 className="h5 md:h4 mb-2 text-center">Entertainment Law</h3>
              {/* <p className="text-lg text-gray-500">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p> */}
            </div>

            {/* 9th item */}
            <div className="relative flex flex-col items-center" data-aos="fade-up" data-aos-anchor="[data-aos-id-blocks]" data-aos-delay="500">
              <span className="fa-layers fa-fw fa-3x mb-4">
                <FontAwesomeIcon icon={faCircle} className="text-secondary drop-shadow-md" transform="grow-3" />
                <FontAwesomeIcon icon={faGlobe} transform="shrink-8" inverse />
              </span>
              <h3 className="h5 md:h4 mb-2 text-center">International Law</h3>
              {/* <p className="text-lg text-gray-500">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p> */}
            </div>
          </div>
          <div className="flex flex-col items-center pt-12">
            <p className="text-xl text-center text-gray-500 pb-6 text-justify md:text-center">
              With so many areas and so many law firms in so many countries, our advanced search system makes it eaiser and faster than before. Begin
              your journey and find the right law firm for you.
            </p>
            <div className="w-full md:w-auto">
              <Link href="https://auth.identii.io/account/register?returnUrl=jurii.io" className="btn btn-primary w-full md:w-auto">
                Join now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeWho;
