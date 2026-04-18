import React from 'react';

const CTASection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-accent-600 text-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      
      <div className="container-custom relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl text-primary-100 mb-8 leading-relaxed max-w-3xl mx-auto">
            Tell me a bit about your project — what you're building, where you're stuck, or what you want to improve. I'll get back to you within 24 hours with honest thoughts and next steps.
          </p>
          <p className="text-lg text-primary-200 mb-12 font-medium">
            No commitment needed. Just a conversation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button 
              onClick={scrollToContact}
              className="bg-white text-primary-600 hover:bg-gray-50 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start a Project →
            </button>
            <div className="flex items-center gap-4 text-primary-100">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm">Available for new projects</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-primary-300"></div>
              <div className="text-sm">Response within 24hrs</div>
            </div>
          </div>
          
          {/* Contact Quick Links */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12 text-primary-200">
            <a 
              href="https://wa.me/917401171934?text=Hi Abishek! I'd like to discuss a project."
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-2"
            >
              💬 WhatsApp: +91 74011 71934
            </a>
            <a 
              href="tel:+917401171934"
              className="hover:text-white transition-colors flex items-center gap-2"
            >
              📞 Call: +91 74011 71934
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;