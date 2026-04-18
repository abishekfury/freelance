import React from 'react';

const PowerfulAgency = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                Working Experience
              </div>
              
              <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Powerful Agency{' '}
                <span className="block">For Corporate</span>
                <span className="text-green-600">Business.</span>
              </h2>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                We deliver comprehensive digital solutions that drive growth and innovation for modern businesses worldwide.
              </p>
            </div>

            <div className="space-y-6">
              {/* Stats Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 inline-flex items-center gap-4">
                <div className="bg-green-500 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold">
                  26+
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Years of Experience</div>
                  <div className="text-gray-600 text-sm">In Digital Innovation</div>
                </div>
              </div>

              {/* Action Button */}
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional Team Meeting"
                className="w-full h-96 object-cover rounded-3xl shadow-2xl"
              />
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold">✓</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Quality Assured</div>
                    <div className="text-xs text-gray-600">100% Satisfaction</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">500+</div>
                  <div className="text-xs text-gray-600">Happy Clients</div>
                </div>
              </div>

              <div className="absolute top-1/2 -right-8 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl p-4 shadow-lg transform -translate-y-1/2">
                <div className="text-center">
                  <div className="text-lg font-bold">98%</div>
                  <div className="text-xs opacity-90">Success Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PowerfulAgency;