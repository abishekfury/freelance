import React, { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const WebsiteBriefForm = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    whatsappNumber: '',
    businessDescription: '',
    primaryService: '',
    websiteGoal: '',
    primaryAction: '',
    contentReady: '',
    referenceWebsites: '',
    pages: [],
    budget: '',
    deadline: '',
    additionalInfo: ''
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        pages: checked 
          ? [...prev.pages, value]
          : prev.pages.filter(page => page !== value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const message = `Website Brief - ${formData.businessName || 'New Project'}

Name: ${formData.name}
Business: ${formData.businessName}
WhatsApp: ${formData.whatsappNumber}

Business Description:
${formData.businessDescription}

Primary Service:
${formData.primaryService}

Website Goal: ${formData.websiteGoal}
Primary Action: ${formData.primaryAction}
Content Ready: ${formData.contentReady}

Reference Sites: ${formData.referenceWebsites || 'None specified'}

Required Pages:
${formData.pages.length > 0 ? formData.pages.join(', ') : 'Not specified'}

Budget: ${formData.budget}
Deadline: ${formData.deadline}

Additional Info:
${formData.additionalInfo || 'None'}

---
Sent via Abishek's Portfolio Website`;

    // Encode message for WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/917401171934?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Call onSubmit if provided
    if (onSubmit) {
      onSubmit(formData);
    }
    
    // Close form
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Quick Website Brief</h2>
            <p className="text-gray-600 text-sm mt-1">
              Fill this quick 2-min form so I can understand your business and build your website.
            </p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              What's your name? <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Your full name"
            />
          </div>

          {/* Business Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              What's your business name?
            </label>
            <input
              type="text"
              name="businessName"
              value={formData.businessName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Your business/company name"
            />
          </div>

          {/* WhatsApp Number */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              What's your WhatsApp number? <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="whatsappNumber"
              value={formData.whatsappNumber}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="+91 XXXXX XXXXX"
            />
          </div>

          {/* Business Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              What does your business do? (Brief description)
            </label>
            <textarea
              name="businessDescription"
              value={formData.businessDescription}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Describe your business in 2-3 sentences"
            />
          </div>

          {/* Primary Service */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              What service or product do you primarily offer?
            </label>
            <input
              type="text"
              name="primaryService"
              value={formData.primaryService}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Your main service/product"
            />
          </div>



          {/* Primary Action */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              What primary action should users take on your website?
            </label>
            <div className="space-y-2">
              {[
                'WhatsApp Message',
                'Direct Call',
                'Fill Contact Form'
              ].map((option) => (
                <label key={option} className="flex items-center">
                  <input
                    type="radio"
                    name="primaryAction"
                    value={option}
                    onChange={handleInputChange}
                    className="mr-3 text-blue-600"
                  />
                  <span className="text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Content Ready */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Do you have a logo and content (text, images) ready?
            </label>
            <div className="space-y-2">
              {['Yes', 'No'].map((option) => (
                <label key={option} className="flex items-center">
                  <input
                    type="radio"
                    name="contentReady"
                    value={option}
                    onChange={handleInputChange}
                    className="mr-3 text-blue-600"
                  />
                  <span className="text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Reference Websites */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Any reference websites you like? (Paste link to the website)
            </label>
            <input
              type="url"
              name="referenceWebsites"
              value={formData.referenceWebsites}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="https://example.com"
            />
          </div>





          {/* Deadline */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              When do you need the website done?
            </label>
            <div className="space-y-2">
              {[
                '2–3 days (Urgent)',
                '1 week',
                'Flexible (No immediate deadline)'
              ].map((option) => (
                <label key={option} className="flex items-center">
                  <input
                    type="radio"
                    name="deadline"
                    value={option}
                    onChange={handleInputChange}
                    className="mr-3 text-blue-600"
                  />
                  <span className="text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Anything else you want to mention or specify for your project?
            </label>
            <textarea
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Any special requirements, features, or questions..."
            />
          </div>

          {/* Submit Button */}
          <div className="pt-6 border-t">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Send Brief via WhatsApp
            </button>
            <p className="text-xs text-gray-500 text-center mt-2">
              This will open WhatsApp with your project details formatted for easy review
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WebsiteBriefForm;