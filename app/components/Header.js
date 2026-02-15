"use client";

import { useState, useEffect } from "react";
import { FaPhone, FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#estimator" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg py-2"
          : "bg-white/95 backdrop-blur-sm py-3 md:py-5"
      } ${isMenuOpen ? "bg-white" : ""}`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo - Smaller on mobile */}
          <div className="flex items-center">
            <div
              className={`relative ${
                scrolled || isMenuOpen
                  ? "w-10 h-10"
                  : "w-12 h-12 md:w-16 md:h-16"
              } transition-all duration-300`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal to-slate rounded-lg md:rounded-xl"></div>
              <div className="relative bg-white rounded-lg md:rounded-xl flex items-center justify-center w-full h-full border border-elegant-gold">
                <svg
                  className={`${
                    scrolled || isMenuOpen ? "w-5 h-5" : "w-6 h-6 md:w-8 md:h-8"
                  } text-charcoal transition-all duration-300`}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  ></path>
                </svg>
              </div>
            </div>
            <div className="ml-3 md:ml-4">
              <h1
                className={`font-playfair font-bold ${
                  scrolled || isMenuOpen ? "text-lg" : "text-xl md:text-3xl"
                } text-charcoal transition-all duration-300`}
              >
                CleanSweep<span className="text-elegant-gold"> Elite</span>
              </h1>
              <p
                className={`${
                  scrolled || isMenuOpen ? "text-xs" : "text-xs md:text-sm"
                } text-slate font-montserrat font-medium transition-all duration-300 hidden md:block`}
              >
                Premium Junk Removal & Cleaning
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-montserrat font-semibold text-slate hover:text-elegant-gold transition-all duration-300 relative group text-sm"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-elegant-gold to-charcoal group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}

            {/* Phone Number */}
            <div className="ml-6 flex items-center bg-gradient-to-r from-elegant-gold/10 to-charcoal/5 px-4 py-2 rounded-full border border-elegant-gold/20">
              <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center mr-3">
                <FaPhone className="text-charcoal text-sm" />
              </div>
              <div>
                <a
                  href="tel:1-800-123-4567"
                  className="font-bold text-charcoal hover:text-elegant-gold transition-colors text-sm"
                >
                  1-800-123-4567
                </a>
              </div>
            </div>

            <a
              href="#estimator"
              className="btn-gold font-bold px-6 py-2 text-sm"
            >
              Get Quote
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-2xl text-charcoal hover:text-elegant-gold transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4">
            <div className="bg-white rounded-xl shadow-xl p-4">
              <div className="space-y-3 mb-6">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block font-montserrat font-semibold text-slate hover:text-elegant-gold py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center mr-4">
                    <FaPhone className="text-charcoal" />
                  </div>
                  <div>
                    <a
                      href="tel:1-800-123-4567"
                      className="font-bold text-xl text-charcoal hover:text-elegant-gold"
                    >
                      1-800-123-4567
                    </a>
                    <p className="text-slate text-sm">Available 24/7</p>
                  </div>
                </div>
                <a
                  href="#estimator"
                  className="btn-gold w-full text-center py-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Instant Quote
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
