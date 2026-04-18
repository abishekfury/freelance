import React from 'react';
import { ShoppingBagIcon, MagnifyingGlassIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

const AdditionalServices = () => {
  const services = [
    {
      icon: <ShoppingBagIcon className="w-8 h-8" />,
      title: "Shopify / E-commerce",
      description: "Conversion-optimised Shopify stores built from scratch or redesigned for better performance. Custom themes, smooth checkout flows, and analytics ready to go.",
      features: ["Custom Shopify Themes", "Checkout Optimization", "Payment Integration", "Analytics Setup"]
    },
    {
      icon: <MagnifyingGlassIcon className="w-8 h-8" />,
      title: "SEO",
      description: "Technical SEO, on-page optimisation, and keyword strategy to help your business rank where it matters — and bring in traffic that actually converts.",
      features: ["Technical SEO", "On-page Optimization", "Keyword Strategy", "Performance Tracking"]
    },
    {
      icon: <ArrowPathIcon className="w-8 h-8" />,
      title: "Ongoing Retainer",
      description: "Need a long-term development and design partner? Monthly retainers cover continued improvements, new features, and strategic support — so your site never goes stale.",
      features: ["Monthly Support", "Feature Updates", "Strategic Guidance", "Priority Access"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            More Services
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Complete Digital Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From e-commerce to SEO to long-term partnerships — I offer the full range of services to grow your digital presence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:border-blue-200 transition-all duration-300 text-center group hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              {/* Features */}
              <div className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center justify-center gap-2 text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              {/* CTA */}
              <div className="mt-8">
                <button 
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors duration-300 group-hover:underline"
                >
                  Get Started →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-blue-600 text-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Need a custom solution?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Every project is different. Let's discuss your specific needs and create a tailored approach that fits your goals and budget.
            </p>
            <button 
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-3 rounded-full font-semibold transition-all duration-300"
            >
              Let's Talk
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdditionalServices;