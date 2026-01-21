
import React from 'react';
import { Zap } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="bg-red-600 p-1.5 rounded-sm">
              <Zap className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className="text-2xl font-black tracking-tighter">YIFAN TECH</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium hover:text-red-500 transition-colors">产品中心</a>
            <a href="#" className="text-sm font-medium hover:text-red-500 transition-colors">解决方案</a>
            <a href="#" className="text-sm font-medium hover:text-red-500 transition-colors">核心技术</a>
            <a href="#" className="text-sm font-medium hover:text-red-500 transition-colors">关于我们</a>
            <a href="#" className="text-sm font-medium hover:text-red-500 transition-colors">联系我们</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5">
              <img src="https://flagcdn.com/w20/cn.png" alt="China" className="w-5 h-3.5 object-cover" />
            </button>
            <button className="md:hidden">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
