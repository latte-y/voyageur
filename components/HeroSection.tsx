import React, { useState, useEffect } from 'react';
import { Search, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onSearch: (query: string) => void;
  isSearching: boolean;
}

const BACKGROUND_IMAGES = [
  'https://picsum.photos/seed/nature/1920/1080',
  'https://picsum.photos/seed/travel/1920/1080',
  'https://picsum.photos/seed/city/1920/1080',
  'https://picsum.photos/seed/ocean/1920/1080',
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onSearch, isSearching }) => {
  const [inputValue, setInputValue] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Background slideshow effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue);
    }
  };

  return (
    <section className="relative w-full h-[600px] lg:h-[700px] flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Background Slideshow */}
      {BACKGROUND_IMAGES.map((img, index) => (
        <div
          key={img}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img src={img} alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-stone-900/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/20 via-transparent to-stone-50" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white/20 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-xs font-medium text-stone-600 uppercase tracking-wider">AI Travel Concierge</span>
        </div>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight drop-shadow-md">
          知らない街で、 <br />
          <span className="italic font-light">物語を始めよう。</span>
        </h2>

        <p className="text-stone-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light drop-shadow-sm">
          次の休日はどこへ行こう？<br className="hidden md:block"/>
          路地裏のカフェ、絶景の温泉、あなただけの「お気に入り」をAIが見つけます。
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto relative group mt-8">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500 opacity-50" />
          <div className="relative flex items-center p-2 bg-white/95 backdrop-blur-sm rounded-full shadow-2xl shadow-black/10 transition-all duration-300 hover:scale-[1.02]">
            <Search className="w-6 h-6 text-stone-400 ml-4" />
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="今の気分は？ (例: 『静かな森で読書』)"
              className="flex-1 w-full px-4 py-3 bg-transparent text-stone-800 placeholder-stone-400 focus:outline-none text-lg font-serif"
            />
            <button 
              type="submit"
              disabled={isSearching}
              className="px-8 py-3 bg-teal-800 hover:bg-teal-700 text-white font-medium rounded-full transition-all duration-300 shadow-md disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {isSearching ? '思案中...' : '探す'}
            </button>
          </div>
        </form>

        {/* Quick tags */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {['ひとり旅', 'アート巡り', '美食の旅', '隠れ家リゾート'].map((tag) => (
            <button 
              key={tag}
              onClick={() => {
                setInputValue(tag);
                onSearch(tag);
              }}
              className="px-4 py-1.5 text-xs sm:text-sm font-medium text-white bg-white/20 backdrop-blur-md border border-white/30 rounded-full hover:bg-white hover:text-teal-800 transition-all duration-300"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};