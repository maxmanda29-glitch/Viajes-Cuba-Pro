
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { MobileDrawer } from './components/MobileDrawer';
import { NAV_LINKS } from './constants';
import { PageId } from './types';

// Pages
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { HowItWorks } from './pages/HowItWorks';
import { Rewards } from './pages/Rewards';
import { News } from './pages/News';

// Logo for Loading Screen
const LOGO_WHITE = `data:image/svg+xml,%3Csvg width='240' height='60' viewBox='0 0 240 60' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='Playfair Display, serif' font-size='26' font-weight='bold' letter-spacing='0.02em'%3EViajes Cuba PRO%3C/text%3E%3C/svg%3E`;

const LoadingScreen: React.FC<{ visible: boolean }> = ({ visible }) => {
  return (
    <div 
      className={`fixed inset-0 z-[100] bg-vc-blue flex flex-col items-center justify-center transition-opacity duration-500 ${visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
    >
      <div className="relative">
         <img 
            src={LOGO_WHITE} 
            alt="Loading..." 
            className="h-16 w-auto animate-pulse"
         />
      </div>
      
      {/* Progress Bar */}
      <div className="w-48 h-1 bg-white/20 mt-8 rounded-full overflow-hidden relative">
          <div className="absolute inset-0 bg-white/80 animate-shimmer w-full h-full origin-left"></div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isLoading, setIsLoading] = useState(false);

  const handleNavigate = (page: PageId) => {
    if (page === currentPage) return;
    
    setIsDrawerOpen(false);
    setIsLoading(true);

    // Simulate loading delay
    setTimeout(() => {
      setCurrentPage(page);
      // Scroll to top
      window.scrollTo(0, 0);
      
      // Small buffer to allow render before fading out
      setTimeout(() => {
        setIsLoading(false);
      }, 400);
    }, 800);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'services':
        return <Services />;
      case 'how-it-works':
        return <HowItWorks />;
      case 'rewards':
        return <Rewards />;
      case 'news':
        return <News />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="relative w-full h-screen bg-white text-vc-dark overflow-hidden flex flex-col font-sans selection:bg-vc-red selection:text-white">
      
      {/* Loading Overlay */}
      <LoadingScreen visible={isLoading} />

      {/* Mobile Drawer */}
      <MobileDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        links={NAV_LINKS}
        onNavigate={handleNavigate}
      />

      {/* Top Navigation (Absolute) */}
      <div className="absolute top-0 left-0 w-full z-50 pointer-events-none">
        <div className="pointer-events-auto">
             <Navbar 
                activePage={currentPage}
                links={NAV_LINKS} 
                onMenuClick={() => setIsDrawerOpen(true)} 
                onNavigate={handleNavigate}
            />
        </div>
      </div>

      {/* Main Layout */}
      <main className="flex-1 w-full h-full relative">
          {/* Render the current page */}
          {renderPage()}
      </main>
    </div>
  );
};

export default App;
