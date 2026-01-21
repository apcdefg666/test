
import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-500">产品中心</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">工业级储能</a></li>
              <li><a href="#" className="hover:text-white transition-colors">家庭电池</a></li>
              <li><a href="#" className="hover:text-white transition-colors">便携电源</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-500">解决方案</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">微电网</a></li>
              <li><a href="#" className="hover:text-white transition-colors">电网服务</a></li>
              <li><a href="#" className="hover:text-white transition-colors">电动汽车充电</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-500">公司动态</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-white transition-colors">新闻中心</a></li>
              <li><a href="#" className="hover:text-white transition-colors">招贤纳士</a></li>
              <li><a href="#" className="hover:text-white transition-colors">可持续发展</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-500">客户支持</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">联系我们</a></li>
              <li><a href="#" className="hover:text-white transition-colors">常见问题</a></li>
              <li><a href="#" className="hover:text-white transition-colors">质保政策</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-500">社交媒体</h4>
            <div className="flex gap-4 mb-8">
              <a href="#" className="p-2 bg-zinc-900 rounded-full hover:bg-zinc-800 transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-zinc-900 rounded-full hover:bg-zinc-800 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-zinc-900 rounded-full hover:bg-zinc-800 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-zinc-900 rounded-full hover:bg-zinc-800 transition-colors"><Youtube className="w-4 h-4" /></a>
            </div>
            
            <div className="relative group">
              <input 
                type="text" 
                placeholder="订阅邮件" 
                className="w-full bg-zinc-900 border border-white/10 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-red-600 transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600 font-medium">
          <p>© 2024 YIFAN科技. 保留所有权利。</p>
          <div className="flex gap-6 uppercase tracking-widest">
            <a href="#" className="hover:text-zinc-400">隐私政策</a>
            <a href="#" className="hover:text-zinc-400">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
