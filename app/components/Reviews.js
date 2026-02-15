"use client";

import {
  FaStar,
  FaStarHalfAlt,
  FaQuoteLeft,
  FaPhone,
  FaArrowRight,
} from "react-icons/fa";

export default function Reviews() {
  const reviews = [
    {
      name: "Michael Thompson",
      rating: 5,
      date: "2 weeks ago",
      text: "They removed an entire garage full of junk in under 2 hours. Professional, fast, and affordable. Will definitely use again!",
      service: "Junk Removal",
    },
    {
      name: "Sarah Johnson",
      rating: 5,
      date: "1 month ago",
      text: "Needed emergency carpet cleaning after a pipe burst. They came same day and did an amazing job. Carpets look brand new!",
      service: "Carpet Cleaning",
    },
    {
      name: "Robert Chen",
      rating: 4.5,
      date: "3 weeks ago",
      text: "Great house cleaning service. They were thorough and attention to detail was impressive. Would recommend to anyone.",
      service: "House Cleaning",
    },
  ];

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="text-yellow-500" />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-yellow-500" />);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaStar key={`empty-${i}`} className="text-gray-300" />);
    }

    return stars;
  };

  return (
    <section id="reviews" className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <div className="gold-divider mx-auto"></div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-charcoal mb-6">
            Customer Reviews
          </h2>
          <p className="text-slate text-lg max-w-2xl mx-auto font-cormorant">
            See what our customers are saying about our premium services.
          </p>
        </div>

        {/* Google Reviews Embed */}
        <div className="mb-16 bg-gradient-to-r from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-elegant border border-blue-100">
          <div className="flex flex-col md:flex-row items-center justify-between mb-10">
            <div className="flex items-center mb-6 md:mb-0">
              <div className="bg-white p-4 rounded-2xl shadow-lg mr-6">
                <svg
                  className="w-12 h-12 text-blue-600"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-3xl font-playfair font-bold text-charcoal mb-2">
                  Google Reviews
                </h3>
                <div className="flex items-center">
                  <div className="flex mr-4">{renderStars(4.8)}</div>
                  <div>
                    <span className="font-bold text-2xl text-charcoal">
                      4.8
                    </span>
                    <span className="text-slate ml-1">/5</span>
                    <span className="text-slate ml-2">(247 reviews)</span>
                  </div>
                </div>
              </div>
            </div>
            <a
              href="https://g.page/r/CfqhR3bTgQI8EAg/review"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center px-8 py-4"
            >
              <svg
                className="w-5 h-5 mr-3"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                  clipRule="evenodd"
                ></path>
              </svg>
              Leave a Review
            </a>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-elegant p-6 hover:shadow-elegant-lg transition-shadow duration-300 border border-gray-100"
              >
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-primary to-primary-dark rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-montserrat font-bold text-charcoal text-lg">
                      {review.name}
                    </h4>
                    <div className="flex items-center">
                      <div className="flex mr-3">
                        {renderStars(review.rating)}
                      </div>
                      <span className="text-sm text-slate">{review.date}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <FaQuoteLeft className="text-elegant-gold/30 text-3xl mb-4" />
                  <p className="text-slate leading-relaxed font-cormorant text-lg">
                    {review.text}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <span className="inline-block bg-gradient-to-r from-elegant-gold/10 to-primary/10 text-charcoal font-semibold text-sm px-4 py-2 rounded-full">
                    {review.service}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://search.google.com/local/reviews?placeid=ChIJD7jpkqkZwokR0V7bB6iQYQY"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-montserrat font-semibold text-lg"
            >
              View all 247 reviews on Google
              <FaArrowRight className="ml-3" />
            </a>
          </div>
        </div>

        {/* CTA Section - "Ready to Reclaim Your Space?" */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal to-dark-charcoal">
            <div className="absolute inset-0 bg-[url('/images/dots.svg')] opacity-5"></div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-elegant-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-sage/10 rounded-full blur-3xl"></div>

          <div className="relative p-12 md:p-16 text-center text-white">
            <h3 className="text-4xl md:text-5xl font-playfair font-bold mb-8">
              Ready to Reclaim Your Space?
            </h3>
            <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto font-cormorant leading-relaxed">
              Join hundreds of satisfied customers who have chosen CleanSweep
              Elite for their junk removal and cleaning needs. Experience
              premium service today.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="tel:1-800-123-4567"
                className="btn-gold group flex items-center justify-center text-lg py-4 px-10 min-w-[250px]"
              >
                <FaPhone className="mr-3" />
                Call Now: 1-800-123-4567
              </a>
              <a
                href="#estimator"
                className="bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/30 font-montserrat font-bold py-4 px-10 rounded-full transition duration-300 flex items-center justify-center text-lg min-w-[250px]"
              >
                Get Instant Price Estimate
              </a>
            </div>

            {/* Additional trust indicators */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-elegant-gold mb-2">
                  24/7
                </div>
                <p className="text-white/80">Emergency Service</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-elegant-gold mb-2">
                  100%
                </div>
                <p className="text-white/80">Satisfaction Guarantee</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-elegant-gold mb-2">
                  Free
                </div>
                <p className="text-white/80">No-Obligation Quotes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
