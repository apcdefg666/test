
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=2000" 
          alt="Solar Panel Farm at Sunset" 
          className="w-full h-full object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-2xl">
          <h1 className="text-6xl md:text-8xl font-black italic leading-tight tracking-tight uppercase">
            Powering <br /> 
            The <span className="text-red-600">Future</span>
          </h1>
          <div className="mt-8">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-md font-bold text-sm uppercase tracking-wider transition-all transform hover:scale-105 active:scale-95">
              Explore Solutions
            </button>
          </div>
        </div>
      </div>

      {/* Floating Indicators / Visual Polish */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
        <div className="w-px h-12 bg-white"></div>
      </div>
    </section>
  );
};

export default Hero;
