import React from 'react';

const About = () => {
  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Freelancer Available
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Hi, I'm Abishek — a freelance<br />
            MERN stack developer<br />
            ready for your project
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            I'm currently available as a freelance developer to help founders and businesses build fast, scalable web applications. From concept to deployment, I handle the entire development process.
          </p>
        </div>
        
        {/* Extended Bio Section */}
        <div className="max-w-4xl mx-auto bg-gray-50 rounded-3xl p-12 mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Me as Your Freelancer?</h3>
          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              As a freelance developer, I've shipped live projects — from hostel booking platforms to e-commerce storefronts. I bring dedication and personal attention to every project with clean code, modern design, and realistic timelines.
            </p>
            <p>
              Based in Chennai, Tamil Nadu, I work remotely with clients across India and globally. I specialize in full-stack MERN development (React, Node.js, MongoDB, Express) and can take your project from idea to live product.
            </p>
            <p>
              💼 <strong>Currently Available for Freelance Projects</strong> - Whether you need a complete web application, API development, or frontend implementation, I'm ready to help you achieve your goals.
            </p>
          </div>
        </div>

        {/* Freelancer Skills Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">My Freelance Expertise</h3>
            <p className="text-lg text-gray-600">Technologies and skills I bring to your project</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h4 className="text-xl font-bold text-gray-900 mb-4">🔧 Technical Stack</h4>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">React.js</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Node.js</span>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">MongoDB</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Express.js</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">Tailwind CSS</span>
                  <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">JWT Auth</span>
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">REST APIs</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h4 className="text-xl font-bold text-gray-900 mb-4">💼 Freelance Services</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Full-Stack Web Applications
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  API Development & Integration
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Database Design & Management
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Frontend Development
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Project Consultation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;