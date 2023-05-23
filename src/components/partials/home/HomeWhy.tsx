import React, { useState, useRef, useEffect, RefObject } from 'react';
import Transition from '../../utils/Transition';

import FeaturesImage from '../../../assets/images/features-home-02.png';

import ShakingHandsImage from '../../../assets/images/stock/istockphoto-1393902995-1024x1024.jpg';

import Image from 'next/image';

const HomeWhy = () => {
  const [tabGroupA, setTabGroupA] = useState(1);
  const [tabGroupB, setTabGroupB] = useState(1);

  const groupATabs: RefObject<HTMLDivElement> = useRef<HTMLDivElement>(null);
  const groupBTabs: RefObject<HTMLDivElement> = useRef<HTMLDivElement>(null);

  const heightFix = (tabs: RefObject<HTMLDivElement>, tab: any) => {
    if (tabs.current?.children[tab - 1]) {
      // @ts-ignore
      tabs.current.style.height = tabs.current?.children[tab - 1].offsetHeight + 'px';
    }
  };

  useEffect(() => {
    heightFix(groupATabs, tabGroupA);
    heightFix(groupBTabs, tabGroupB);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabGroupA, tabGroupB]);

  return (
    <section>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="">
          {/* Section header */}
          <div className="max-w-3xl mx-auto text-center pb-12 md:pb-20">
            <h2 className="h2 text-gray-800">Why Jurii ?</h2>
          </div>
          <div className="mb-8 text-center md:text-left">
            <h3 className="h3 text-gray-800 mb-3">For Companies</h3>
            <p className="text-xl text-gray-500">
              Finding the right law firm for your needs is difficult locally, and near impossible internationally, we make things easier by bringing
              them to you, with advanced searching, and well vetted companies, finding the right law firm became a click away.
            </p>
          </div>

          {/* Section content */}
          <div className="max-w-xl mx-auto md:max-w-none flex flex-col md:flex-row md:items-start md:space-x-8 lg:space-x-16 xl:space-x-18 space-y-8 space-y-reverse md:space-y-0 pb-12">
            {/* Tabs items (images) */}
            <div className="md:rtl md:w-5/12 lg:w-1/2 order-1 md:order-none" data-aos="fade-down" ref={groupATabs}>
              <div className="relative flex flex-col">
                {/* Item 1 */}
                <Transition
                  show={tabGroupA === 1}
                  appear={true}
                  className="w-full"
                  enter="transition ease-in-out duration-700 transform order-first"
                  enterStart="opacity-0 translate-y-16"
                  enterEnd="opacity-100 translate-y-0"
                  leave="transition ease-in-out duration-300 transform absolute"
                  leaveStart="opacity-100 translate-y-0"
                  leaveEnd="opacity-0 -translate-y-16"
                >
                  <div className="relative inline-flex flex-col">
                    <Image className="md:max-w-none mx-auto rounded" src={ShakingHandsImage} width="540" height="620" alt="Features home 2 01" />
                  </div>
                </Transition>
                {/* Item 2 */}
                <Transition
                  show={tabGroupA === 2}
                  appear={true}
                  className="w-full"
                  enter="transition ease-in-out duration-700 transform order-first"
                  enterStart="opacity-0 translate-y-16"
                  enterEnd="opacity-100 translate-y-0"
                  leave="transition ease-in-out duration-300 transform absolute"
                  leaveStart="opacity-100 translate-y-0"
                  leaveEnd="opacity-0 -translate-y-16"
                >
                  <div className="relative inline-flex flex-col">
                    <Image className="md:max-w-none mx-auto rounded" src={FeaturesImage} width="540" height="620" alt="Features home 2 02" />
                  </div>
                </Transition>
                {/* Item 3 */}
                <Transition
                  show={tabGroupA === 3}
                  appear={true}
                  className="w-full"
                  enter="transition ease-in-out duration-700 transform order-first"
                  enterStart="opacity-0 translate-y-16"
                  enterEnd="opacity-100 translate-y-0"
                  leave="transition ease-in-out duration-300 transform absolute"
                  leaveStart="opacity-100 translate-y-0"
                  leaveEnd="opacity-0 -translate-y-16"
                >
                  <div className="relative inline-flex flex-col">
                    <Image className="md:max-w-none mx-auto rounded" src={FeaturesImage} width="540" height="620" alt="Features home 2 03" />
                  </div>
                </Transition>
                {/* Item 4 */}
                <Transition
                  show={tabGroupA === 4}
                  appear={true}
                  className="w-full"
                  enter="transition ease-in-out duration-700 transform order-first"
                  enterStart="opacity-0 translate-y-16"
                  enterEnd="opacity-100 translate-y-0"
                  leave="transition ease-in-out duration-300 transform absolute"
                  leaveStart="opacity-100 translate-y-0"
                  leaveEnd="opacity-0 -translate-y-16"
                >
                  <div className="relative inline-flex flex-col">
                    <Image className="md:max-w-none mx-auto rounded" src={FeaturesImage} width="540" height="620" alt="Features home 2 03" />
                  </div>
                </Transition>
              </div>
            </div>

            {/* Content */}
            <div className="md:w-7/12 lg:w-1/2" data-aos="fade-up">
              {/* Tabs buttons */}
              <div className="mb-8 md:mb-0">
                <button
                  className={`flex items-start text-left bg-white border-2 px-5 py-3 rounded shadow-md transition duration-300 ease-in-out mb-3 ${
                    tabGroupA !== 1 ? 'border-transparent opacity-50 hover:opacity-75' : 'border-2 border-primary opacity-100'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setTabGroupA(1);
                  }}
                >
                  <svg className="w-4 h-4 fill-current text-primary shrink-0 mt-1 mr-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.4 6.6c.8.8.8 2 0 2.8-.8.8-2 .8-2.8 0-.8-.8-5-7.8-5-7.8s7 4.2 7.8 5Z" />
                    <path d="M8 16c-4.4 0-8-3.6-8-8 0-.6.4-1 1-1s1 .4 1 1c0 3.3 2.7 6 6 6s6-2.7 6-6-2.7-6-6-6c-.6 0-1-.4-1-1s.4-1 1-1c4.4 0 8 3.6 8 8s-3.6 8-8 8Z" />
                  </svg>
                  <div>
                    <div className="text-gray-800 font-medium mb-1">A bridge between parties</div>
                    <div className="text-gray-500">
                      Search, submit and communicate, all the tools to help you cross that bridge to find the prefect partner to represent your
                      company.
                    </div>
                  </div>
                </button>
                <button
                  className={`flex items-start text-left bg-white border-2 px-5 py-3 rounded shadow-md transition duration-300 ease-in-out mb-3 ${
                    tabGroupA !== 2 ? 'border-transparent opacity-50 hover:opacity-75' : 'border-2 border-primary opacity-100'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setTabGroupA(2);
                  }}
                >
                  <svg className="w-4 h-4 fill-current text-primary shrink-0 mt-1 mr-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.019 15.276.034 1.329A1.058 1.058 0 0 1 1.33.034L15.276 4.02c.896.299.996 1.494.1 1.893L8.8 8.8l-2.79 6.574c-.498.897-1.693.797-1.992-.1ZM2.525 2.525l2.69 9.463 1.892-4.383c.1-.199.299-.398.498-.498l4.383-1.893-9.463-2.69Z" />
                  </svg>
                  <div>
                    <div className="text-gray-800 font-medium mb-1">Providing impartial and objective support</div>
                    <div className="text-gray-500">
                      We are always at hand to keep bridges from burning and help resolve disputes, and ensure that everyone is treated fairly and
                      equitably
                    </div>
                  </div>
                </button>
                <button
                  className={`flex items-start text-left bg-white border-2 px-5 py-3 rounded shadow-md transition duration-300 ease-in-out mb-3 ${
                    tabGroupA !== 3 ? 'border-transparent opacity-50 hover:opacity-75' : 'border-2 border-primary opacity-100'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setTabGroupA(3);
                  }}
                >
                  <svg className="w-4 h-4 fill-current text-primary shrink-0 mt-1 mr-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.019 15.276.034 1.329A1.058 1.058 0 0 1 1.33.034L15.276 4.02c.896.299.996 1.494.1 1.893L8.8 8.8l-2.79 6.574c-.498.897-1.693.797-1.992-.1ZM2.525 2.525l2.69 9.463 1.892-4.383c.1-.199.299-.398.498-.498l4.383-1.893-9.463-2.69Z" />
                  </svg>
                  <div>
                    <div className="text-gray-800 font-medium mb-1">Reduce risk and increase efficiency</div>
                    <div className="text-gray-500">
                      With our smart contracts, secure payments and well vetted law firms, you can both trust and reduce the risk of your
                      international dealings.
                    </div>
                  </div>
                </button>
                <button
                  className={`flex items-start text-left bg-white border-2 px-5 py-3 rounded shadow-md transition duration-300 ease-in-out mb-3 ${
                    tabGroupA !== 4 ? 'border-transparent opacity-50 hover:opacity-75' : 'border-2 border-primary opacity-100'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setTabGroupA(4);
                  }}
                >
                  <svg className="w-4 h-4 fill-current text-primary shrink-0 mt-1 mr-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.686 5.71 10.291.3c-.4-.4-.999-.4-1.399 0a.97.97 0 0 0 0 1.403l.6.6L2.698 6.01l-1-1.002c-.4-.4-.999-.4-1.398 0a.97.97 0 0 0 0 1.403l1.498 1.502 2.398 2.404L.6 14.023 2 15.425l3.696-3.706 3.997 4.007c.5.5 1.199.2 1.398 0a.97.97 0 0 0 0-1.402l-.999-1.002 3.697-6.711.6.6c.599.602 1.199.201 1.398 0 .3-.4.3-1.1-.1-1.502Zm-7.193 6.11L4.196 7.511l6.695-3.706 1.298 1.302-3.696 6.711Z" />
                  </svg>
                  <div>
                    <div className="text-gray-800 font-medium mb-1">A new marketplace for your business</div>
                    <div className="text-gray-500">Take your company globally by having the right law firm represent you in your chosen country.</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="">
            {/* Section header */}
            <div className="mb-8 text-center md:text-left">
              <h3 className="h3 text-gray-800 mb-3">For Law Firms</h3>
              <p className="text-xl text-gray-500">
                If your not a huge Legal500 Law Firm chances are your probably invisible to the rest of the world. Make that a thing of the past and
                join now to expand your reach to a new global market.
              </p>
            </div>

            {/* Section content */}
            <div className="max-w-xl mx-auto md:max-w-none flex flex-col md:flex-row md:items-start md:space-x-8 lg:space-x-16 xl:space-x-18 space-y-8 space-y-reverse md:space-y-0 pb-12">
              {/* Tabs items (images) */}
              <div className="md:rtl md:w-5/12 lg:w-1/2" data-aos="fade-down" ref={groupBTabs}>
                <div className="relative flex flex-col">
                  {/* Item 1 */}
                  <Transition
                    show={tabGroupB === 1}
                    appear={true}
                    className="w-full"
                    enter="transition ease-in-out duration-700 transform order-first"
                    enterStart="opacity-0 translate-y-16"
                    enterEnd="opacity-100 translate-y-0"
                    leave="transition ease-in-out duration-300 transform absolute"
                    leaveStart="opacity-100 translate-y-0"
                    leaveEnd="opacity-0 -translate-y-16"
                  >
                    <div className="relative inline-flex flex-col">
                      <Image className="md:max-w-none mx-auto rounded" src={FeaturesImage} width="540" height="620" alt="Features home 2 01" />
                    </div>
                  </Transition>
                  {/* Item 2 */}
                  <Transition
                    show={tabGroupB === 2}
                    appear={true}
                    className="w-full"
                    enter="transition ease-in-out duration-700 transform order-first"
                    enterStart="opacity-0 translate-y-16"
                    enterEnd="opacity-100 translate-y-0"
                    leave="transition ease-in-out duration-300 transform absolute"
                    leaveStart="opacity-100 translate-y-0"
                    leaveEnd="opacity-0 -translate-y-16"
                  >
                    <div className="relative inline-flex flex-col">
                      <Image className="md:max-w-none mx-auto rounded" src={FeaturesImage} width="540" height="620" alt="Features home 2 02" />
                    </div>
                  </Transition>
                  {/* Item 3 */}
                  <Transition
                    show={tabGroupB === 3}
                    appear={true}
                    className="w-full"
                    enter="transition ease-in-out duration-700 transform order-first"
                    enterStart="opacity-0 translate-y-16"
                    enterEnd="opacity-100 translate-y-0"
                    leave="transition ease-in-out duration-300 transform absolute"
                    leaveStart="opacity-100 translate-y-0"
                    leaveEnd="opacity-0 -translate-y-16"
                  >
                    <div className="relative inline-flex flex-col">
                      <Image className="md:max-w-none mx-auto rounded" src={FeaturesImage} width="540" height="620" alt="Features home 2 03" />
                    </div>
                  </Transition>
                  {/* Item 4 */}
                  <Transition
                    show={tabGroupB === 4}
                    appear={true}
                    className="w-full"
                    enter="transition ease-in-out duration-700 transform order-first"
                    enterStart="opacity-0 translate-y-16"
                    enterEnd="opacity-100 translate-y-0"
                    leave="transition ease-in-out duration-300 transform absolute"
                    leaveStart="opacity-100 translate-y-0"
                    leaveEnd="opacity-0 -translate-y-16"
                  >
                    <div className="relative inline-flex flex-col">
                      <Image className="md:max-w-none mx-auto rounded" src={FeaturesImage} width="540" height="620" alt="Features home 2 03" />
                    </div>
                  </Transition>
                </div>
              </div>

              {/* Content */}
              <div className="md:w-7/12 lg:w-1/2" data-aos="fade-up">
                {/* Tabs buttons */}
                <div className="mb-8 md:mb-0">
                  <button
                    className={`flex items-start text-left bg-white border-2 px-5 py-3 rounded shadow-md transition duration-300 ease-in-out mb-3 ${
                      tabGroupB !== 1 ? 'border-transparent opacity-50 hover:opacity-75' : 'border-2 border-primary opacity-100'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setTabGroupB(1);
                    }}
                  >
                    <svg className="w-4 h-4 fill-current text-primary shrink-0 mt-1 mr-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.4 6.6c.8.8.8 2 0 2.8-.8.8-2 .8-2.8 0-.8-.8-5-7.8-5-7.8s7 4.2 7.8 5Z" />
                      <path d="M8 16c-4.4 0-8-3.6-8-8 0-.6.4-1 1-1s1 .4 1 1c0 3.3 2.7 6 6 6s6-2.7 6-6-2.7-6-6-6c-.6 0-1-.4-1-1s.4-1 1-1c4.4 0 8 3.6 8 8s-3.6 8-8 8Z" />
                    </svg>
                    <div>
                      <div className="text-gray-800 font-medium mb-1">A bridge between parties</div>
                      <div className="text-gray-500">
                        Receive referrals from other law firms or directly from companies, all from the comfort of your office and all the tools to
                        help your cross that bridge to a new partnership.
                      </div>
                    </div>
                  </button>
                  <button
                    className={`flex items-start text-left bg-white border-2 px-5 py-3 rounded shadow-md transition duration-300 ease-in-out mb-3 ${
                      tabGroupB !== 2 ? 'border-transparent opacity-50 hover:opacity-75' : 'border-2 border-primary opacity-100'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setTabGroupB(2);
                    }}
                  >
                    <svg className="w-4 h-4 fill-current text-primary shrink-0 mt-1 mr-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.019 15.276.034 1.329A1.058 1.058 0 0 1 1.33.034L15.276 4.02c.896.299.996 1.494.1 1.893L8.8 8.8l-2.79 6.574c-.498.897-1.693.797-1.992-.1ZM2.525 2.525l2.69 9.463 1.892-4.383c.1-.199.299-.398.498-.498l4.383-1.893-9.463-2.69Z" />
                    </svg>
                    <div>
                      <div className="text-gray-800 font-medium mb-1">Providing impartial and objective support</div>
                      <div className="text-gray-500">
                        We are always at hand to keep bridges from burning and help resolve disputes, and ensure that everyone is treated fairly and
                        equitably
                      </div>
                    </div>
                  </button>
                  <button
                    className={`flex items-start text-left bg-white border-2 px-5 py-3 rounded shadow-md transition duration-300 ease-in-out mb-3 ${
                      tabGroupB !== 3 ? 'border-transparent opacity-50 hover:opacity-75' : 'border-2 border-primary opacity-100'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setTabGroupB(3);
                    }}
                  >
                    <svg className="w-4 h-4 fill-current text-primary shrink-0 mt-1 mr-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15.686 5.71 10.291.3c-.4-.4-.999-.4-1.399 0a.97.97 0 0 0 0 1.403l.6.6L2.698 6.01l-1-1.002c-.4-.4-.999-.4-1.398 0a.97.97 0 0 0 0 1.403l1.498 1.502 2.398 2.404L.6 14.023 2 15.425l3.696-3.706 3.997 4.007c.5.5 1.199.2 1.398 0a.97.97 0 0 0 0-1.402l-.999-1.002 3.697-6.711.6.6c.599.602 1.199.201 1.398 0 .3-.4.3-1.1-.1-1.502Zm-7.193 6.11L4.196 7.511l6.695-3.706 1.298 1.302-3.696 6.711Z" />
                    </svg>
                    <div>
                      <div className="text-gray-800 font-medium mb-1">Reduce risk and increase efficiency</div>
                      <div className="text-gray-500">
                        With our smart contracts, secure payments and well vetted companies, you can both trust and reduce the risk of your
                        international dealings.
                      </div>
                    </div>
                  </button>
                  <button
                    className={`flex items-start text-left bg-white border-2 px-5 py-3 rounded shadow-md transition duration-300 ease-in-out mb-3 ${
                      tabGroupB !== 4 ? 'border-transparent opacity-50 hover:opacity-75' : 'border-2 border-primary opacity-100'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setTabGroupB(4);
                    }}
                  >
                    <svg className="w-4 h-4 fill-current text-primary shrink-0 mt-1 mr-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15.686 5.71 10.291.3c-.4-.4-.999-.4-1.399 0a.97.97 0 0 0 0 1.403l.6.6L2.698 6.01l-1-1.002c-.4-.4-.999-.4-1.398 0a.97.97 0 0 0 0 1.403l1.498 1.502 2.398 2.404L.6 14.023 2 15.425l3.696-3.706 3.997 4.007c.5.5 1.199.2 1.398 0a.97.97 0 0 0 0-1.402l-.999-1.002 3.697-6.711.6.6c.599.602 1.199.201 1.398 0 .3-.4.3-1.1-.1-1.502Zm-7.193 6.11L4.196 7.511l6.695-3.706 1.298 1.302-3.696 6.711Z" />
                    </svg>
                    <div>
                      <div className="text-gray-800 font-medium mb-1">A new marketplace for your business</div>
                      <div className="text-gray-500">
                        Gain access to a new open national and international market and take your Law Firm further by getting companies to see you in
                        between the giants.
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeWhy;
