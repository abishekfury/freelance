import React from 'react';
import { CheckIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "₹10k",
      color: "green",
      bgColor: "from-green-50 to-emerald-50",
      borderColor: "border-green-200",
      buttonColor: "bg-green-600 hover:bg-green-700",
      textColor: "text-green-600",
      tagline: "Good as entry offer",
      emoji: "🟢",
      features: [
        "Static pages",
        "Mobile responsive", 
        "Contact form",
        "3–5 pages"
      ]
    },
    {
      name: "Standard", 
      price: "₹25k–₹30k",
      color: "blue",
      bgColor: "from-blue-50 to-indigo-50", 
      borderColor: "border-blue-200",
      buttonColor: "bg-blue-600 hover:bg-blue-700",
      textColor: "text-blue-600",
      tagline: "Most Popular",
      emoji: "🔵",
      popular: true,
      features: [
        "React frontend",
        "Backend APIs", 
        "Database",
        "Admin panel (basic)"
      ]
    },
    {
      name: "Premium",
      price: "₹50k–₹70k", 
      color: "red",
      bgColor: "from-rose-50 to-pink-50",
      borderColor: "border-rose-200", 
      buttonColor: "bg-rose-600 hover:bg-rose-700",
      textColor: "text-rose-600",
      tagline: "This is your real profit zone",
      emoji: "🔴",
      features: [
        "Full system",
        "Authentication",
        "Advanced dashboard", 
        "Payment integration",
        "Performance + basic SEO"
      ]
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Transparent Pricing
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Simple, <span className="text-purple-600">Honest</span> Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Fixed-price projects with no hidden fees. Choose the package that fits your needs and budget.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`
                relative rounded-2xl p-8 border-2 ${plan.borderColor} 
                bg-gradient-to-b ${plan.bgColor} 
                hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2
                ${plan.popular ? 'scale-105 shadow-lg' : ''}
              `}
            >
              {/* Badge for most popular */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="text-2xl">{plan.emoji}</span>
                  <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                </div>
                
                <div className={`text-4xl font-bold mb-3 ${plan.textColor}`}>
                  {plan.price}
                </div>
                
                <p className="text-sm text-gray-600 font-medium">
                  👉 {plan.tagline}
                </p>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3">
                    <CheckIcon className={`w-5 h-5 ${plan.textColor}`} />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button 
                onClick={scrollToContact}
                className={`
                  w-full ${plan.buttonColor} text-white py-4 px-6 rounded-xl font-semibold 
                  transition-all duration-300 transform hover:scale-105 
                  flex items-center justify-center gap-2
                `}
              >
                Get Started
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-16">
          <div className="bg-gray-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need something custom?
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Every project is unique. If none of these packages fit your exact needs, let's discuss a custom solution tailored to your specific requirements and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={scrollToContact}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
              >
                Discuss Custom Project
              </button>
              <a 
                href="https://wa.me/917401171934"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
              >
                WhatsApp Me
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-16">
          <div className="bg-gray-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need something custom?
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Every project is unique. If none of these packages fit your exact needs, let's discuss a custom solution tailored to your specific requirements and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={scrollToContact}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
              >
                Discuss Custom Project
              </button>
              <a 
                href="https://wa.me/917401171934"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
              >
                WhatsApp Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;