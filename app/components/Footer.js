"use client";

import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaChevronRight,
  FaShieldAlt,
  FaAward,
  FaCreditCard,
} from "react-icons/fa";

export default function Footer() {
  const quickLinks = [
    { label: "Home", href: "#" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#estimator" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    { label: "Junk Removal", href: "#" },
    { label: "House Cleaning", href: "#" },
    { label: "Carpet Cleaning", href: "#" },
    { label: "Commercial Cleaning", href: "#" },
    { label: "Emergency Services", href: "#" },
    { label: "Moving Cleanup", href: "#" },
  ];

  const resources = [
    { label: "Blog", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Partner Program", href: "#" },
  ];

  return (
    <footer
      id="contact"
      className="bg-gradient-to-b from-charcoal to-dark-charcoal text-white"
    >
      {/* Top Section - Trust Badges */}
      <div className="bg-gradient-to-r from-elegant-gold/20 to-sage/20 border-b border-white/10">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center justify-center">
              <FaShieldAlt className="text-3xl text-elegant-gold mr-4" />
              <div>
                <h4 className="font-bold text-lg">Fully Licensed & Insured</h4>
                <p className="text-white/70 text-sm">License #: CLN123456</p>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <FaAward className="text-3xl text-elegant-gold mr-4" />
              <div>
                <h4 className="font-bold text-lg">Award Winning Service</h4>
                <p className="text-white/70 text-sm">Best in Service 2023</p>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <FaCreditCard className="text-3xl text-elegant-gold mr-4" />
              <div>
                <h4 className="font-bold text-lg">Multiple Payment Options</h4>
                <p className="text-white/70 text-sm">
                  All major cards accepted
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-gold flex items-center justify-center mr-4">
                <svg
                  className="w-8 h-8 text-charcoal"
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
              <div>
                <h2 className="text-3xl font-playfair font-bold">
                  CleanSweep<span className="text-elegant-gold"> Elite</span>
                </h2>
                <p className="text-white/80 font-montserrat">
                  Professional Cleaning & Removal
                </p>
              </div>
            </div>

            <p className="text-white/80 mb-8 leading-relaxed">
              We provide premium junk removal and cleaning services with
              attention to detail and customer satisfaction. Our team of
              professionals is dedicated to making your space clean and
              clutter-free.
            </p>

            <div className="flex space-x-4 mb-8">
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-gradient-gold hover:text-charcoal flex items-center justify-center transition-all"
              >
                <FaFacebook className="text-xl" />
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-gradient-gold hover:text-charcoal flex items-center justify-center transition-all"
              >
                <FaTwitter className="text-xl" />
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-gradient-gold hover:text-charcoal flex items-center justify-center transition-all"
              >
                <FaInstagram className="text-xl" />
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-gradient-gold hover:text-charcoal flex items-center justify-center transition-all"
              >
                <FaLinkedin className="text-xl" />
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-gradient-gold hover:text-charcoal flex items-center justify-center transition-all"
              >
                <FaYoutube className="text-xl" />
              </a>
            </div>

            {/* Improved Newsletter Section */}
            <div className="bg-white/5 rounded-xl p-6 newsletter-section">
              <h3 className="font-bold text-lg mb-2">Stay Updated</h3>
              <p className="text-white/70 text-sm mb-4 subtext">
                Get cleaning tips, discounts, and exclusive offers delivered to
                your inbox.
              </p>
              <div className="subscribe-form flex flex-col sm:flex-row gap-3 mb-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  aria-label="Email for newsletter"
                  className="flex-grow px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:border-elegant-gold text-white placeholder-white/50"
                />
                <button
                  type="submit"
                  className="btn-subscribe bg-gradient-gold text-charcoal font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
              <p className="privacy-note text-white/50 text-xs">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-playfair font-bold mb-6 pb-3 border-b border-white/10">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center text-white/80 hover:text-elegant-gold transition-colors group"
                  >
                    <FaChevronRight className="text-xs mr-3 text-elegant-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-playfair font-bold mb-6 pb-3 border-b border-white/10">
              Our Services
            </h3>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="flex items-center text-white/80 hover:text-elegant-gold transition-colors group"
                  >
                    <FaChevronRight className="text-xs mr-3 text-elegant-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-playfair font-bold mb-6 pb-3 border-b border-white/10">
              Contact Us
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center mr-4 mt-1">
                  <FaPhone className="text-charcoal" />
                </div>
                <div>
                  <p className="font-bold text-lg">Call Us 24/7</p>
                  <a
                    href="tel:1-800-123-4567"
                    className="text-xl font-bold text-white hover:text-elegant-gold transition-colors"
                  >
                    1-800-123-4567
                  </a>
                  <p className="text-white/70 text-sm mt-1">
                    Emergency service available
                  </p>
                </div>
              </li>

              <li className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center mr-4 mt-1">
                  <FaEnvelope className="text-charcoal" />
                </div>
                <div>
                  <p className="font-bold">Email</p>
                  <a
                    href="mailto:info@cleansweep.com"
                    className="text-white hover:text-elegant-gold transition-colors"
                  >
                    info@cleansweep.com
                  </a>
                  <p className="text-white/70 text-sm mt-1">
                    Response within 1 hour
                  </p>
                </div>
              </li>

              <li className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center mr-4 mt-1">
                  <FaMapMarkerAlt className="text-charcoal" />
                </div>
                <div>
                  <p className="font-bold">Service Areas</p>
                  <p className="text-white">Greater Metro Area</p>
                  <p className="text-white/70 text-sm mt-1">
                    Covering 50+ mile radius
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Hours & Payment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-12 border-t border-white/10">
          <div>
            <h4 className="font-bold text-lg mb-4">Business Hours</h4>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-white/5">
                <span>Monday - Friday</span>
                <span className="font-bold">7:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span>Saturday</span>
                <span className="font-bold">8:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between py-2">
                <span>Sunday</span>
                <span className="font-bold">9:00 AM - 5:00 PM</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Accepted Payments</h4>
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-white/10 rounded-lg">Visa</div>
              <div className="px-4 py-2 bg-white/10 rounded-lg">MasterCard</div>
              <div className="px-4 py-2 bg-white/10 rounded-lg">Amex</div>
              <div className="px-4 py-2 bg-white/10 rounded-lg">PayPal</div>
              <div className="px-4 py-2 bg-white/10 rounded-lg">Apple Pay</div>
              <div className="px-4 py-2 bg-white/10 rounded-lg">Google Pay</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-dark-charcoal border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/60 text-sm text-center md:text-left mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} CleanSweep Elite Junk Removal &
              Cleaning Services. All rights reserved.
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a
                href="#"
                className="text-white/60 hover:text-elegant-gold transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-elegant-gold transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-elegant-gold transition-colors"
              >
                Cookie Policy
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-elegant-gold transition-colors"
              >
                Accessibility
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-elegant-gold transition-colors"
              >
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
