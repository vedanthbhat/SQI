import React from 'react';
import { Search, Settings, Sun, Moon } from 'lucide-react';
import { Industry } from '../types';
import { useTheme } from '../context/ThemeContext';
import { SQILogo } from './SQILogo';

interface NavbarProps {
  currentPath: string;
  navigate: (path: string) => void;
  activeIndustry?: Industry | null;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  navigate,
  activeIndustry,
  onOpenSearch,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  return (
    <header className="sticky top-0 z-40 bg-[#090B09]/90 backdrop-blur-md border-b border-[#272A26] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <div className="flex items-center gap-6">
          <SQILogo
            size="md"
            activeIndustry={activeIndustry}
            onClick={() => navigate('/')}
          />

          {/* Minimal Nav Links */}
          <nav className="hidden md:flex items-center gap-1 pl-4 border-l border-[#272A26]">
            <button
              onClick={() => navigate('/restaurants')}
              className={`px-3 py-1.5 rounded-sm text-xs tracking-wider uppercase font-medium transition-all cursor-pointer ${
                currentPath.startsWith('/restaurants')
                  ? (isLight ? 'text-[#C51E1E] bg-[#EFE7D8] font-bold border border-[#D8CEBC]' : 'text-[#E9A45F] bg-[#272A26] font-bold')
                  : (isLight ? 'text-[#383531] hover:text-[#111111] hover:bg-[#EFE7D8]' : 'text-[#A9AAA3] hover:text-[#F2EFE6] hover:bg-[#161916]')
              }`}
            >
              Restaurants
            </button>

            <button
              onClick={() => navigate('/hotels')}
              className={`px-3 py-1.5 rounded-sm text-xs tracking-wider uppercase font-medium transition-all cursor-pointer ${
                currentPath.startsWith('/hotels')
                  ? (isLight ? 'text-[#991B1B] bg-[#EFE7D8] font-bold border border-[#D8CEBC]' : 'text-[#D8BE89] bg-[#272A26] font-bold')
                  : (isLight ? 'text-[#383531] hover:text-[#111111] hover:bg-[#EFE7D8]' : 'text-[#A9AAA3] hover:text-[#F2EFE6] hover:bg-[#161916]')
              }`}
            >
              Hotels
            </button>

            <button
              onClick={() => navigate('/rankings')}
              className={`px-3 py-1.5 rounded-sm text-xs tracking-wider uppercase font-medium transition-all cursor-pointer ${
                currentPath.startsWith('/rankings')
                  ? (isLight ? 'text-[#111111] bg-[#EFE7D8] font-bold border border-[#D8CEBC]' : 'text-[#F2EFE6] bg-[#272A26] font-bold')
                  : (isLight ? 'text-[#383531] hover:text-[#111111] hover:bg-[#EFE7D8]' : 'text-[#A9AAA3] hover:text-[#F2EFE6] hover:bg-[#161916]')
              }`}
            >
              Rankings
            </button>

            <button
              onClick={() => navigate('/compare')}
              className={`px-3 py-1.5 rounded-sm text-xs tracking-wider uppercase font-medium transition-all cursor-pointer ${
                currentPath.startsWith('/compare')
                  ? (isLight ? 'text-[#111111] bg-[#EFE7D8] font-bold border border-[#D8CEBC]' : 'text-[#F2EFE6] bg-[#272A26] font-bold')
                  : (isLight ? 'text-[#383531] hover:text-[#111111] hover:bg-[#EFE7D8]' : 'text-[#A9AAA3] hover:text-[#F2EFE6] hover:bg-[#161916]')
              }`}
            >
              Compare
            </button>

            <button
              onClick={() => navigate('/methodology')}
              className={`px-3 py-1.5 rounded-sm text-xs tracking-wider uppercase font-medium transition-all cursor-pointer ${
                currentPath === '/methodology'
                  ? (isLight ? 'text-[#111111] bg-[#EFE7D8] font-bold border border-[#D8CEBC]' : 'text-[#F2EFE6] bg-[#272A26] font-bold')
                  : (isLight ? 'text-[#383531] hover:text-[#111111] hover:bg-[#EFE7D8]' : 'text-[#A9AAA3] hover:text-[#F2EFE6] hover:bg-[#161916]')
              }`}
            >
              Methodology
            </button>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Search Trigger */}
          <button
            onClick={onOpenSearch}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs rounded-sm transition-all cursor-pointer border ${
              isLight
                ? 'bg-[#FCFAF6] hover:bg-[#EFE7D8] text-[#383531] hover:text-[#111111] border-[#D8CEBC]'
                : 'bg-[#161916] hover:bg-[#202420] text-[#A9AAA3] hover:text-[#F2EFE6] border-[#272A26]'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search Mumbai...</span>
            <kbd className={`hidden lg:inline-block px-1.5 py-0.5 text-[9px] rounded font-mono-data ${
              isLight ? 'bg-[#EDE5D5] text-[#383531]' : 'bg-[#272A26] text-[#A9AAA3]'
            }`}>
              /
            </kbd>
          </button>

          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleTheme}
            title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode (Beige / Red / Black)"}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm text-xs transition-all cursor-pointer font-mono-data border ${
              isLight
                ? 'bg-[#FCFAF6] hover:bg-[#EFE7D8] border-[#D8CEBC] text-[#111111]'
                : 'bg-[#161916] hover:bg-[#202420] border-[#272A26] text-[#A9AAA3] hover:text-[#F2EFE6]'
            }`}
          >
            {isLight ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#D92323]" />
                <span className="text-[10px] hidden sm:inline uppercase text-[#111111] font-bold">LIGHT (BEIGE)</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#59D98B]" />
                <span className="text-[10px] hidden sm:inline uppercase text-[#A9AAA3]">DARK</span>
              </>
            )}
          </button>

          {/* Admin Verification Portal */}
          <button
            onClick={() => navigate('/admin')}
            title="SQI Admin & Model Verification"
            className={`p-2 rounded-sm text-xs transition-colors cursor-pointer border ${
              currentPath.startsWith('/admin')
                ? (isLight ? 'bg-[#D92323] text-white border-[#D92323]' : 'bg-[#272A26] text-[#59D98B] border-[#59D98B]/30')
                : (isLight ? 'bg-transparent text-[#383531] hover:text-[#111111] hover:bg-[#EFE7D8] border-transparent' : 'bg-transparent text-[#A9AAA3] hover:text-[#F2EFE6] hover:bg-[#161916] border-transparent')
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

      </div>
    </header>
  );
};
