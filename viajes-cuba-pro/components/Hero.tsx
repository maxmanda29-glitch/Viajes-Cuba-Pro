import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { SideBlockItem } from '../types';

interface HeroProps {
  activeBlock: SideBlockItem;
  defaultIndex: number;
}

export const Hero: React.FC<HeroProps> = ({ activeBlock, defaultIndex }) => {
  return (
    <div className="relative w-full h-full overflow-hidden group">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-vc-dark">
        <img 
          key={activeBlock.image}
          src={activeBlock.image} 
          alt={activeBlock.title} 
          className="w-full h-full object-cover opacity-50 transition-transform duration-[2000ms] ease-out scale-105 group-hover:scale-100"
        />
        
        {/* Deep Blue Tint for Color Depth */}
        <div className="absolute inset-0 bg-vc-blue/50 mix-blend-multiply pointer-events-none" />

        {/* Brand Gradient Overlay (Stronger Navy Blue) */}
        <div className="absolute inset-0 bg-gradient-to-r from-vc-dark via-vc-dark to-vc-dark/30 lg:from-vc-dark lg:via-vc-dark lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-vc-dark via-vc-dark/90 to-transparent lg:hidden" />
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 flex flex-col justify-center px-6 lg:px-20 max-w-4xl">
        
        {/* Animated Text Content */}
        <div className="space-y-6 animate-fade-in-up">
          <div className="flex items-center gap-3 text-white font-semibold tracking-widest uppercase text-sm">
            <span className="w-12 h-[1px] bg-vc-red"></span>
            {activeBlock.category}
          </div>

          <h1 className="text-4xl lg:text-7xl font-serif font-bold leading-tight text-white/90 drop-shadow-lg">
            {activeBlock.title}
          </h1>

          <div className="space-y-2">
             <p className="text-xl lg:text-2xl text-gray-200 font-light">
              {activeBlock.subtitle}
            </p>
            <p className="text-base lg:text-lg text-gray-300 max-w-lg">
              {activeBlock.description}
            </p>
          </div>

          <div className="pt-8 flex flex-wrap items-center gap-4">
            <button className="group flex items-center gap-3 bg-vc-red hover:bg-red-700 text-white px-8 py-4 rounded-sm transition-all duration-300 shadow-lg shadow-red-900/20">
              <span className="font-semibold tracking-wide">
                {defaultIndex === 0 ? "SOLICITA TU ACCESO PRO" : "EXPLORAR MÁS"}
              </span>
              <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
            </button>

            {defaultIndex === 0 && (
              <button className="flex items-center gap-3 px-8 py-4 text-white hover:text-vc-lightBlue transition-colors">
                <PlayCircle size={24} />
                <span className="font-medium">Ver Video Demo</span>
              </button>
            )}
          </div>
        </div>

        {/* Date/Tag Indicator */}
        <div className="absolute bottom-12 left-6 lg:left-20 text-gray-400 text-sm flex items-center gap-2">
           <span className="text-vc-red">•</span> {activeBlock.dateOrTag}
        </div>
      </div>
    </div>
  );
};