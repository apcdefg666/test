
import React, { useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sami Math",
    role: "项目经理",
    image: "https://i.pravatar.cc/150?u=sami",
    rating: 5,
    quote: "我们一直在与 YiFan科技 合作开发创新的能源系统，他们的专业程度令人印象深刻。"
  },
  {
    name: "Kevin Wayo",
    role: "客户工程师",
    image: "https://i.pravatar.cc/150?u=kevin",
    rating: 5,
    quote: "YiFan科技 在储能领域拥有领先的技术，帮助我们优化了电池系统并大幅降低了未来的能源成本。"
  },
  {
    name: "Doris Maris",
    role: "设计师",
    image: "https://i.pravatar.cc/150?u=doris",
    rating: 5,
    quote: "YiFan科技 的响应速度非常快，他们提供的定制化能源解决方案完美契合了我们的项目需求。"
  },
  {
    name: "Alex Reed",
    role: "运营负责人",
    image: "https://i.pravatar.cc/150?u=alex",
    rating: 5,
    quote: "YiFan科技 储能解决方案的可靠性是无与伦比的。自实施以来，我们的能源开支显著下降。"
  },
  {
    name: "Sarah Chen",
    role: "可持续发展总监",
    image: "https://i.pravatar.cc/150?u=sarah",
    rating: 5,
    quote: "YiFan科技 对清洁能源的承诺与我们的企业价值观高度契合。他们的技术支持确实是顶级的。"
  }
];

const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 relative overflow-hidden bg-[#0a0a0a]">
      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-black italic uppercase tracking-tighter text-center mb-16">
          合作伙伴 <span className="text-red-600">口碑</span>
        </h2>

        <div className="relative group/nav">
          <button 
            onClick={() => scroll('left')}
            className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-red-600 hover:bg-red-700 transition-all opacity-0 group-hover/nav:opacity-100 hidden xl:flex items-center justify-center shadow-2xl"
            aria-label="Scroll Left"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          
          <button 
            onClick={() => scroll('right')}
            className="absolute -right-6 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-red-600 hover:bg-red-700 transition-all opacity-0 group-hover/nav:opacity-100 hidden xl:flex items-center justify-center shadow-2xl"
            aria-label="Scroll Right"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-12 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {testimonials.map((t, idx) => (
              <div 
                key={idx} 
                className="flex-shrink-0 w-[85vw] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)] snap-center bg-zinc-900/50 border border-white/5 p-8 rounded-xl relative group hover:border-red-600/30 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border border-white/10 grayscale group-hover:grayscale-0 transition-all" />
                    <div className="absolute -bottom-1 -right-1 bg-red-600 rounded-full p-0.5">
                      <Star className="w-2.5 h-2.5 fill-white text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm tracking-tight">{t.name}</h4>
                    <p className="text-zinc-500 text-xs italic">{t.role}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-red-600 text-red-600" />
                    ))}
                  </div>
                </div>
                
                <div className="relative">
                  <Quote className="w-8 h-8 text-red-600/10 absolute -top-4 -left-2 rotate-180" />
                  <p className="text-zinc-400 text-sm leading-relaxed relative z-10 italic">
                    "{t.quote}"
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-4 xl:hidden">
            {testimonials.map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
