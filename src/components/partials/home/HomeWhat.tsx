import React, { useState } from 'react';
import { Link } from 'react-daisyui';

const HomeWhat = () => {
  return (
    <section id="whatJurii">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto text-center pb-12">
            <h2 className="h2 mb-4">What is Jurii ?</h2>
            <p className="text-xl text-gray-500 text-justify md:text-center">
              Jurii is a global legal collaboration platform that bridges the jurisdiction issue by allowing law firms to service their client
              globally by finding and working with other law firms globally. we also allow companies to find law firms and work with them directly.
              Jurii is built on transparency, security and trust without this there are no bridges to cross. begin your journey and register now.
            </p>
          </div>

          <div className="flex justify-center flex-col md:flex-row">
            <div className="card mx-3 mt-2 mb-8 md:mb-2 md:w-96 shadow-md rounded-none">
              <div className="card-body">
                <div className="mb-4 pb-4 border-b border-gray-100">
                  <h2 className="h3 mb-3">For Companies</h2>
                  <div className="text-gray-500">
                    Connect your business with the right law firm and make your business go further. Find national or international law firms to suit
                    your legal needs
                  </div>
                </div>

                <div className="font-medium mb-3">Features include:</div>
                <ul className="text-gray-500 space-y-3 grow mb-6">
                  <li className="flex items-center">
                    <svg className="w-3 h-3 fill-current text-primary mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                    <span>Search and find the perfect solicitor</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-3 h-3 fill-current text-primary mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                    <span>High quality, vetted law firms to choose</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-3 h-3 fill-current text-primary mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                    <span>No commitment enquires</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-3 h-3 fill-current text-primary mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                    <span>No membership fees</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-3 h-3 fill-current text-primary mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                    <span>Your local source just got bigger</span>
                  </li>
                </ul>

                <div className="card-actions justify-end pt-3">
                  <Link href="https://auth.identii.io/account/register?returnUrl=jurii.io" className="btn btn-primary w-full">
                    Join the Early Bird Program
                  </Link>
                </div>
              </div>
            </div>

            <div className="card mx-3 mt-2 mb-8 md:mb-2 md:w-96 shadow-md rounded-none">
              <div className="card-body">
                <div className="mb-4 pb-4 border-b border-gray-100">
                  <h2 className="h3 mb-3">For law firms</h2>
                  <div className="text-gray-500">
                    Take care of your clients and enhance your offerings to a global market, by collaborating with other law firms as well as opening
                    up your firm to more opportunities.
                  </div>
                </div>

                <div className="font-medium mb-3">Features include:</div>
                <ul className="text-gray-500 space-y-3 grow mb-6">
                  <li className="flex items-center">
                    <svg className="w-3 h-3 fill-current text-primary mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                    <span>Extend your reach globally</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-3 h-3 fill-current text-primary mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                    <span>No membership fee</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-3 h-3 fill-current text-primary mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                    <span>Public profile for your firm</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-3 h-3 fill-current text-primary mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                    <span>Client retention</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-3 h-3 fill-current text-primary mr-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                    <span>Expand your offerings</span>
                  </li>
                </ul>

                <div className="card-actions justify-end pt-3">
                  <Link href="https://auth.identii.io/account/register/lawyer?returnUrl=jurii.io" className="btn btn-primary w-full">
                    Join the Early Bird Program
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeWhat;
