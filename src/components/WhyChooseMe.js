import React from 'react';
import { FaTrophy, FaComments, FaClock, FaDollarSign, FaBullseye } from 'react-icons/fa';

const WhyChooseMe = () => {
  const reasons = [
    {
      icon: <FaTrophy />,
      title: "Real Experience",
      description: "Building live business websites with proven results"
    },
    {
      icon: <FaComments />,
      title: "Clear Communication",
      description: "Direct and transparent communication throughout the project"
    },
    {
      icon: <FaClock />,
      title: "Fast & Reliable Delivery",
      description: "Quick turnaround time without compromising on quality"
    },
    {
      icon: <FaDollarSign />,
      title: "Cost-Effective Solutions",
      description: "Affordable pricing designed for small businesses"
    },
    {
      icon: <FaBullseye />,
      title: "Results-Focused",
      description: "Focus on practical results, not just design"
    }
  ];

  return (
    <section id="why-choose-me" className="why-choose-me section">
      <div className="container">
        <div className="section-number">(04)</div>
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-line">WHY CHOOSE</span>
            <span className="title-line">ME</span>
          </h2>
          <p className="section-subtitle">
            What makes working with me different and why clients 
            trust me with their digital presence.
          </p>
        </div>
        
        <div className="reasons__grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card">
              <div className="reason-icon">
                {reason.icon}
              </div>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-description">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;