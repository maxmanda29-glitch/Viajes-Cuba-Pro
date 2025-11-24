
import React from 'react';
import { Menu, Search, User, Globe } from 'lucide-react';
import { NavLink, PageId } from '../types';

interface NavbarProps {
  links: NavLink[];
  activePage: PageId;
  onMenuClick: () => void;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ links, activePage, onMenuClick, onNavigate }) => {
  // On 'home', the navbar is over an image (requires white text/logo).
  // On other pages (white background), it requires dark text/logo.
  const isHome = activePage === 'home';
  const textColor = isHome ? 'text-white' : 'text-vc-dark';
  const hoverColor = isHome ? 'hover:text-white/80' : 'hover:text-vc-blue';
  const activeColor = isHome ? 'text-white' : 'text-vc-blue';
  const barColor = isHome ? 'bg-white' : 'bg-vc-blue';
  const buttonBg = isHome ? 'bg-white/20 hover:bg-white/30 border-white/20' : 'bg-vc-blue/10 hover:bg-vc-blue/20 border-vc-blue/20';
  const iconColor = isHome ? 'text-white' : 'text-vc-blue';

  // SVG Logos as Data URIs
  // Dimensions: 240x60, Font: Playfair Display (serif), Text centered.
  
  // Light Logo (White text for dark backgrounds)
  const logoLight = `data:image/svg+xml,%3Csvg width='240' height='60' viewBox='0 0 240 60' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='Playfair Display, serif' font-size='26' font-weight='bold' letter-spacing='0.02em'%3EViajes Cuba PRO%3C/text%3E%3C/svg%3E`;
  
  // Dark Logo (Blue text #005696 for light backgrounds)
  const logoDark = `data:image/svg+xml,%3Csvg width='240' height='60' viewBox='0 0 240 60' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%23005696' font-family='Playfair Display, serif' font-size='26' font-weight='bold' letter-spacing='0.02em'%3EViajes Cuba PRO%3C/text%3E%3C/svg%3E`;

  return (
    <nav className={`flex items-center justify-between px-6 py-6 lg:px-12 w-full relative z-[60] transition-colors duration-300 ${textColor}`}>
      {/* Left: Logo & Hamburger */}
      <div className="flex items-center gap-6">
        <button 
          onClick={onMenuClick}
          className={`p-2 rounded-full transition-colors duration-300 ${isHome ? 'hover:bg-white/10' : 'hover:bg-vc-dark/5'}`}
          aria-label="Menu"
        >
          <Menu size={24} className={isHome ? 'text-white' : 'text-vc-dark'} />
        </button>
        <button onClick={() => onNavigate('home')} className="flex items-center">
          <img 
            src={isHome ? logoLight : logoDark} 
            alt="Viajes Cuba PRO Logo" 
            className="h-10 lg:h-12 w-auto object-contain transition-opacity duration-300"
          />
        </button>
      </div>

      {/* Center: Navigation Links (Desktop) */}
      <div className="hidden lg:flex items-center gap-8">
        {links.map((link) => (
          <button 
            key={link.id} 
            onClick={() => onNavigate(link.id)}
            className={`text-sm font-medium tracking-widest uppercase relative group transition-colors duration-300 ${activePage === link.id ? activeColor : isHome ? 'text-white/80 hover:text-white' : 'text-vc-gray hover:text-vc-blue'}`}
          >
            {link.label}
            <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${barColor} ${activePage === link.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
          </button>
        ))}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        <button className={`p-2 rounded-full transition-colors duration-300 ${isHome ? 'hover:bg-white/10' : 'hover:bg-vc-dark/5'}`} aria-label="Search">
          <Search size={20} className={isHome ? 'text-white' : 'text-vc-dark'} />
        </button>
        
        {/* Language Selector */}
        <button className={`flex items-center gap-1 p-2 rounded-full transition-colors duration-300 ${isHome ? 'text-white hover:bg-white/10' : 'text-vc-dark hover:bg-vc-dark/5'}`} aria-label="Language">
            <Globe size={20} />
            <span className="text-xs font-bold pt-0.5">ES</span>
        </button>

        <button className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md transition-all border ${buttonBg}`}>
          <User size={18} className={iconColor} />
          <span className={`text-sm font-medium hidden sm:block ${isHome ? 'text-white' : 'text-vc-blue'}`}>Area Clientes</span>
        </button>
      </div>
    </nav>
  );
};
