
import React from 'react';
import { MapPin, Star, Bookmark } from 'lucide-react';
import { DestinationHighlight } from '../types';

interface DestinationCardProps {
  highlight: DestinationHighlight;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ highlight }) => {
  return (
    <div className="relative w-64 h-80 flex-shrink-0 rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-500 ease-out">
      {/* Background Image */}
      <img 
        src={highlight.image} 
        alt={highlight.title} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
      
      {/* Top Right Badge */}
      <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-vc-red hover:text-white transition-colors">
        <Bookmark size={16} />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-4 transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
        <div className="flex items-center gap-1 text-vc-red mb-1">
             <MapPin size={12} />
             <span className="text-xs font-bold uppercase tracking-wider">{highlight.location}</span>
        </div>
        
        <h3 className="text-lg font-bold text-white leading-tight mb-1">
            {highlight.title}
        </h3>
        
        <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
                <Star 
                    key={i} 
                    size={12} 
                    className={i < highlight.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"} 
                />
            ))}
            <span className="text-[10px] text-gray-400 ml-2">({highlight.rating}.0)</span>
        </div>
      </div>
    </div>
  );
};
