import React from 'react';
import { MapPin, Heart } from 'lucide-react';
import { Destination } from '../types';

interface DestinationCardProps {
  destination: Destination;
  onClick: (destination: Destination) => void;
}

const getPriceLabel = (level: string) => {
  switch (level) {
    case 'Budget': return 'コスパ良し';
    case 'Standard': return 'おすすめ';
    case 'Luxury': return 'ご褒美旅';
    default: return 'おすすめ';
  }
};

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination, onClick }) => {
  return (
    <div 
      onClick={() => onClick(destination)}
      className="group cursor-pointer flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ease-out border border-stone-100 h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={destination.imageUrl} 
          alt={destination.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
        
        {/* Price Tag Pill */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-serif text-stone-800 shadow-sm">
          {getPriceLabel(destination.priceLevel)}
        </div>

        {/* Like Button (Propagation stopped so card click doesn't trigger) */}
        <button 
          onClick={(e) => { e.stopPropagation(); }}
          className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-rose-500 transition-all duration-300"
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center gap-1.5 text-teal-700 mb-2">
          <MapPin className="w-3.5 h-3.5" />
          <span className="text-xs font-bold tracking-widest uppercase">{destination.location}</span>
        </div>

        <h3 className="text-2xl font-serif font-bold text-stone-800 mb-3 group-hover:text-teal-800 transition-colors">
          {destination.name}
        </h3>

        <p className="text-stone-500 text-sm leading-loose flex-grow mb-6 line-clamp-3">
          {destination.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-stone-100">
          {destination.tags.map((tag) => (
            <span 
              key={tag} 
              className="px-2.5 py-1 bg-stone-50 text-stone-500 text-[10px] tracking-wider rounded-md border border-stone-100 uppercase"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};