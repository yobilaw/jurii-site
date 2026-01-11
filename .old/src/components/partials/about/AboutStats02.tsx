import React from 'react';

const AboutStats02 = () => {
  return (
    <section className="-translate-y-1/2 hidden md:block">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-secondary py-3 sm:py-6 shadow-xl">
            <ul className="flex">
              <li className="relative w-1/3 px-1 text-center after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:translate-x-px after:w-0.5 after:h-16 after:bg-accent after:hidden sm:after:block last:after:hidden">
                <div className="text-3xl md:text-5xl font-bold mb-2">75K</div>
                <div className="text-xs sm:text-sm md:text-base font-medium">Paying Customers</div>
              </li>
              <li className="relative w-1/3 px-1 text-center after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:translate-x-px after:w-0.5 after:h-16 after:bg-accent after:hidden sm:after:block last:after:hidden">
                <div className="text-3xl md:text-5xl font-bold mb-2">$902B</div>
                <div className="text-xs sm:text-sm md:text-base font-medium">Global Market Size</div>
              </li>
              <li className="relative w-1/3 px-1 text-center after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:translate-x-px after:w-0.5 after:h-16 after:bg-sccent after:hidden sm:after:block last:after:hidden">
                <div className="text-3xl md:text-5xl font-bold mb-2">140</div>
                <div className="text-xs sm:text-sm md:text-base font-medium">Team Members</div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStats02;
