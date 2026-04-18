import React, { useRef, useState } from 'react';

const Hero = () => {
  const imageRef = useRef(null);
  const [dragState, setDragState] = useState({ isDragging: false, startX: 0, currentX: 0 });

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  // Touch/Mouse drag handlers for hero image
  const handleStart = (clientX) => {
    setDragState({ isDragging: true, startX: clientX, currentX: 0 });
  };
  const handleMove = (clientX) => {
    if (!dragState.isDragging) return;
    const diff = clientX - dragState.startX;
    const clampedDiff = Math.max(-80, Math.min(80, diff));
    setDragState(prev => ({ ...prev, currentX: clampedDiff }));
  };
  const handleEnd = () => {
    setDragState({ isDragging: false, startX: 0, currentX: 0 });
  };

  return (
    <section id="hero" className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-white relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-32 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
      
      <div className="container-custom relative z-10 flex items-center min-h-screen">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto py-20">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Available for Freelance Projects
              </div>
            </div>
            
            <div className="animate-fade-in-up" style={{animationDelay: '0.1s'}}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-gray-900">
                Premium{' '}
                <span className="text-primary-600 relative">
                  Digital
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"></div>
                </span>{' '}
                Solutions
              </h1>
            </div>
            
            <div className="animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <p className="text-xl md:text-2xl text-gray-600 mb-12 font-normal leading-relaxed">
                I design and develop high-performance web applications that help businesses grow — from concept to deployment, with precision and care.
              </p>
            </div>
            
            <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 mb-16" style={{animationDelay: '0.3s'}}>
              <button 
                onClick={scrollToContact}
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center gap-3"
              >
                Start a Project →
              </button>
              <button 
                onClick={scrollToProjects}
                className="border-2 border-gray-300 hover:border-primary-600 text-gray-700 hover:text-primary-600 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 inline-flex items-center gap-3"
              >
                View My Work
              </button>
              <a
                href="https://wa.me/917401171934?text=Hi Abishek! I'm interested in working with you."
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-hero-btn border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 inline-flex items-center gap-3"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a>
            </div>

            <div className="animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <div className="flex flex-wrap items-center gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">2+</div>
                  <div className="text-sm text-gray-500">Years Experience</div>
                </div>
                <div className="w-px h-10 bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">4+</div>
                  <div className="text-sm text-gray-500">Projects Delivered</div>
                </div>
                <div className="w-px h-10 bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">100%</div>
                  <div className="text-sm text-gray-500">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image Section — Interactive Drag */}
          <div className="relative animate-fade-in-up" style={{animationDelay: '0.5s'}}>
            <div className="relative">
              <div 
                ref={imageRef}
                className="rounded-3xl overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing select-none"
                style={{
                  transform: `translateX(${dragState.currentX}px) rotate(${dragState.currentX * 0.05}deg)`,
                  transition: dragState.isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                }}
                onMouseDown={(e) => handleStart(e.clientX)}
                onMouseMove={(e) => handleMove(e.clientX)}
                onMouseUp={handleEnd}
                onMouseLeave={handleEnd}
                onTouchStart={(e) => handleStart(e.touches[0].clientX)}
                onTouchMove={(e) => handleMove(e.touches[0].clientX)}
                onTouchEnd={handleEnd}
              >
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk2jYO2_pqui-ta6HF3fEkn70M79GTO43kbFQqd78dhcShmUVkvaH4V1wXe6ngPUS54WDSV5OjuSKx_6WhTBz0Z4oVESJolMnLShnRC8y3eZlJMIlQiLD3PS52rHTZ5cvpvBiXVkg2wLFL8JKEeeDWFq32lKDK28p3co-5M2l3tLOnIrh4PU2DvYX1oaQ6_6J6r2MsnAkrBqB0Ws6Kk-kfs5dMtkl2kC_nyAKAFHQIcUHP5n3Hk5uL0lLH5Vc4r8UteOXQ0Wzt8zGk" 
                  alt="Professional Developer Workspace"
                  className="w-full h-[480px] object-cover pointer-events-none"
                  draggable={false}
                />
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 float-card-1">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">MERN</div>
                  <div className="text-xs text-gray-600 font-medium">Full-Stack</div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 float-card-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold text-lg">✓</span>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">Freelancer</div>
                    <div className="text-xs text-green-600 font-semibold">Available Now</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/3 -right-6 bg-white rounded-xl p-3 shadow-xl border border-gray-100 float-card-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 text-sm font-bold">⚡</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Fast Delivery</div>
                    <div className="text-xs text-gray-500">On-Time Always</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;