"use client";

import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function GallerySection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Sample images - replace these with your actual images
  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&auto=format&fit=crop",
      alt: "Professional cleaning truck with CleanSweep Elite branding",
      category: "Our Trucks",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w-800&auto=format&fit=crop",
      alt: "Professional cleaning equipment and supplies",
      category: "Cleaning Equipment",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1600585154340-963ed7476d06?w=800&auto=format&fit=crop",
      alt: "Clean and organized living room after our service",
      category: "Results",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&auto=format&fit=crop",
      alt: "Team of professional cleaners in uniform",
      category: "Our Team",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&auto=format&fit=crop",
      alt: "Commercial office cleaning in progress",
      category: "Commercial Cleaning",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop",
      alt: "Junk removal service at work",
      category: "Junk Removal",
    },
  ];

  const categories = [
    { name: "Our Trucks", count: 3 },
    { name: "Cleaning", count: 2 },
    { name: "Results", count: 1 },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <section
      id="gallery"
      className="py-16 bg-gradient-to-b from-white to-sage/20"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-playfair font-bold text-charcoal mb-4">
            Our Work & Equipment
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take a look at our professional fleet and see the quality of our
            work.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Categories & Info */}
          <div className="lg:col-span-1">
            {/* Categories Stats */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h3 className="text-2xl font-bold text-charcoal mb-6">
                Our Portfolio
              </h3>
              <div className="space-y-6">
                {categories.map((category, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                  >
                    <span className="text-lg font-medium text-gray-700">
                      {category.name}
                    </span>
                    <span className="text-elegant-gold font-bold text-xl">
                      {category.count}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Total Images</span>
                  <span className="font-bold">{images.length}</span>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-sage/10 to-elegant-gold/10 rounded-xl p-6 border border-sage/20">
              <h4 className="font-bold text-lg text-charcoal mb-3">
                Need Professional Cleaning?
              </h4>
              <p className="text-gray-600 mb-4">Call us for a free estimate</p>
              <a
                href="tel:1-800-123-4567"
                className="inline-flex items-center justify-center bg-gradient-gold text-charcoal font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-all w-full"
              >
                <span className="mr-2">📞</span>
                1-800-123-4567
              </a>
            </div>
          </div>

          {/* Right Column - Image Gallery */}
          <div className="lg:col-span-2">
            {/* Image Carousel */}
            <div className="relative bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Main Image */}
              <div className="relative h-96 md:h-[500px] overflow-hidden">
                <img
                  src={images[currentSlide].src}
                  alt={images[currentSlide].alt}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />

                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all"
                  aria-label="Previous image"
                >
                  <FaChevronLeft className="text-charcoal" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all"
                  aria-label="Next image"
                >
                  <FaChevronRight className="text-charcoal" />
                </button>

                {/* Image Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <div className="text-white">
                    <span className="inline-block bg-elegant-gold text-charcoal px-3 py-1 rounded-full text-sm font-bold mb-2">
                      {images[currentSlide].category}
                    </span>
                    <h4 className="text-xl font-bold">
                      Image {currentSlide + 1} of {images.length}
                    </h4>
                  </div>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="p-4 bg-gray-50">
                <div className="flex space-x-3 overflow-x-auto pb-2">
                  {images.map((image, index) => (
                    <button
                      key={image.id}
                      onClick={() => setCurrentSlide(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        currentSlide === index
                          ? "border-elegant-gold ring-2 ring-elegant-gold/30"
                          : "border-transparent hover:border-gray-300"
                      }`}
                      aria-label={`View image ${index + 1}`}
                    >
                      <img
                        src={image.src}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                {/* Slide Counter */}
                <div className="flex items-center justify-between mt-4 px-2">
                  <span className="text-sm text-gray-500">
                    {currentSlide + 1} / {images.length}
                  </span>
                  <div className="flex space-x-2">
                    <button
                      onClick={prevSlide}
                      className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                      aria-label="Previous"
                    >
                      <FaChevronLeft className="text-gray-600" />
                    </button>
                    <button
                      onClick={nextSlide}
                      className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                      aria-label="Next"
                    >
                      <FaChevronRight className="text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Gallery Description */}
            <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-2xl font-bold text-charcoal mb-4">
                Professional Quality & Equipment
              </h3>
              <p className="text-gray-600 mb-4">
                Our state-of-the-art equipment and trained professionals ensure
                the highest quality cleaning and junk removal services. We
                invest in the best tools to deliver exceptional results for
                every job.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <span className="px-4 py-2 bg-sage/10 text-sage-dark rounded-full text-sm font-medium">
                  Industrial-grade equipment
                </span>
                <span className="px-4 py-2 bg-elegant-gold/10 text-charcoal rounded-full text-sm font-medium">
                  Eco-friendly products
                </span>
                <span className="px-4 py-2 bg-charcoal/10 text-charcoal rounded-full text-sm font-medium">
                  Fully licensed & insured
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
