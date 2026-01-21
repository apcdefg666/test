
import React from 'react';

const features = [
  {
    title: "INDUSTRIAL STORAGE",
    image: "https://images.unsplash.com/photo-1548331131-0027f311c97f?auto=format&fit=crop&q=80&w=800",
    buttonText: "Learn More"
  },
  {
    title: "RESIDENTIAL BATTERIES",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
    buttonText: "Learn More"
  },
  {
    title: "PORTABLE POWER",
    image: "https://images.unsplash.com/photo-1647427017067-8f33ccbae493?auto=format&fit=crop&q=80&w=800",
    buttonText: "Learn More"
  }
];

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="group relative h-[600px] overflow-hidden rounded-lg bg-zinc-900 border border-white/5 transition-all hover:border-red-600/50"
            >
              <img 
                src={feature.image} 
                alt={feature.title} 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <h3 className="text-3xl font-black italic uppercase tracking-tight max-w-[200px]">
                  {feature.title.split(' ')[0]} <br />
                  <span className="text-zinc-400">{feature.title.split(' ').slice(1).join(' ')}</span>
                </h3>
                
                <button className="w-fit border border-white/30 hover:bg-white hover:text-black px-6 py-2 rounded text-sm font-bold uppercase tracking-widest transition-all">
                  {feature.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
