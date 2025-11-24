
import React, { useState, useRef } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { DESTINATIONS } from '../constants';
import { DestinationCard } from '../components/DestinationCard';
import { PageId } from '../types';

interface HomeProps {
  onNavigate: (page: PageId) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const activeDestination = DESTINATIONS[activeIndex];
  const nextDestination = DESTINATIONS[(activeIndex + 1) % DESTINATIONS.length];
  const prevDestination = DESTINATIONS[(activeIndex - 1 + DESTINATIONS.length) % DESTINATIONS.length];

  const handleNextDestination = () => {
    setActiveIndex((prev) => (prev + 1) % DESTINATIONS.length);
  };

  const handlePrevDestination = () => {
    setActiveIndex((prev) => (prev - 1 + DESTINATIONS.length) % DESTINATIONS.length);
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300; // Approx width of a card + gap
      const newScrollLeft = direction === 'left' 
        ? scrollContainerRef.current.scrollLeft - scrollAmount 
        : scrollContainerRef.current.scrollLeft + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative w-full h-screen bg-vc-dark overflow-hidden font-sans">
      {/* 1. Background Layer */}
      <div className="absolute inset-0 z-0">
        {DESTINATIONS.map((dest, idx) => (
          <div 
            key={dest.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === activeIndex ? 'opacity-100' : 'opacity-0'}`}
          >
             <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover"
             />
             {/* Overlays for legibility */}
             <div className="absolute inset-0 bg-vc-blue/30 mix-blend-multiply" />
             <div className="absolute inset-0 bg-gradient-to-r from-vc-dark/90 via-vc-dark/40 to-transparent" />
             <div className="absolute inset-0 bg-gradient-to-t from-vc-dark/90 via-transparent to-transparent" />
          </div>
        ))}
      </div>

      {/* 2. Left Sidebar Navigation (Blurred Glass) */}
      <div className="absolute left-0 top-0 h-full w-20 lg:w-24 z-20 bg-vc-dark/30 backdrop-blur-md border-r border-white/5 flex flex-col items-center justify-between py-24 lg:py-32 hidden md:flex">
        {/* Top: Decoration */}
        <div className="h-20 w-[1px] bg-white/20"></div>

        {/* Center: Vertical Slider Controls */}
        <div className="flex flex-col items-center gap-8">
            {/* Previous Hint */}
            <button 
                onClick={handlePrevDestination}
                className="text-[10px] font-bold uppercase tracking-widest text-white/30 -rotate-90 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
                {prevDestination.name}
            </button>

            {/* Active Indicator */}
            <div className="flex flex-col items-center gap-4">
                <div className="w-1 h-8 bg-white/20 rounded-full"></div>
                <div className="w-10 h-10 rounded-full border-2 border-vc-red flex items-center justify-center text-white font-serif font-bold shadow-[0_0_15px_rgba(227,6,19,0.5)]">
                    0{activeIndex + 1}
                </div>
                <div className="w-1 h-8 bg-white/20 rounded-full"></div>
            </div>

            {/* Next Hint */}
            <button 
                onClick={handleNextDestination}
                className="text-[10px] font-bold uppercase tracking-widest text-white/30 -rotate-90 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
                {nextDestination.name}
            </button>
        </div>

        {/* Bottom: Total Count */}
        <div className="text-white/40 font-medium text-xs">
            0{DESTINATIONS.length}
        </div>
      </div>

      {/* 3. Main Content Area */}
      <div className="absolute inset-0 z-10 flex flex-col lg:flex-row pl-6 md:pl-32 pr-6 pt-32 pb-12">
        
        {/* Left: Typography & Description */}
        <div className="flex-1 flex flex-col justify-center max-w-2xl">
            <div key={activeDestination.id} className="animate-fade-in-up" style={{animationFillMode: 'both'}}>
                <div className="flex items-center gap-4 mb-4 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
                    <span className="w-12 h-[2px] bg-vc-red"></span>
                    <span className="text-white font-bold tracking-[0.2em] uppercase text-sm">
                        Destino PRO
                    </span>
                </div>
                
                <h2 className="text-3xl lg:text-5xl text-white font-serif font-light italic mb-[-10px] opacity-90 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                    Descubre
                </h2>
                <h1 className="text-5xl lg:text-8xl font-serif font-bold text-white leading-tight mb-6 drop-shadow-2xl animate-fade-in-up" style={{animationDelay: '0.3s'}}>
                    {activeDestination.name}
                </h1>

                <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-lg border-l-2 border-white/10 pl-6 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                    {activeDestination.fullDescription}
                </p>

                <button 
                onClick={() => onNavigate('services')}
                className="group w-fit flex items-center gap-4 px-8 py-4 bg-white/10 hover:bg-vc-red backdrop-blur-sm border border-white/20 hover:border-vc-red rounded-full text-white transition-all duration-300 cursor-pointer animate-fade-in-up"
                style={{animationDelay: '0.5s'}}
                >
                    <span className="uppercase tracking-widest font-bold text-sm">Explorar Destino</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>

        {/* Right: Cards Carousel */}
        <div className="lg:w-[45%] flex flex-col justify-end lg:justify-center mt-12 lg:mt-0 relative">
            {/* Mobile Next/Prev Buttons (visible only on small screens) */}
            <div className="flex md:hidden gap-4 mb-4">
                <button onClick={handlePrevDestination} className="p-2 bg-white/10 rounded-full text-white hover:bg-vc-red transition-colors"><ArrowLeft/></button>
                <button onClick={handleNextDestination} className="p-2 bg-white/10 rounded-full text-white hover:bg-vc-red transition-colors"><ArrowRight/></button>
            </div>

            {/* Scroll Container */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto pb-8 px-2 hide-scrollbar snap-x snap-mandatory scroll-smooth"
            >
                {activeDestination.highlights.map((highlight) => (
                    <div key={highlight.id} className="snap-center">
                         <DestinationCard highlight={highlight} />
                    </div>
                ))}
                {/* Spacer for end of list */}
                <div className="w-8 flex-shrink-0"></div>
            </div>

            {/* Carousel Navigation (Desktop) */}
            <div className="hidden lg:flex items-center gap-4 mt-8 ml-2">
                <button 
                  onClick={() => scrollCarousel('left')}
                  className="p-3 rounded-full border border-white/20 text-white hover:bg-white hover:text-vc-blue transition-colors cursor-pointer"
                >
                    <ArrowLeft size={20} />
                </button>
                <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                    <div className="w-2 h-2 rounded-full bg-white/30"></div>
                    <div className="w-2 h-2 rounded-full bg-white/30"></div>
                </div>
                <button 
                  onClick={() => scrollCarousel('right')}
                  className="p-3 rounded-full border border-white/20 text-white hover:bg-white hover:text-vc-blue transition-colors cursor-pointer"
                >
                    <ArrowRight size={20} />
                </button>
            </div>
        </div>
      </div>

      {/* 4. Bottom Ecosystem Bar (Footer Mini) */}
      <div className="absolute bottom-0 left-0 w-full z-30 bg-vc-dark/80 backdrop-blur-md border-t border-white/5 py-4 px-6 md:pl-32 flex items-center justify-between">
         <div className="text-xs text-white/50 uppercase tracking-widest hidden md:block">
            Nuestras Empresas
         </div>
         <div className="flex items-center gap-12 overflow-x-auto hide-scrollbar px-4">
             {/* Cubanacan - Palm Tree Icon */}
             <img 
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 40' fill='none' stroke='white' stroke-width='2'%3E%3Cpath d='M30 35 C 25 25, 35 15, 50 10 C 65 15, 75 25, 70 35' /%3E%3Cpath d='M50 10 L 50 35' /%3E%3Ccircle cx='50' cy='20' r='5' fill='white'/%3E%3Ctext x='50' y='38' font-family='sans-serif' font-size='6' text-anchor='middle' fill='white' stroke='none'%3EVIAJES CUBANACAN%3C/text%3E%3C/svg%3E"
                alt="Viajes Cubanacan"
                className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                title="Viajes Cubanacan"
             />
             {/* Cubatur - Wave/Bird Icon */}
             <img 
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 40' fill='none' stroke='white' stroke-width='2'%3E%3Cpath d='M20 25 Q 40 10 60 25 T 100 25' /%3E%3Ctext x='50' y='35' font-family='serif' font-size='8' font-weight='bold' font-style='italic' text-anchor='middle' fill='white' stroke='none'%3ECubatur%3C/text%3E%3C/svg%3E"
                alt="Cubatur"
                className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                title="Cubatur"
             />
             {/* Havanatur - Globe/H Icon */}
             <img 
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 40' fill='none' stroke='white' stroke-width='2'%3E%3Ccircle cx='35' cy='20' r='10' /%3E%3Cpath d='M35 10 L 35 30 M 25 20 L 45 20' /%3E%3Ctext x='65' y='25' font-family='sans-serif' font-weight='bold' font-size='12' fill='white' stroke='none'%3EHavanatur%3C/text%3E%3C/svg%3E"
                alt="Havanatur"
                className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                title="Havanatur"
             />
             {/* Ecotur - Leaf Icon */}
             <img 
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 40' fill='none' stroke='white' stroke-width='2'%3E%3Cpath d='M40 30 Q 30 10 50 5 Q 70 10 60 30 Z' /%3E%3Cpath d='M50 5 L 50 30' /%3E%3Ctext x='50' y='38' font-family='sans-serif' font-size='8' text-anchor='middle' fill='white' stroke='none'%3EECOTUR%3C/text%3E%3C/svg%3E"
                alt="Ecotur"
                className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                title="Ecotur"
             />
         </div>
      </div>
    </div>
  );
};
