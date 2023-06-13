import React from 'react';
import { Link } from 'react-daisyui';

const HomeCta = () => {
  return (
    <section className="bg-gray-50">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="relative max-w-3xl mx-auto text-center">
            <div className="relative">
              <h2 className="h2 text-gray-800 mb-4">
                Say goodbye to borders, <br /> and <span className="text-secondary">expand your horizons</span>.
              </h2>
              <p className="text-xl text-gray-500 mb-8">
                Join our ever growing network, and start exposing your business to a global market for bigger bolder opportunities.
              </p>
              <div>
                <Link
                  className="btn text-white btn-primary group w-full md:w-auto"
                  href="https://auth.identii.io/account/register?returnUrl=jurii.io"
                >
                  Join the Early Bird Program
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCta;
