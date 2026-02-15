"use client";

import { FaClock, FaCrown, FaGem, FaAward } from "react-icons/fa";

export default function SameDayBanner() {
  return (
    <div className="bg-gradient-to-r from-charcoal to-dark-charcoal border-y border-white/10">
      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="lg:w-2/5 text-center lg:text-left">
            <div className="flex flex-col lg:flex-row items-center lg:items-start mb-6">
              <div className="relative mb-4 lg:mb-0 lg:mr-6">
                <div className="w-20 h-20 bg-gradient-gold rounded-2xl flex items-center justify-center transform rotate-3">
                  <FaClock className="text-3xl text-charcoal" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-cream rounded-full flex items-center justify-center shadow-lg">
                  <FaCrown className="text-elegant-gold" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-playfair font-bold text-white mb-2">
                  Priority Same-Day Service
                </h3>
                <p className="text-white/80">
                  For clients who value efficiency & quality
                </p>
              </div>
            </div>

            <p className="text-white/90 font-montserrat leading-relaxed hidden lg:block">
              Our premium same-day service ensures your space is transformed
              with speed and precision. Schedule before 2 PM for same-day
              service.
            </p>
          </div>

          <div className="lg:w-3/5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <FaGem className="text-charcoal text-xl" />
                </div>
                <h4 className="font-montserrat font-semibold text-white text-center mb-2 text-sm">
                  Premium Response
                </h4>
                <p className="text-white/70 text-center text-xs">
                  1-hour response time
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <FaAward className="text-charcoal text-xl" />
                </div>
                <h4 className="font-montserrat font-semibold text-white text-center mb-2 text-sm">
                  Elite Certification
                </h4>
                <p className="text-white/70 text-center text-xs">
                  Certified professionals
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <FaCrown className="text-charcoal text-xl" />
                </div>
                <h4 className="font-montserrat font-semibold text-white text-center mb-2 text-sm">
                  Luxury Standards
                </h4>
                <p className="text-white/70 text-center text-xs">
                  White-glove service
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <FaClock className="text-charcoal text-xl" />
                </div>
                <h4 className="font-montserrat font-semibold text-white text-center mb-2 text-sm">
                  Flexible Scheduling
                </h4>
                <p className="text-white/70 text-center text-xs">
                  Weekends & evenings
                </p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <a
                href="tel:1-800-123-4567"
                className="inline-flex items-center text-elegant-gold hover:text-white font-montserrat font-bold transition-colors text-lg"
              >
                <span className="mr-3">Schedule Priority Service Now</span>
                <div className="w-10 h-10 rounded-full border-2 border-elegant-gold hover:bg-elegant-gold flex items-center justify-center transition-all group">
                  <FaClock className="group-hover:text-charcoal transition-colors" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
