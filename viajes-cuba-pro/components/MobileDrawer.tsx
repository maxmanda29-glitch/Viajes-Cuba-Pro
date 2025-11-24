import React from 'react';
import { X } from 'lucide-react';
import { NavLink, PageId } from '../types';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLink[];
  onNavigate: (page: PageId) => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose, links, onNavigate }) => {
  return (
    <div 
      className={`fixed inset-0 z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-vc-dark/40 backdrop-blur-sm" 
        onClick={onClose}
      />

      {/* Drawer Content - Styled with transparency and blur */}
      <div 
        className={`absolute top-0 left-0 h-full w-[85%] max-w-sm bg-white/90 backdrop-blur-xl border-r border-white/20 shadow-2xl transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200/50">
          <div className="text-xl font-serif font-bold text-vc-blue">
             MENU
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-vc-red transition-colors p-2 rounded-full hover:bg-gray-100/50">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col p-6 gap-6">
          {links.map((link) => (
            <button
              key={link.id} 
              onClick={() => {
                onNavigate(link.id);
                onClose();
              }}
              className="text-left text-2xl font-serif font-medium text-vc-dark hover:text-vc-blue transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 border-t border-gray-200/50 bg-gray-50/50">
            <p className="text-xs text-gray-500">
                © 2024 Viajes Cuba PRO. <br/>Todos los derechos reservados.
            </p>
        </div>
      </div>
    </div>
  );
};