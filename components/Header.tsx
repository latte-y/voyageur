import React from 'react';
import { Compass, Search, Menu } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 backdrop-blur-md bg-stone-50/80 border-b border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo Area */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="p-2 bg-teal-700 rounded-xl shadow-sm group-hover:bg-teal-800 transition-colors duration-300">
            <Compass className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-stone-800 tracking-wide">Voyageur</h1>
            <p className="text-[10px] text-stone-500 uppercase tracking-widest">心ときめく旅へ</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {['旅先を探す', '旅の読み物', 'おすすめの宿', 'Voyageurについて'].map((item) => (
            <button 
              key={item} 
              className="text-sm font-medium text-stone-600 hover:text-teal-700 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-teal-700 hover:after:w-full after:transition-all after:duration-300"
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 text-stone-400 hover:text-teal-700 transition-colors rounded-full hover:bg-stone-100">
            <Search className="w-5 h-5" />
          </button>
          <button className="hidden sm:block px-5 py-2.5 text-sm font-medium text-white bg-stone-800 hover:bg-stone-700 rounded-full transition-all shadow-sm hover:shadow-md">
            ログイン
          </button>
          <button className="md:hidden p-2 text-stone-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};