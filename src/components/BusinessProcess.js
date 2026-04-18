import React from 'react';

const BusinessProcess = () => {
  const processImages = [
    {
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Team Collaboration"
    },
    {
      image: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", 
      title: "Strategic Planning"
    },
    {
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Project Management"
    },
    {
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Creative Development"
    },
    {
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Analysis & Research"
    }
  ];

  return (
    <section id="process" className="py-20 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            My Process
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 max-w-3xl mx-auto">
            How I work — and why it's different
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            No surprise invoices. No disappearing acts mid-project. No "that wasn't in scope" arguments. Just focused work, clear communication, and results you can see.
          </p>
        </div>

        {/* Process Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {processImages.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative h-64 rounded-2xl overflow-hidden">
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <div className="w-8 h-0.5 bg-purple-500 mt-2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {[
            {
              step: "01",
              title: "Discovery call",
              subtitle: "(free, 20 min)",
              description: "We talk about your goals, budget, and timeline. No pitch, no pressure. I'll tell you honestly if I'm the right fit — and point you somewhere better if I'm not."
            },
            {
              step: "02", 
              title: "Proposal & scope",
              subtitle: "(within 48 hours)",
              description: "You get a clear, plain-English proposal with scope, deliverables, timeline, and price. No hidden fees, no fuzzy 'to be confirmed' items."
            },
            {
              step: "03",
              title: "Design & development",
              subtitle: "",
              description: "I work in focused sprints and share progress at each stage. Revisions are built into the timeline — not billed separately."
            },
            {
              step: "04",
              title: "Launch & handover",
              subtitle: "",
              description: "I handle the launch, walk you through everything, and stay available for two weeks post-launch to fix bugs and answer questions."
            },
            {
              step: "05",
              title: "Ongoing support",
              subtitle: "(optional)",
              description: "Need a long-term partner? Ask about my monthly retainer for continued design, development, and strategy."
            }
          ].map((item, index) => (
            <div key={index} className="text-left group">
              <div className="bg-gradient-to-br from-purple-100 to-purple-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:from-purple-600 group-hover:to-purple-700 transition-all duration-300">
                <span className="text-purple-600 font-bold text-lg group-hover:text-white">{item.step}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">{item.title}</h3>
              {item.subtitle && (
                <p className="text-sm text-purple-600 font-medium mb-3">{item.subtitle}</p>
              )}
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default BusinessProcess;