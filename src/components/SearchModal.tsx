import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Building2, UtensilsCrossed, ArrowRight } from 'lucide-react';
import { Business } from '../types';
import { ALL_BUSINESSES } from '../data';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBusiness: (slug: string, industry: 'restaurant' | 'hotel') => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectBusiness,
}) => {
  const [query, setQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState<'all' | 'restaurant' | 'hotel'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = ALL_BUSINESSES.filter((b) => {
    if (industryFilter !== 'all' && b.industry !== industryFilter) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      b.name.toLowerCase().includes(q) ||
      b.neighborhood.toLowerCase().includes(q) ||
      b.subcategory.toLowerCase().includes(q) ||
      b.price_segment.includes(q) ||
      b.best_for.some((bf) => bf.toLowerCase().includes(q))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-[#090B09]/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-[#121512] border border-[#272A26] rounded-md shadow-2xl overflow-hidden">
        
        {/* Search header input */}
        <div className="flex items-center px-4 border-b border-[#272A26]">
          <Search className="w-4 h-4 text-[#A9AAA3] mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Mumbai restaurant, hotel, neighborhood (e.g., Juhu, BKC)..."
            className="w-full py-4 bg-transparent text-[#F2EFE6] placeholder-[#A9AAA3]/60 text-sm focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-[#A9AAA3] hover:text-[#F2EFE6]">
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="ml-2 text-xs font-mono-data text-[#A9AAA3] hover:text-[#F2EFE6] px-2 py-1 rounded bg-[#1C201C]"
          >
            ESC
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 px-4 py-2 bg-[#0E110E] border-b border-[#272A26] text-xs">
          <span className="text-[#A9AAA3] font-mono-data text-[10px] uppercase mr-2">Filter:</span>
          <button
            onClick={() => setIndustryFilter('all')}
            className={`px-2.5 py-1 rounded-xs font-medium text-xs transition-colors ${
              industryFilter === 'all'
                ? 'bg-[#272A26] text-[#F2EFE6]'
                : 'text-[#A9AAA3] hover:text-[#F2EFE6]'
            }`}
          >
            All (50)
          </button>
          <button
            onClick={() => setIndustryFilter('restaurant')}
            className={`px-2.5 py-1 rounded-xs font-medium text-xs transition-colors ${
              industryFilter === 'restaurant'
                ? 'bg-[#D8893A]/20 text-[#E9A45F] border border-[#D8893A]/40'
                : 'text-[#A9AAA3] hover:text-[#E9A45F]'
            }`}
          >
            Restaurants (25)
          </button>
          <button
            onClick={() => setIndustryFilter('hotel')}
            className={`px-2.5 py-1 rounded-xs font-medium text-xs transition-colors ${
              industryFilter === 'hotel'
                ? 'bg-[#C8A96B]/20 text-[#D8BE89] border border-[#C8A96B]/40'
                : 'text-[#A9AAA3] hover:text-[#D8BE89]'
            }`}
          >
            Hotels (25)
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto divide-y divide-[#272A26]/60 p-2">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#A9AAA3]">
              No evidence-calibrated properties matching &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((b) => {
              const isRest = b.industry === 'restaurant';
              const accentColor = isRest ? '#E9A45F' : '#D8BE89';

              return (
                <button
                  key={b.id}
                  onClick={() => {
                    onSelectBusiness(b.slug, b.industry);
                    onClose();
                  }}
                  className="w-full px-3 py-3 rounded flex items-center justify-between text-left hover:bg-[#1A1E1A] transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0 pr-4">
                    <div
                      className="w-10 h-10 rounded-xs flex items-center justify-center shrink-0 overflow-hidden border border-[#272A26] relative"
                      style={{
                        backgroundColor: isRest ? 'rgba(216, 137, 58, 0.15)' : 'rgba(200, 169, 107, 0.15)',
                        color: accentColor,
                      }}
                    >
                      {b.hero_image ? (
                        <img
                          src={b.hero_image}
                          alt={b.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        isRest ? <UtensilsCrossed className="w-4 h-4" /> : <Building2 className="w-4 h-4" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#F2EFE6] truncate group-hover:text-white">
                          {b.name}
                        </span>
                        {b.status === 'EMERGING' && (
                          <span className="px-1.5 py-0.5 text-[9px] uppercase font-mono-data bg-[#272A26] text-[#59D98B] rounded-xs">
                            Emerging
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#A9AAA3] truncate flex items-center gap-2 mt-0.5">
                        <span>{b.neighborhood}</span>
                        <span>·</span>
                        <span className="truncate">{b.subcategory}</span>
                        <span>·</span>
                        <span className="font-mono-data">{b.price_segment}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Score Cluster */}
                  <div className="flex items-center gap-4 shrink-0 text-right">
                    <div className="hidden sm:block text-right">
                      <div className="text-[10px] text-[#A9AAA3] uppercase font-mono-data">
                        Platform Rating
                      </div>
                      <div className="text-xs font-semibold text-[#A9AAA3]">
                        {b.rating_evidence.toFixed(1)} ★
                      </div>
                    </div>

                    <div className="text-right pl-3 border-l border-[#272A26]">
                      <div className="text-[10px] font-mono-data uppercase" style={{ color: accentColor }}>
                        SQI Score
                      </div>
                      <div className="flex items-baseline justify-end gap-1">
                        <span className="text-lg font-bold font-mono-data" style={{ color: accentColor }}>
                          {b.current_sqi}
                        </span>
                        <span className="text-[10px] text-[#A9AAA3]">/100</span>
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-[#A9AAA3] group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-[#0A0D0A] border-t border-[#272A26] text-[10px] text-[#A9AAA3] flex items-center justify-between font-mono-data">
          <span>Mumbai Seed Corpus: 25 Restaurants + 25 Hotels</span>
          <span>Deterministic SQI Math</span>
        </div>

      </div>
    </div>
  );
};
