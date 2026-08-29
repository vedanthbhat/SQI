import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { HomeView } from './views/HomeView';
import { RestaurantsView } from './views/RestaurantsView';
import { HotelsView } from './views/HotelsView';
import { BusinessProfileView } from './views/BusinessProfileView';
import { RankingsView } from './views/RankingsView';
import { CompareView } from './views/CompareView';
import { MethodologyView } from './views/MethodologyView';
import { AdminView } from './views/AdminView';
import { Industry } from './types';
import { ThemeProvider, useTheme } from './context/ThemeContext';

function AppContent() {
  const { theme } = useTheme();
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Sync back/forward button in browser
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Determine active industry for navbar accents
  let activeIndustry: Industry | null = null;
  if (currentPath.startsWith('/restaurants')) {
    activeIndustry = 'restaurant';
  } else if (currentPath.startsWith('/hotels')) {
    activeIndustry = 'hotel';
  }

  // Router resolution
  const renderView = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomeView navigate={navigate} onOpenSearch={() => setIsSearchOpen(true)} />;
    }

    if (currentPath === '/restaurants' || currentPath.startsWith('/restaurants?')) {
      const urlParams = new URLSearchParams(window.location.search);
      const queryParam = urlParams.get('q') || '';
      return <RestaurantsView navigate={navigate} initialQuery={queryParam} />;
    }

    if (currentPath.startsWith('/restaurants/')) {
      const slug = currentPath.replace('/restaurants/', '').split('?')[0];
      return <BusinessProfileView slug={slug} navigate={navigate} />;
    }

    if (currentPath === '/hotels' || currentPath.startsWith('/hotels?')) {
      const urlParams = new URLSearchParams(window.location.search);
      const queryParam = urlParams.get('q') || '';
      return <HotelsView navigate={navigate} initialQuery={queryParam} />;
    }

    if (currentPath.startsWith('/hotels/')) {
      const slug = currentPath.replace('/hotels/', '').split('?')[0];
      return <BusinessProfileView slug={slug} navigate={navigate} />;
    }

    if (currentPath === '/rankings' || currentPath.startsWith('/rankings/')) {
      const isHotel = currentPath.includes('hotels');
      return <RankingsView navigate={navigate} initialIndustry={isHotel ? 'hotel' : 'restaurant'} />;
    }

    if (currentPath.startsWith('/compare')) {
      const urlParams = new URLSearchParams(window.location.search);
      const addSlug = urlParams.get('add');
      const initialSlugs = addSlug ? [addSlug] : undefined;
      return <CompareView navigate={navigate} initialSlugs={initialSlugs} />;
    }

    if (currentPath === '/methodology') {
      return <MethodologyView navigate={navigate} />;
    }

    if (currentPath === '/admin') {
      return <AdminView navigate={navigate} />;
    }

    // Default fallback to Home
    return <HomeView navigate={navigate} onOpenSearch={() => setIsSearchOpen(true)} />;
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${theme === 'light' ? 'theme-light light bg-[#F5EFEB] text-[#111111]' : 'theme-dark dark bg-[#090B09] text-[#F2EFE6]'}`}>
      <Navbar
        currentPath={currentPath}
        navigate={navigate}
        activeIndustry={activeIndustry}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <main className="flex-1">
        {renderView()}
      </main>

      <Footer navigate={navigate} />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectBusiness={(slug, industry) => {
          navigate(`/${industry === 'hotel' ? 'hotels' : 'restaurants'}/${slug}`);
        }}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
