import React from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { SideBlockItem } from '../types';

interface SidePanelProps {
  blocks: SideBlockItem[];
  activeIndex: number;
  onBlockHover: (index: number) => void;
}

export const SidePanel: React.FC<SidePanelProps> = ({ blocks, activeIndex, onBlockHover }) => {
  // We skip the first item (Hero) for the list, similar to previous logic, 
  // or we can include it if we want the user to be able to click back to "home" via this list.
  // Based on previous design, we list items starting from index 1.
  const listItems = blocks.slice(1); 

  return (
    <div className="flex flex-col h-full w-full bg-vc-dark overflow-hidden">
      
      {/* Header - Compact */}
      <div className="px-6 py-4 bg-vc-dark z-10 flex items-center justify-between border-b border-white/10">
        <span className="text-[10px] font-bold tracking-[0.2em] text-white/60 uppercase">
          Descubrir
        </span>
        <span className="text-[10px] font-bold tracking-[0.2em] text-vc-red uppercase">
          0{listItems.length} Opciones
        </span>
      </div>

      {/* Accordion List */}
      <div className="flex-1 flex flex-col">
        {listItems.map((block, idx) => {
          const realIndex = idx + 1;
          const isActive = activeIndex === realIndex;

          return (
            <div
              key={block.id}
              onMouseEnter={() => onBlockHover(realIndex)}
              onClick={() => onBlockHover(realIndex)}
              className={`
                relative group cursor-pointer overflow-hidden transition-all duration-500 ease-out
                ${isActive ? 'flex-[3]' : 'flex-1 hover:flex-[1.2]'}
              `}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out scale-110 group-hover:scale-100"
                style={{ backgroundImage: `url(${block.image})` }}
              />
              
              {/* Overlays */}
              <div className={`absolute inset-0 transition-opacity duration-500 ${isActive ? 'bg-vc-blue/80 mix-blend-multiply' : 'bg-vc-dark/80 group-hover:bg-vc-dark/60'}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90" />

              {/* Content Container */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                
                {/* Top: Number & Status */}
                <div className="flex justify-between items-start">
                  <span className={`text-2xl font-serif font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/40'}`}>
                    {block.number}
                  </span>
                  <div className={`transition-all duration-300 ${isActive ? 'rotate-90 opacity-0' : 'opacity-100'}`}>
                    <Plus size={18} className="text-white/60" />
                  </div>
                </div>

                {/* Bottom: Text Info */}
                <div className={`transform transition-all duration-500 ${isActive ? 'translate-y-0' : 'translate-y-2'}`}>
                   {/* Tag */}
                   <div className={`overflow-hidden transition-all duration-500 ${isActive ? 'max-h-8 mb-2 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <span className="inline-block px-2 py-1 bg-vc-red text-white text-[10px] font-bold tracking-widest uppercase rounded-sm">
                        {block.category}
                      </span>
                   </div>

                  {/* Title */}
                  <h4 className={`font-bold leading-tight transition-all duration-300 ${isActive ? 'text-2xl text-white mb-2' : 'text-lg text-white/80 group-hover:text-white'}`}>
                    {block.title}
                  </h4>

                  {/* Subtitle & Description (Only visible when active) */}
                  <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-sm text-white/90 font-medium mb-2">
                      {block.subtitle}
                    </p>
                    <p className="text-xs text-white/70 leading-relaxed line-clamp-3 mb-4">
                      {block.description}
                    </p>
                    
                    <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-white group-hover:gap-3 transition-all">
                      Explorar <ArrowRight size={14} className="text-vc-red" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Indicator Line */}
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-vc-red transition-all duration-500 ${isActive ? 'translate-x-0' : '-translate-x-full'}`} />
            </div>
          );
        })}
      </div>

      {/* Footer / Back to Home */}
      <button 
        onClick={() => onBlockHover(0)}
        className="py-4 bg-white/5 hover:bg-white/10 text-white/50 hover:text-white text-xs font-bold tracking-widest uppercase transition-colors border-t border-white/10"
      >
        Volver al Inicio
      </button>
    </div>
  );
};