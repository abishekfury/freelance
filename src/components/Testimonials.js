import React from 'react';
import { ChatBubbleLeftIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CEO, TechStart",
      company: "TechStart Inc.",
      text: "Working with this team transformed our online presence completely. Our conversion rate increased by 40% within the first month.",
      avatar: "SC",
      rating: 5
    },
    {
      name: "Marcus Rodriguez", 
      role: "Marketing Director",
      company: "GrowthCo",
      text: "The attention to detail and strategic approach to our website redesign exceeded all expectations. Highly recommend!",
      avatar: "MR",
      rating: 5
    },
    {
      name: "Emily Johnson",
      role: "Founder",
      company: "InnovateLab",
      text: "Professional, creative, and results-driven. The team delivered exactly what we needed to scale our business online.",
      avatar: "EJ", 
      rating: 5
    }
  ];

  const companies = [
    { name: "Coinrail", logo: "C" },
    { name: "Shopify", logo: "S" },
    { name: "Pitch", logo: "P" },
    { name: "Webflow", logo: "W" },
    { name: "Airtable", logo: "A" },
    { name: "Network", logo: "N" }
  ];

  return (
    <>
      {/* Testimonials Section */}
      <section id="testimonials" className="section-padding bg-gray-900 text-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10"></div>
        <div className="absolute top-32 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Trusted By The World's Fastest<br />
              Growing Companies
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              See what our clients say about working with us and the results we've achieved together.
            </p>
          </div>
          
          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
                {/* Quote */}
                <ChatBubbleLeftIcon className="w-10 h-10 text-primary-400 mb-6" />
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIconSolid key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                
                {/* Testimonial Text */}
                <blockquote className="text-gray-200 leading-relaxed mb-6">
                  "{testimonial.text}"
                </blockquote>
                
                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Company Logos */}
          <div className="mt-16 pt-12 border-t border-white/10">
            <p className="text-center text-gray-400 mb-8">Trusted by industry leaders</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {companies.map((company, index) => (
                <div key={index} className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-300">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-sm">{company.logo}</span>
                  </div>
                  <span className="font-semibold">{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Ready to transform your<br />
              digital presence?
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Let's discuss your project and see how we can help your business grow online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Start Your Project
              </button>
              <button className="border-2 border-gray-300 hover:border-primary-600 text-gray-700 hover:text-primary-600 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300">
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;