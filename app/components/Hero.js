"use client";

import {
  FaArrowRight,
  FaShieldAlt,
  FaCheckCircle,
  FaClock,
  FaUsers,
  FaStar,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 md:pt-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-slate to-dark-charcoal">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/grid.svg')] bg-center bg-cover"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Column - Main Content */}
            <div className="animate-slide-up">
              <div className="inline-flex items-center space-x-2 md:space-x-4 mb-6 md:mb-8">
                <div className="w-8 md:w-12 h-0.5 bg-gradient-gold"></div>
                <span className="font-montserrat font-semibold text-elegant-gold tracking-widest uppercase text-xs md:text-sm bg-elegant-gold/20 px-3 py-1 md:px-4 md:py-2 rounded-full">
                  Premium Service Since 2010
                </span>
                <div className="w-8 md:w-12 h-0.5 bg-gradient-gold"></div>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-playfair font-bold text-white mb-4 md:mb-6 leading-tight">
                Professional{" "}
                <span className="text-elegant-gold">Junk Removal</span>
                <br className="hidden md:block" /> & Cleaning Services
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-white/90 font-light mb-8 md:mb-10 max-w-2xl font-montserrat leading-relaxed">
                Fast, reliable, and affordable junk removal, house cleaning, and
                carpet cleaning services. Get your space back today with our
                same-day service guarantee!
              </p>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-8 md:mb-12 animate-fade-in">
                <a
                  href="#estimator"
                  className="btn-gold group flex items-center justify-center text-base md:text-lg py-3 md:py-4 px-6 md:px-8"
                >
                  <FaArrowRight className="mr-2 md:mr-3 group-hover:translate-x-1 transition-transform" />
                  Get Instant Price Estimate
                </a>
                <a
                  href="tel:1-800-123-4567"
                  className="bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30 font-montserrat font-bold py-3 md:py-4 px-6 md:px-8 rounded-full transition duration-300 flex items-center justify-center text-base md:text-lg"
                >
                  <FaClock className="mr-2 md:mr-3" />
                  Call Now
                </a>
              </div>

              {/* Key Benefits - Mobile Optimized */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8 lg:mb-0">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-3 md:p-4 border border-white/20">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-gold flex items-center justify-center mb-2 md:mb-3 mx-auto">
                    <FaClock className="text-charcoal text-sm md:text-base" />
                  </div>
                  <h4 className="font-montserrat font-bold text-white text-xs md:text-sm mb-1 text-center">
                    Same-Day
                  </h4>
                  <p className="text-white/70 text-xs text-center">
                    Call before 12 PM
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-3 md:p-4 border border-white/20">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-gold flex items-center justify-center mb-2 md:mb-3 mx-auto">
                    <FaShieldAlt className="text-charcoal text-sm md:text-base" />
                  </div>
                  <h4 className="font-montserrat font-bold text-white text-xs md:text-sm mb-1 text-center">
                    Licensed
                  </h4>
                  <p className="text-white/70 text-xs text-center">
                    Fully insured
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-3 md:p-4 border border-white/20">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-gold flex items-center justify-center mb-2 md:mb-3 mx-auto">
                    <FaCheckCircle className="text-charcoal text-sm md:text-base" />
                  </div>
                  <h4 className="font-montserrat font-bold text-white text-xs md:text-sm mb-1 text-center">
                    Free Quotes
                  </h4>
                  <p className="text-white/70 text-xs text-center">
                    No obligation
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-3 md:p-4 border border-white/20">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-gold flex items-center justify-center mb-2 md:mb-3 mx-auto">
                    <FaStar className="text-charcoal text-sm md:text-base" />
                  </div>
                  <h4 className="font-montserrat font-bold text-white text-xs md:text-sm mb-1 text-center">
                    5-Star
                  </h4>
                  <p className="text-white/70 text-xs text-center">Top rated</p>
                </div>
              </div>
            </div>

            {/* Right Column - Stats & Offer - NOW VISIBLE ON MOBILE */}
            <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
              {/* Stats Card - Responsive */}
              <div className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-lg rounded-2xl md:rounded-3xl p-6 md:p-8 border-2 border-white/20 shadow-xl md:shadow-2xl mb-6">
                <div className="text-center mb-6 md:mb-8">
                  <h3 className="text-xl md:text-2xl font-playfair font-bold text-white mb-2">
                    Why Choose CleanSweep?
                  </h3>
                  <p className="text-white/70 text-sm md:text-base">
                    10+ years of excellence
                  </p>
                </div>

                <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
                  <div className="flex items-center bg-white/5 rounded-xl p-3 md:p-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-gold flex items-center justify-center mr-3 md:mr-4">
                      <FaUsers className="text-charcoal text-base md:text-lg" />
                    </div>
                    <div>
                      <div className="text-lg md:text-xl font-bold text-elegant-gold">
                        10,000+
                      </div>
                      <p className="text-white/80 text-sm md:text-base">
                        Satisfied Customers
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center bg-white/5 rounded-xl p-3 md:p-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-gold flex items-center justify-center mr-3 md:mr-4">
                      <FaClock className="text-charcoal text-base md:text-lg" />
                    </div>
                    <div>
                      <div className="text-lg md:text-xl font-bold text-elegant-gold">
                        24/7
                      </div>
                      <p className="text-white/80 text-sm md:text-base">
                        Emergency Service
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center bg-white/5 rounded-xl p-3 md:p-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-gold flex items-center justify-center mr-3 md:mr-4">
                      <FaStar className="text-charcoal text-base md:text-lg" />
                    </div>
                    <div>
                      <div className="text-lg md:text-xl font-bold text-elegant-gold">
                        4.9/5
                      </div>
                      <p className="text-white/80 text-sm md:text-base">
                        Average Rating
                      </p>
                    </div>
                  </div>
                </div>

                {/* Offer Banner */}
                <div className="bg-gradient-gold rounded-xl md:rounded-2xl p-4 md:p-6 text-center">
                  <p className="font-bold text-charcoal text-lg md:text-xl mb-2">
                    🎉 Limited Time Offer
                  </p>
                  <p className="text-charcoal/90 mb-3 md:mb-4 text-sm md:text-base">
                    Get 15% off your first service!
                  </p>
                  <a
                    href="#estimator"
                    className="inline-block bg-charcoal text-white px-6 md:px-8 py-2 md:py-3 rounded-full font-bold hover:bg-dark-charcoal transition-colors text-sm md:text-base"
                  >
                    Claim Your Discount
                  </a>
                </div>
              </div>

              {/* Quick Service Links - Responsive */}
              <div className="grid grid-cols-3 gap-3 md:gap-4">
                <a
                  href="#services"
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 text-center hover:bg-white/20 transition-all group"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-gold flex items-center justify-center mx-auto mb-2 md:mb-3">
                    <span className="text-charcoal font-bold text-base md:text-lg">
                      JR
                    </span>
                  </div>
                  <span className="font-montserrat font-semibold text-white text-xs md:text-sm">
                    Junk Removal
                  </span>
                </a>

                <a
                  href="#services"
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 text-center hover:bg-white/20 transition-all group"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-gold flex items-center justify-center mx-auto mb-2 md:mb-3">
                    <span className="text-charcoal font-bold text-base md:text-lg">
                      HC
                    </span>
                  </div>
                  <span className="font-montserrat font-semibold text-white text-xs md:text-sm">
                    House Cleaning
                  </span>
                </a>

                <a
                  href="#services"
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 text-center hover:bg-white/20 transition-all group"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-gold flex items-center justify-center mx-auto mb-2 md:mb-3">
                    <span className="text-charcoal font-bold text-base md:text-lg">
                      CC
                    </span>
                  </div>
                  <span className="font-montserrat font-semibold text-white text-xs md:text-sm">
                    Carpet Cleaning
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center">
          <span className="text-white/50 text-xs font-montserrat mb-2 hidden md:block">
            Scroll to explore
          </span>
          <div className="w-5 h-8 border border-elegant-gold/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-elegant-gold rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
