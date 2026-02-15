"use client";

import { useState } from "react";
import {
  FaTruck,
  FaHome,
  FaCouch,
  FaChevronRight,
  FaPercent,
} from "react-icons/fa";

export default function PriceEstimator() {
  const [serviceType, setServiceType] = useState("junk");
  const [volume, setVolume] = useState(3);
  const [urgency, setUrgency] = useState("standard");
  const [estimatedPrice, setEstimatedPrice] = useState(450);

  const calculatePrice = () => {
    let basePrice = 0;

    // Premium base prices
    if (serviceType === "junk") basePrice = 299 + volume * 75;
    if (serviceType === "cleaning") basePrice = 399 + volume * 100;
    if (serviceType === "carpet") basePrice = 249 + volume * 80;

    // Urgency multiplier
    if (urgency === "same-day") basePrice *= 1.4; // 40% premium
    if (urgency === "next-day") basePrice *= 1.2; // 20% premium

    setEstimatedPrice(Math.round(basePrice));
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    calculatePrice();
  };

  const handleServiceChange = (type) => {
    setServiceType(type);
    calculatePrice();
  };

  const handleUrgencyChange = (type) => {
    setUrgency(type);
    calculatePrice();
  };

  const serviceOptions = [
    {
      id: "junk",
      label: "Luxury Junk Removal",
      icon: <FaTruck />,
      starting: "$299+",
    },
    {
      id: "cleaning",
      label: "Executive Cleaning",
      icon: <FaHome />,
      starting: "$399+",
    },
    {
      id: "carpet",
      label: "Premium Carpet Care",
      icon: <FaCouch />,
      starting: "$249+",
    },
  ];

  const urgencyOptions = [
    {
      id: "standard",
      label: "Standard (3-5 days)",
      price: "No premium",
      icon: "🕒",
    },
    {
      id: "next-day",
      label: "Next Day Priority",
      price: "+20% premium",
      icon: "⚡",
    },
    {
      id: "same-day",
      label: "Same Day Elite",
      price: "+40% premium",
      icon: "👑",
    },
  ];

  return (
    <section
      id="estimator"
      className="section-padding bg-gradient-to-b from-cream to-white"
    >
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-charcoal mb-6">
            Premium Price Estimator
          </h2>
          <p className="text-slate text-lg max-w-2xl mx-auto font-cormorant leading-relaxed">
            Experience transparent pricing for our luxury services. This
            estimator provides a preliminary quote—final pricing is customized
            during your consultation.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Controls */}
            <div className="card-elegant p-8">
              {/* Service Type Selection */}
              <div className="mb-12">
                <h3 className="text-2xl font-playfair font-bold text-charcoal mb-8">
                  <span className="text-elegant-gold">01.</span> Select Premium
                  Service
                </h3>
                <div className="space-y-4">
                  {serviceOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleServiceChange(option.id)}
                      className={`w-full p-6 rounded-xl border-2 flex items-center justify-between transition-all duration-300 group ${
                        serviceType === option.id
                          ? "border-elegant-gold bg-gradient-to-r from-elegant-gold/5 to-transparent"
                          : "border-charcoal/10 hover:border-elegant-gold/30 hover:bg-cream/50"
                      }`}
                    >
                      <div className="flex items-center">
                        <div
                          className={`w-14 h-14 rounded-xl flex items-center justify-center mr-4 transition-all ${
                            serviceType === option.id
                              ? "bg-gradient-gold text-charcoal"
                              : "bg-charcoal/5 text-charcoal/50 group-hover:text-elegant-gold"
                          }`}
                        >
                          {option.icon}
                        </div>
                        <div className="text-left">
                          <div
                            className={`font-montserrat font-semibold text-lg ${
                              serviceType === option.id
                                ? "text-charcoal"
                                : "text-charcoal group-hover:text-elegant-gold"
                            }`}
                          >
                            {option.label}
                          </div>
                          <div className="text-sm text-slate">
                            Starting at {option.starting}
                          </div>
                        </div>
                      </div>
                      {serviceType === option.id && (
                        <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center">
                          <FaChevronRight className="text-charcoal text-sm" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Volume Slider */}
              <div className="mb-12">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-playfair font-bold text-charcoal">
                    <span className="text-elegant-gold">02.</span> Service Scale
                  </h3>
                  <div className="bg-gradient-gold text-charcoal font-bold py-2 px-4 rounded-full">
                    Level {volume}
                  </div>
                </div>
                <p className="text-slate mb-8 font-cormorant text-lg">
                  {serviceType === "junk" &&
                    "Adjust based on volume (1 = small load, 10 = estate clearance)"}
                  {serviceType === "cleaning" &&
                    "Scale of service (1 = studio, 10 = mansion)"}
                  {serviceType === "carpet" &&
                    "Area coverage (1 = single room, 10 = entire property)"}
                </p>

                <div className="relative pt-8 pb-4">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="slider-elegant w-full"
                  />
                  <div className="flex justify-between text-sm text-slate mt-4">
                    <span>Modest</span>
                    <span>Standard</span>
                    <span>Extensive</span>
                  </div>
                </div>
              </div>

              {/* Urgency Selection */}
              <div>
                <h3 className="text-2xl font-playfair font-bold text-charcoal mb-8">
                  <span className="text-elegant-gold">03.</span> Service
                  Priority
                </h3>
                <div className="space-y-4">
                  {urgencyOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleUrgencyChange(option.id)}
                      className={`w-full p-6 rounded-xl border-2 flex items-center justify-between transition-all duration-300 ${
                        urgency === option.id
                          ? "border-elegant-gold bg-gradient-to-r from-elegant-gold/5 to-transparent"
                          : "border-charcoal/10 hover:border-elegant-gold/30 hover:bg-cream/50"
                      }`}
                    >
                      <div className="flex items-center">
                        <div className="text-2xl mr-4">{option.icon}</div>
                        <div>
                          <div
                            className={`font-montserrat font-semibold text-lg ${
                              urgency === option.id
                                ? "text-charcoal"
                                : "text-charcoal"
                            }`}
                          >
                            {option.label}
                          </div>
                          <div className="text-sm text-slate">
                            {option.price}
                          </div>
                        </div>
                      </div>
                      {urgency === option.id && (
                        <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center">
                          <FaPercent className="text-charcoal text-sm" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Price Display */}
            <div className="relative overflow-hidden rounded-2xl">
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-b from-charcoal to-dark-charcoal"></div>
              <div className="absolute inset-0 bg-[url('/images/diamonds.svg')] opacity-5"></div>

              {/* Decorative elements */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-elegant-gold/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-sage/20 rounded-full blur-3xl"></div>

              <div className="relative p-8 md:p-12 text-cream h-full flex flex-col">
                <div className="mb-8">
                  <div className="inline-flex items-center px-4 py-2 rounded-full bg-elegant-gold/20 backdrop-blur-sm mb-6">
                    <span className="text-elegant-gold font-montserrat font-semibold text-sm">
                      PRELIMINARY ESTIMATE
                    </span>
                  </div>
                  <h3 className="text-3xl font-playfair font-bold mb-4">
                    Your Luxury Service Estimate
                  </h3>
                  <p className="text-cream/70 font-cormorant">
                    This estimate reflects premium pricing for our highest
                    quality services. Final quote provided after personalized
                    consultation.
                  </p>
                </div>

                <div className="flex-grow flex flex-col justify-center items-center py-8">
                  <div className="text-center mb-8">
                    <div className="text-6xl md:text-7xl font-bold mb-4 font-playfair">
                      ${estimatedPrice}
                      <span className="text-2xl text-elegant-gold ml-2">
                        USD
                      </span>
                    </div>
                    <p className="text-cream/80 text-lg font-cormorant">
                      {serviceType === "junk" &&
                        "For comprehensive luxury removal"}
                      {serviceType === "cleaning" &&
                        "For executive home detailing"}
                      {serviceType === "carpet" &&
                        "For premium carpet restoration"}
                    </p>
                  </div>

                  <div className="w-full bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8 border border-white/20">
                    <h4 className="font-montserrat font-semibold text-xl mb-6 text-elegant-gold">
                      Included Excellence:
                    </h4>
                    <ul className="space-y-4">
                      <li className="flex items-center">
                        <div className="w-6 h-6 rounded-full bg-gradient-gold flex items-center justify-center mr-4">
                          <div className="w-2 h-2 bg-charcoal rounded-full"></div>
                        </div>
                        <span>Master-certified professional team</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-6 h-6 rounded-full bg-gradient-gold flex items-center justify-center mr-4">
                          <div className="w-2 h-2 bg-charcoal rounded-full"></div>
                        </div>
                        <span>Eco-luxury cleaning products</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-6 h-6 rounded-full bg-gradient-gold flex items-center justify-center mr-4">
                          <div className="w-2 h-2 bg-charcoal rounded-full"></div>
                        </div>
                        <span>White-glove service guarantee</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-6 h-6 rounded-full bg-gradient-gold flex items-center justify-center mr-4">
                          <div className="w-2 h-2 bg-charcoal rounded-full"></div>
                        </div>
                        <span>Follow-up quality assurance</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-4">
                  <a
                    href="tel:1-800-123-4567"
                    className="btn-gold w-full text-center text-lg py-4 flex items-center justify-center"
                  >
                    <svg
                      className="w-5 h-5 mr-3"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    Schedule Elite Consultation
                  </a>
                  <a
                    href="#contact"
                    className="bg-white/10 backdrop-blur-sm border border-white/20 text-cream hover:bg-white/20 font-montserrat font-semibold py-4 px-6 rounded-full transition duration-300 w-full text-center block"
                  >
                    Request Detailed Proposal
                  </a>
                </div>

                <div className="mt-8 pt-8 border-t border-white/20">
                  <p className="text-cream/60 text-center text-sm">
                    <span className="text-elegant-gold">Note:</span> Final
                    pricing varies based on specific requirements, property
                    details, and customized service enhancements. All estimates
                    include full transparency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
