import React from 'react';
import { SQILogo } from './SQILogo';
import { useTheme } from '../context/ThemeContext';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <footer className="border-t border-[#272A26] bg-[#090B09] mt-24 py-16 text-[#A9AAA3] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-[#272A26]">
          
          {/* Col 1: Manifesto */}
          <div className="md:col-span-2 space-y-4">
            <SQILogo size="sm" onClick={() => navigate('/')} />
            
            <p className="text-sm font-editorial-serif italic text-[#F2EFE6]/90 leading-relaxed max-w-md text-base">
              “A rating tells you what people said. SQI helps you understand what the evidence says about service quality.”
            </p>

            <p className="text-xs text-[#A9AAA3] leading-relaxed max-w-lg">
              SQI is an evidence-based measurement and benchmarking engine that disaggregates subjective star ratings into verifiable operational parameters, uncertainty intervals, and confidence distributions.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-mono-data uppercase tracking-wider text-[#F2EFE6] font-bold">
              Registry Index
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/restaurants')} className="hover:text-[#C51E1E] transition-colors cursor-pointer text-left">
                  Mumbai Restaurants (25 Calibrated)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/hotels')} className="hover:text-[#991B1B] transition-colors cursor-pointer text-left">
                  Mumbai Hotels (25 Calibrated)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/rankings')} className="hover:text-[#111111] transition-colors cursor-pointer text-left">
                  City Rankings & Tier Index
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/compare')} className="hover:text-[#111111] transition-colors cursor-pointer text-left">
                  Multi-Property Matrix Compare
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Architecture & Governance */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-mono-data uppercase tracking-wider text-[#F2EFE6] font-bold">
              Methodology & Models
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/methodology')} className="hover:text-[#D92323] transition-colors cursor-pointer text-left">
                  RESTAURANT_V1.0 (8 Dimensions)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/methodology')} className="hover:text-[#D92323] transition-colors cursor-pointer text-left">
                  HOTEL_V1.0 (8 Dimensions)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/methodology')} className="hover:text-[#D92323] transition-colors cursor-pointer text-left">
                  Missing Data Redistribution Rule
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/admin')} className="hover:text-[#D92323] transition-colors cursor-pointer text-left">
                  Model Verification & Admin Portal
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A9AAA3] gap-4">
          <p>© {new Date().getFullYear()} SQI Service Quality Intelligence. Initial Product: Mumbai, India.</p>
          <div className="flex items-center gap-4 text-[11px] font-mono-data">
            <span className="text-[#59D98B] font-bold">● EVIDENCE &gt; HYPE</span>
            <span className="text-[#A9AAA3]">MODEL: SQI_V1.0_SEED</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
