import React from 'react';
import { FaComments, FaPencilRuler, FaCode, FaRocket } from 'react-icons/fa';

const Process = () => {
  const steps = [
    {
      icon: <FaComments />,
      title: "Understanding Your Needs",
      description: "Discuss your business goals and requirements",
      step: "01"
    },
    {
      icon: <FaPencilRuler />,
      title: "Planning & Design",
      description: "Structure the website for best user experience",
      step: "02"
    },
    {
      icon: <FaCode />,
      title: "Development",
      description: "Build a fast and responsive website",
      step: "03"
    },
    {
      icon: <FaRocket />,
      title: "Launch & Support",
      description: "Deploy and provide basic support after delivery",
      step: "04"
    }
  ];

  return (
    <section id="process" className="process section">
      <div className="container">
        <div className="section-number">(02)</div>
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-line">HOW I</span>
            <span className="title-line">WORK</span>
          </h2>
          <p className="section-subtitle">
            A simple, transparent process that delivers results and 
            builds long-term partnerships.
          </p>
        </div>
        
        <div className="process__grid">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.step}</div>
              <div className="step-icon">
                {step.icon}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;