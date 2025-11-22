import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-stone-100 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif font-bold text-stone-800">Voyageur</h3>
            <p className="text-stone-500 text-sm mt-2">Travel softer, travel deeper.</p>
          </div>

          <div className="flex gap-8">
            {['会社概要', 'プライバシー', '利用規約', 'お問い合わせ'].map((link) => (
              <a key={link} href="#" className="text-sm text-stone-500 hover:text-teal-700 transition-colors">
                {link}
              </a>
            ))}
          </div>

          <div className="flex gap-4">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="p-2 text-stone-400 hover:text-teal-700 hover:bg-stone-50 rounded-full transition-all">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-stone-100 text-center text-xs text-stone-400">
          &copy; {new Date().getFullYear()} Voyageur Media. Designed with warmth.
        </div>
      </div>
    </footer>
  );
};