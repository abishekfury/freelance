import React, { useState } from 'react';
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline';
import WebsiteBriefForm from './WebsiteBriefForm';

const Contact = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleBriefSubmit = (briefData) => {
    // Handle brief submission (e.g., send to API or email service)
  };

  const openBriefForm = () => {
    setIsFormOpen(true);
  };

  return (
    <section id="contact" className="section-padding bg-gray-50 relative overflow-hidden">
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Let's Connect
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Let's build something together
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            I take on a limited number of projects each month so every client gets my full attention. If you have a project in mind, drop me a message — I'll get back within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Ready to get started?
              </h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                Tell me a bit about your project — what you're building, where you're stuck, or what you want to improve. I'll get back to you within 24 hours with honest thoughts and next steps.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 flex-shrink-0 mt-1">
                  <EnvelopeIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-600">abishekedu123@gmail.com</p>
                  <p className="text-sm text-gray-500 mt-1">I'll respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 flex-shrink-0 mt-1">
                  <PhoneIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">WhatsApp / Call</h4>
                  <p className="text-gray-600">+91 74011 71934</p>
                  <p className="text-sm text-gray-500 mt-1">Available Mon-Fri 9am to 6pm IST</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 flex-shrink-0 mt-1">
                  <MapPinIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">Location</h4>
                  <p className="text-gray-600">Chennai, Tamil Nadu, India</p>
                  <p className="text-sm text-gray-500 mt-1">Working with clients globally</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Start Your Project
            </h3>
            <p className="text-gray-600 mb-8">
              Choose how you'd like to get started. The brief form helps me understand your project better and provide accurate pricing.
            </p>
            
            <div className="space-y-4">
              {/* Website Brief Form Button */}
              <button 
                onClick={openBriefForm}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3"
              >
                📝 Fill Website Brief (2 min)
              </button>
              
              {/* Direct WhatsApp */}
              <a 
                href="https://wa.me/917401171934?text=Hi Abishek! I'm interested in discussing a website project. Can we talk?"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3"
              >
                💬 Quick WhatsApp Message
              </a>
              
              {/* Call Button */}
              <a 
                href="tel:+917401171934"
                className="w-full border-2 border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3"
              >
                📞 Call Directly
              </a>
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>💡 Recommended:</strong> Fill the brief form for faster, more accurate quotes and better project planning.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Website Brief Form Modal */}
      <WebsiteBriefForm 
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleBriefSubmit}
      />
    </section>
  );
};

export default Contact;