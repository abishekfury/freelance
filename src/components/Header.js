import React, { useState, useEffect } from 'react';
import { Bars3Icon, XMarkIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const openResumeModal = () => {
    setIsResumeModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100' 
        : 'bg-white/80 backdrop-blur-sm'
    }`}>
      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a 
            href="/" 
            className="text-2xl font-bold text-gray-900 hover:text-primary-600 transition-colors duration-300"
          >
            Abishek
          </a>
          
          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center space-x-8">
            {[
              { name: 'Home', id: 'hero' },
              { name: 'About', id: 'about' },
              { name: 'Services', id: 'services' },
              { name: 'Work', id: 'projects' },
              { name: 'Contact', id: 'contact' }
            ].map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="font-medium text-sm text-gray-700 hover:text-primary-600 transition-colors duration-300"
                >
                  {item.name}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={openResumeModal}
                className="font-medium text-sm text-gray-700 hover:text-primary-600 transition-colors duration-300 flex items-center gap-1"
              >
                <DocumentTextIcon className="w-4 h-4" />
                Resume
              </button>
            </li>
          </ul>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-105"
            >
              Free Consultation
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-900 hover:text-primary-600 transition-colors duration-300"
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </button>
        </nav>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="container-custom py-6">
            <ul className="space-y-4">
              {[
                { name: 'Home', id: 'hero' },
                { name: 'About', id: 'about' },
                { name: 'Services', id: 'services' },
                { name: 'Work', id: 'projects' },
                { name: 'Contact', id: 'contact' }
              ].map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left font-medium text-gray-700 hover:text-primary-600 transition-colors duration-300 py-2"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={openResumeModal}
                  className="w-full text-left font-medium text-gray-700 hover:text-primary-600 transition-colors duration-300 py-2 flex items-center gap-2"
                >
                  <DocumentTextIcon className="w-4 h-4" />
                  Resume
                </button>
              </li>
            </ul>
            <div className="mt-6">
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300"
              >
                Free Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </header>

    {/* Resume Modal — rendered OUTSIDE header to avoid stacking context issues */}
    {isResumeModalOpen && (
      <div className="fixed inset-0 z-[9999]" role="dialog" aria-modal="true">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setIsResumeModalOpen(false)}
        />
        {/* Modal Content */}
        <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div 
            className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Header Bar */}
            <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-purple-700 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <DocumentTextIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Professional Resume</h2>
                  <p className="text-white/70 text-xs">Abishek — MERN Stack Developer</p>
                </div>
              </div>
              <button
                onClick={() => setIsResumeModalOpen(false)}
                className="p-2 hover:bg-white/20 rounded-full transition-colors duration-300"
              >
                <XMarkIcon className="w-6 h-6 text-white" />
              </button>
            </div>
            
            <div className="p-5 md:p-8 max-h-[80vh] overflow-y-auto">
              {/* Profile Header */}
              <div className="text-center mb-8 pb-6 border-b-2 border-primary-100">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-3xl font-bold text-white">A</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">ABISHEK</h1>
                <p className="text-base md:text-lg text-primary-600 font-semibold mt-1">Freelance MERN Stack Developer</p>
                <div className="flex flex-wrap justify-center gap-2 mt-4 text-xs sm:text-sm text-gray-600">
                  <span className="bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-full flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                    Chennai, India
                  </span>
                  <a href="tel:+917401171934" className="bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-full hover:bg-primary-50 hover:border-primary-300 transition-colors flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/></svg>
                    +91 7401171934
                  </a>
                  <a href="https://wa.me/917401171934?text=Hi, I'm interested in your resume" target="_blank" rel="noopener noreferrer" className="bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-full hover:bg-primary-50 hover:border-primary-300 transition-colors flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-green-600" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp
                  </a>
                </div>
                <a 
                  href="https://www.linkedin.com/in/contacttoabishek" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1.5 text-primary-600 hover:text-primary-700 text-sm font-medium mt-3 hover:underline"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  linkedin.com/in/contacttoabishek
                </a>
              </div>

              {/* Professional Summary */}
              <section className="mb-6">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-primary-600">
                  <div className="w-7 h-7 bg-primary-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Professional Summary</h2>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm">
                  Freelance MERN Stack Developer with 2 years of experience building end-to-end web applications using React.js, Node.js, Express.js, and MongoDB. Currently available for freelance projects. Experienced in developing role-based dashboards, REST APIs, real-time systems, and payment integrations. Strong understanding of authentication, authorization, and scalable application architecture.
                </p>
              </section>

              {/* Technical Skills */}
              <section className="mb-6">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-primary-600">
                  <div className="w-7 h-7 bg-primary-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"/></svg>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Technical Skills</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { title: 'Frontend', skills: 'React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Axios, Responsive UI', color: 'blue' },
                    { title: 'Backend', skills: 'Node.js, Express.js, REST API, MVC Architecture', color: 'green' },
                    { title: 'Database', skills: 'MongoDB, Mongoose ODM', color: 'orange' },
                    { title: 'Auth & Security', skills: 'JWT, RBAC, Rate Limiting, Helmet', color: 'red' },
                    { title: 'Real-Time', skills: 'Socket.IO, Nodemailer, Stripe', color: 'purple' },
                    { title: 'Tools', skills: 'Git, GitHub, GitLab, Postman, VS Code', color: 'gray' },
                  ].map((item) => (
                    <div key={item.title} className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                      <h3 className="font-bold text-gray-800 text-xs uppercase tracking-wider mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-xs leading-relaxed">{item.skills}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Professional Experience */}
              <section className="mb-6">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-primary-600">
                  <div className="w-7 h-7 bg-primary-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z"/></svg>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Experience</h2>
                </div>
                <div className="bg-gradient-to-r from-primary-50 to-purple-50 border border-primary-100 rounded-xl p-4">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">Tech Analyst — MERN Stack Developer (ERP Systems)</h3>
                      <p className="text-primary-600 font-semibold text-xs mt-0.5">SRM University, Chennai</p>
                    </div>
                    <span className="bg-primary-100 text-primary-700 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap mt-1 sm:mt-0">Nov 2024 — Present</span>
                  </div>
                  <ul className="space-y-1.5 text-gray-700 text-xs mt-3">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                      Developed full-stack ERP modules for academic and administrative users.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                      Built role-based dashboards with secure authentication and authorization.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                      Integrated frontend components with backend APIs for real-time data handling.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                      Implemented CRUD workflows and optimized database performance.
                    </li>
                  </ul>
                </div>
              </section>

              {/* Projects */}
              <section className="mb-6">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-primary-600">
                  <div className="w-7 h-7 bg-primary-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z"/></svg>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Key Projects</h2>
                </div>
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">FitZone Gym Management System — MERN Stack</h3>
                  <ul className="space-y-1.5 text-gray-700 text-xs">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                      Built a complete MERN-based gym management platform with Admin, Trainer, and Member dashboards.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                      Developed frontend dashboards and integrated them with secure backend APIs.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                      Implemented online membership payments using Stripe.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                      Added real-time notifications for workout plans and payment updates.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                      Built admin dashboards for income, expenses, trainers, and memberships.
                    </li>
                  </ul>
                </div>
              </section>

              {/* Education */}
              <section className="mb-6">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-primary-600">
                  <div className="w-7 h-7 bg-primary-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"/></svg>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Education</h2>
                </div>
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Patrician College of Arts And Science</h3>
                    <p className="text-gray-600 text-xs mt-0.5">Bachelor of Computer Applications (BCA)</p>
                  </div>
                  <span className="bg-gray-200 text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap mt-2 sm:mt-0">July 2021 — Apr 2024</span>
                </div>
              </section>

              {/* CTA Buttons */}
              <div className="mt-8 pt-6 border-t-2 border-primary-100">
                <p className="text-center text-gray-500 text-xs mb-4">Interested in working together? Let's connect.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a 
                    href="https://wa.me/917401171934?text=Hi Abishek! I saw your resume and I'd like to discuss a project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Hire Me on WhatsApp
                  </a>
                  <a 
                    href="tel:+917401171934"
                    className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/></svg>
                    Call Me
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default Header;