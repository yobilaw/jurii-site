import React from 'react';
import { Link } from 'react-daisyui';

const AboutCta = () => {
  return (
    <section className="bg-gray-50">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="relative max-w-3xl mx-auto text-center">
            <div className="relative">
              <h2 className="h2 text-gray-800 mb-4">Want to be part of the journey?</h2>
              <p className="text-xl text-gray-500 mb-8">
                We are always open to talk to great people who want to help us shape the future of work, and we have job openings all over the world.
              </p>
              <div>
                <Link className="btn text-white btn-primary w-full md:w-auto" href="https://yobii.io/careers">
                  See Open Positions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCta;
