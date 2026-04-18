import React from 'react';
import { ArrowUpIcon } from '@heroicons/react/24/outline';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      <div className="container-custom relative z-10 py-16">
        {/* Main Footer Content */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Freelance developer ready to<br />bring your project to life.
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
            One developer. End-to-end ownership. Real results.
          </p>
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Start Project
          </button>
        </div>
        
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Abishek</h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Freelance MERN stack developer creating high-performance web applications that help businesses grow and scale.
            </p>
            <div className="text-gray-400 text-sm">
              <p><a href="https://wa.me/917401171934" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp: +91 74011 71934</a></p>
              <p><a href="tel:+917401171934" className="hover:text-white transition-colors">Call: +91 74011 71934</a></p>
              <p>Chennai, Tamil Nadu, India</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              <li><button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white transition-colors duration-300 text-left">Web Development</button></li>
              <li><button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white transition-colors duration-300 text-left">UI/UX Design</button></li>
              <li><button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white transition-colors duration-300 text-left">Brand Identity</button></li>
              <li><button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white transition-colors duration-300 text-left">SEO Optimization</button></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white transition-colors duration-300 text-left">About Me</button></li>
              <li><button onClick={() => scrollToSection('projects')} className="text-gray-400 hover:text-white transition-colors duration-300 text-left">Portfolio</button></li>
              <li><button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-white transition-colors duration-300 text-left">Services</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-white transition-colors duration-300 text-left">Contact</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Chennai, Tamil Nadu, India</li>
              <li><a href="https://wa.me/917401171934" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">💬 WhatsApp</a></li>
              <li><a href="tel:+917401171934" className="hover:text-white transition-colors duration-300">📞 +91 74011 71934</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Abishek · Chennai, Tamil Nadu · All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="https://wa.me/917401171934" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">WhatsApp</a>
              <a href="https://www.linkedin.com/in/contacttoabishek" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">LinkedIn</a>
              <button 
                onClick={scrollToTop}
                className="text-gray-400 hover:text-white transition-colors duration-300 text-sm flex items-center gap-1"
              >
                <ArrowUpIcon className="w-4 h-4" />
                Back to Top
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;