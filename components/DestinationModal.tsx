import React, { useEffect } from 'react';
import { X, MapPin, Utensils, Star, Calendar, ArrowRight } from 'lucide-react';
import { Destination } from '../types';

interface DestinationModalProps {
  destination: Destination;
  onClose: () => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({ destination, onClose }) => {
  
  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-stone-50 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-in">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Content Scroll Area */}
        <div className="overflow-y-auto overflow-x-hidden custom-scrollbar">
          
          {/* Header Image */}
          <div className="relative h-[40vh] sm:h-[50vh] w-full">
            <img 
              src={destination.imageUrl} 
              alt={destination.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-transparent to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-8 sm:p-12 text-white">
              <div className="flex items-center gap-2 mb-4 opacity-90">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-bold tracking-widest uppercase">{destination.location}</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold leading-tight mb-4">
                {destination.name}
              </h2>
              <div className="flex gap-2">
                {destination.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-xs font-medium">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              <div className="prose prose-stone max-w-none">
                <p className="text-xl md:text-2xl font-serif text-stone-700 leading-relaxed border-l-4 border-teal-700 pl-6 italic">
                  {destination.description}
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-serif font-bold text-stone-800 flex items-center gap-3">
                  <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
                  旅のハイライト
                </h3>
                <ul className="grid gap-4">
                  {destination.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4 bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
                      <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-teal-100 text-teal-800 font-serif font-bold rounded-full text-sm">
                        {idx + 1}
                      </span>
                      <span className="text-stone-600 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-orange-50 p-8 rounded-2xl border border-orange-100 flex gap-6">
                <div className="flex-shrink-0 p-3 bg-white rounded-full h-fit shadow-sm text-orange-500">
                  <Utensils className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">
                    ローカル・ガストロノミー
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    {destination.localFood}
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm sticky top-8">
                <h4 className="font-bold text-stone-400 text-xs uppercase tracking-widest mb-6">Trip Planner</h4>
                
                <div className="space-y-6">
                  <div>
                    <span className="block text-xs text-stone-400 mb-1">Budget Level</span>
                    <div className="flex items-center gap-2 text-stone-700 font-medium">
                      <span className={`w-2 h-2 rounded-full ${destination.priceLevel === 'Luxury' ? 'bg-rose-400' : 'bg-teal-400'}`} />
                      {destination.priceLevel}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs text-stone-400 mb-1">Best Season</span>
                    <div className="flex items-center gap-2 text-stone-700 font-medium">
                      <Calendar className="w-4 h-4 text-teal-600" />
                      <span>春 〜 初夏</span>
                    </div>
                  </div>

                  <button className="w-full py-4 bg-stone-800 hover:bg-teal-800 text-white font-medium rounded-xl transition-all flex items-center justify-center gap-2 group shadow-lg shadow-stone-200">
                    プランを作成する
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <p className="text-[10px] text-center text-stone-400">
                    Voyageur AI コンシェルジュがあなただけの旅程を提案します。
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};