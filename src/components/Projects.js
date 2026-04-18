import React from 'react';
import { EyeIcon } from '@heroicons/react/24/outline';

const Projects = () => {
  const projects = [
    {
      title: "Shreenithila Ladies Hostel",
      category: "Web Development · Brand Identity", 
      description: "A complete web presence for a ladies' hostel in Chennai — designed to build trust with parents and ease enquiries for the management. Clean, professional design with clear room details, amenities, contact flow, and Google Maps integration.",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      gradient: "from-green-500 to-emerald-500",
      url: "https://shreenithiladieshostel.com/",
      status: "Live Site"
    },
    {
      title: "Shreenithi Hostel — Booking Platform",
      category: "Web Development", 
      description: "A full-featured hostel booking and management site currently in development. Room availability display, enquiry system, and mobile-first design built on a modern React stack.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      gradient: "from-blue-500 to-cyan-500",
      url: "https://shreenithihostel.netlify.app/",
      status: "In Progress"
    },
    {
      title: "Raju Rapse",
      category: "Full-Stack MERN",
      description: "Full-stack MERN application with separate dashboards for admins, trainers, and members. Includes payment integration, workout planning, financial reporting, and real-time communication tools.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      gradient: "from-orange-500 to-red-500",
      url: "https://rajurapse.netlify.app",
      status: "Portfolio"
    },
    {
      title: "Client Tracking", 
      category: "Web Application",
      description: "Client tracking and management platform built with modern web technologies. Features include client management, project tracking, and comprehensive reporting dashboards for business operations.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      gradient: "from-purple-500 to-indigo-500",
      url: "https://clienttracking.netlify.app",
      status: "Portfolio"
    }
  ];

  return (
    <section id="projects" className="section-padding bg-gray-900 text-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-32 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
            Recent Work
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Real projects.<br />
            Real results.
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Here's a selection of work I've shipped — each one built to solve a specific problem, not just win a design award.
          </p>
        </div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 border border-gray-700 hover:border-purple-500/50"
            >
              {/* Project Image */}
              <div className="h-48 bg-gray-100 relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                
                {/* View Project Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg"
                  >
                    <EyeIcon className="w-4 h-4" />
                    View Project
                  </a>
                </div>
              </div>
              
              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-purple-400 text-xs font-semibold uppercase tracking-wider bg-purple-500/20 px-2 py-1 rounded">
                    {project.category}
                  </span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${
                    project.status === 'Live Site' ? 'bg-green-500/20 text-green-400' :
                    project.status === 'In Progress' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-purple-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <a 
            href="https://wa.me/917401171934?text=Hi Abishek! I'd like to discuss a project."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-block"
          >
            Discuss Your Project →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;