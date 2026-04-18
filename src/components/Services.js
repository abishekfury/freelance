import React from 'react';
import { FaGlobe, FaShoppingCart, FaCogs, FaPalette } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaGlobe />,
      title: "Business Website Development",
      description: "Professional websites designed to showcase your business and generate customer inquiries.",
      features: [
        "Mobile-friendly design",
        "Fast loading performance",
        "Contact & WhatsApp integration",
        "Clean and modern UI"
      ]
    },
    {
      icon: <FaShoppingCart />,
      title: "E-commerce Website",
      description: "Complete online store setup to help you sell your products easily.",
      features: [
        "Product management",
        "Cart & checkout system",
        "Admin dashboard",
        "Secure backend"
      ]
    },
    {
      icon: <FaCogs />,
      title: "Custom Web Applications",
      description: "Advanced solutions tailored to your business needs.",
      features: [
        "Admin dashboards",
        "Role-based access",
        "Data management systems",
        "Scalable backend"
      ]
    },
    {
      icon: <FaPalette />,
      title: "Website Redesign",
      description: "Upgrade your existing website to a modern, high-performing version.",
      features: [
        "Improved UI/UX",
        "Better speed and performance",
        "Mobile optimization",
        "Modern design"
      ]
    }
  ];

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-number">(What I do)</div>
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-line">SERVICES</span>
          </h2>
          <p className="section-subtitle">
            Discover my tailored services designed to elevate your business 
            and enhance user experience.
          </p>
        </div>
        
        <div className="services__grid">
          {services.map((service, index) => (
            <div key={index} className="service-card card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="service-feature">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;