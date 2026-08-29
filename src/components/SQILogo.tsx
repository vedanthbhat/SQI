import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Industry } from '../types';

interface SQILogoProps {
  size?: 'sm' | 'md' | 'lg';
  activeIndustry?: Industry | null;
  showSubtitle?: boolean;
  className?: string;
  onClick?: () => void;
}

export const SQILogo: React.FC<SQILogoProps> = ({
  size = 'md',
  activeIndustry,
  showSubtitle = true,
  className = '',
  onClick,
}) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Badge background & text colors based on mode and industry
  const getBadgeStyles = () => {
    if (isLight) {
      if (activeIndustry === 'restaurant') {
        return { bg: 'bg-[#C51E1E]', text: 'text-white' };
      }
      if (activeIndustry === 'hotel') {
        return { bg: 'bg-[#991B1B]', text: 'text-white' };
      }
      return { bg: 'bg-[#111111]', text: 'text-[#F5EFEB]' };
    } else {
      if (activeIndustry === 'restaurant') {
        return { bg: 'bg-[#D8893A]', text: 'text-[#090B09]' };
      }
      if (activeIndustry === 'hotel') {
        return { bg: 'bg-[#C8A96B]', text: 'text-[#090B09]' };
      }
      return { bg: 'bg-[#59D98B]', text: 'text-[#090B09]' };
    }
  };

  const badgeStyles = getBadgeStyles();

  const dimensions = {
    sm: { box: 'w-6 h-6 text-[10px]', title: 'text-xs', sub: 'text-[9px]' },
    md: { box: 'w-7 h-7 text-xs', title: 'text-sm', sub: 'text-[10px]' },
    lg: { box: 'w-9 h-9 text-sm', title: 'text-base', sub: 'text-xs' },
  }[size];

  const content = (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* SQI Crest Box */}
      <div
        className={`${dimensions.box} ${badgeStyles.bg} ${badgeStyles.text} rounded-xs font-bold font-mono-data flex items-center justify-center tracking-wider shadow-xs select-none transition-all`}
      >
        SQI
      </div>

      <div className="flex flex-col leading-none">
        <span className={`${dimensions.title} font-bold tracking-widest uppercase transition-colors ${isLight ? 'text-[#111111]' : 'text-[#F2EFE6]'}`}>
          SERVICE QUALITY INTELLIGENCE
        </span>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        onClick={onClick}
        type="button"
        className="group text-left focus:outline-none cursor-pointer flex items-center transition-transform hover:opacity-90"
      >
        {content}
      </button>
    );
  }

  return content;
};
