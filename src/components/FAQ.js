import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "Do you work with clients outside India?",
      answer: "Yes — I work remotely with clients globally. Most collaboration happens asynchronously, with video calls when it's useful. Time zones haven't been a problem yet."
    },
    {
      question: "How do payments work?",
      answer: "Fixed-price projects: 50% upfront, 50% on delivery. Monthly retainers are billed at the start of each month. Payments accepted via bank transfer, UPI, or Razorpay."
    },
    {
      question: "How long does a typical project take?",
      answer: "A standard website: 2–4 weeks. A full-stack web app: 4–10 weeks depending on complexity. I'll give you a realistic timeline in the proposal, not an optimistic one."
    },
    {
      question: "Do you only do web development, or design too?",
      answer: "Both. I handle end-to-end — from brand identity and UI/UX design to full-stack development. You won't need to manage a separate designer and developer."
    },
    {
      question: "Are websites SEO-optimized?",
      answer: "Yes, basic SEO is always included: Structured data (Schema.org), meta tags, sitemap, performance optimization, and mobile responsive design."
    },
    {
      question: "Do you offer in-person consultations?",
      answer: "Yes, personal meetings can be arranged if necessary. However, we primarily work digitally via video calls — flexible to your schedule."
    },
    {
      question: "What technologies do you use?",
      answer: "Frontend: React.js, Tailwind CSS, HTML5/CSS3. Backend: Node.js, Express.js, REST APIs. Database: MongoDB, Mongoose. E-commerce: Shopify. Other: Git, JWT, Material UI."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Frequently Asked
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Questions & <span className="text-yellow-600">Answers</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Get quick answers to common questions about working together, processes, and what to expect.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 last:border-b-0">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left py-6 flex items-center justify-between group focus:outline-none"
              >
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-yellow-600 transition-colors pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openFAQ === index ? (
                    <ChevronUpIcon className="w-5 h-5 text-yellow-600" />
                  ) : (
                    <ChevronDownIcon className="w-5 h-5 text-gray-500 group-hover:text-yellow-600 transition-colors" />
                  )}
                </div>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openFAQ === index ? 'max-h-96 pb-6' : 'max-h-0'
              }`}>
                <div className="text-gray-600 leading-relaxed pr-8">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 bg-gray-50 rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6">
            I'm happy to answer any specific questions about your project or working together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+917401171934"
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
            >
              📞 Call me
            </a>
            <a 
              href="https://wa.me/917401171934"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-yellow-600 text-yellow-600 hover:bg-yellow-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
            >
              WhatsApp me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;