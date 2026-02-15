"use client";

import {
  FaTrashAlt,
  FaHome,
  FaCouch,
  FaLeaf,
  FaUsers,
  FaStar,
} from "react-icons/fa";

export default function Services() {
  const services = [
    {
      icon: <FaTrashAlt className="text-4xl" />,
      title: "Luxury Junk Removal",
      description:
        "Discreet and efficient removal of unwanted items with environmentally conscious disposal methods.",
      features: [
        "White-Glove Service",
        "Eco-Friendly Disposal",
        "Same-Day Clearance",
        "Heavy Item Handling",
      ],
      price: "From $299",
      accentColor: "from-charcoal to-slate",
    },
    {
      icon: <FaHome className="text-4xl" />,
      title: "Executive Home Cleaning",
      description:
        "Comprehensive deep cleaning using premium products and attention to every detail.",
      features: [
        "Deep Sanitization",
        "Premium Products",
        "Custom Plans",
        "Regular Maintenance",
      ],
      price: "From $399",
      accentColor: "from-taupe to-charcoal",
    },
    {
      icon: <FaCouch className="text-4xl" />,
      title: "Premium Carpet Care",
      description:
        "Professional carpet and upholstery cleaning with advanced steam technology.",
      features: [
        "Steam Cleaning",
        "Stain Protection",
        "Odor Elimination",
        "Fabric Guard",
      ],
      price: "From $249",
      accentColor: "from-sage to-taupe",
    },
  ];

  return (
    <section id="services" className="section-padding bg-cream">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="gold-divider"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-charcoal mb-6 heading-with-line">
            Curated Service Portfolio
          </h2>
          <p className="text-slate text-lg max-w-2xl mx-auto font-cormorant leading-relaxed">
            Each service is meticulously designed to deliver exceptional
            results, combining traditional craftsmanship with modern techniques
            for the ultimate cleaning experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-elegant group hover:transform hover:-translate-y-2 transition-all duration-500"
            >
              {/* Service Header */}
              <div
                className={`bg-gradient-to-r ${service.accentColor} p-8 relative overflow-hidden`}
              >
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                    <FaStar className="text-elegant-gold" />
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-20 h-20 rounded-2xl bg-cream/10 backdrop-blur-sm flex items-center justify-center mr-6 group-hover:scale-110 transition-transform">
                    <div className="text-elegant-gold">{service.icon}</div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-playfair font-bold text-cream mb-2">
                      {service.title}
                    </h3>
                    <div className="flex items-center">
                      <span className="text-elegant-gold font-montserrat font-bold text-xl">
                        {service.price}
                      </span>
                      <span className="text-cream/70 ml-2 text-sm">
                        starting price
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Content */}
              <div className="p-8">
                <p className="text-slate mb-8 leading-relaxed font-cormorant text-lg">
                  {service.description}
                </p>

                <div className="space-y-4 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center mr-4">
                        <div className="w-2 h-2 bg-charcoal rounded-full"></div>
                      </div>
                      <span className="font-montserrat font-medium text-charcoal">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-cream">
                  <a
                    href="#estimator"
                    className="btn-elegant w-full text-center group"
                  >
                    Customize This Service
                    <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="bg-white rounded-2xl shadow-elegant p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center mx-auto mb-6">
                <FaLeaf className="text-2xl text-charcoal" />
              </div>
              <h4 className="font-playfair font-bold text-charcoal text-xl mb-4">
                Eco-Conscious
              </h4>
              <p className="text-slate font-cormorant">
                We prioritize environmentally friendly products and sustainable
                disposal methods.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center mx-auto mb-6">
                <FaUsers className="text-2xl text-charcoal" />
              </div>
              <h4 className="font-playfair font-bold text-charcoal text-xl mb-4">
                Trained Professionals
              </h4>
              <p className="text-slate font-cormorant">
                Our team undergoes extensive training in premium cleaning
                techniques and customer service.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center mx-auto mb-6">
                <FaStar className="text-2xl text-charcoal" />
              </div>
              <h4 className="font-playfair font-bold text-charcoal text-xl mb-4">
                Quality Guarantee
              </h4>
              <p className="text-slate font-cormorant">
                Every service comes with our 100% satisfaction guarantee and
                follow-up support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
