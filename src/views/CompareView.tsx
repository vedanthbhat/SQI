import React, { useState, useEffect } from 'react';
import { GitCompare, X, Plus, ArrowRight, ShieldCheck, AlertCircle, UtensilsCrossed, Building2 } from 'lucide-react';
import { ALL_BUSINESSES, getBusinessBySlug } from '../data';
import { Business } from '../types';

interface CompareViewProps {
  navigate: (path: string) => void;
  initialSlugs?: string[];
}

export const CompareView: React.FC<CompareViewProps> = ({
  navigate,
  initialSlugs = [],
}) => {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(() => {
    if (initialSlugs.length > 0) return initialSlugs.slice(0, 4);
    return ['the-oberoi-mumbai', 'taj-mahal-palace', 'indian-accent-mumbai', 'masque-mumbai'];
  });

  const [addSelectorOpen, setAddSelectorOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const businesses = selectedSlugs
    .map((slug) => getBusinessBySlug(slug))
    .filter((b): b is Business => Boolean(b));

  const handleAdd = (slug: string) => {
    if (!selectedSlugs.includes(slug) && selectedSlugs.length < 4) {
      setSelectedSlugs([...selectedSlugs, slug]);
    }
    setAddSelectorOpen(false);
    setSearchQuery('');
  };

  const handleRemove = (slug: string) => {
    setSelectedSlugs(selectedSlugs.filter((s) => s !== slug));
  };

  const hasMixedIndustries = new Set(businesses.map((b) => b.industry)).size > 1;

  // Available for adding
  const availableToAdd = ALL_BUSINESSES.filter(
    (b) =>
      !selectedSlugs.includes(b.slug) &&
      (searchQuery === '' ||
        b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen text-[#F2EFE6] bg-[#090B09] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-[#272A26] pb-8 mb-8">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#161916] border border-[#272A26] rounded-xs text-[11px] font-mono-data uppercase tracking-widest text-[#59D98B] mb-4">
            <GitCompare className="w-3.5 h-3.5" />
            <span>PROPERTY BENCHMARK MATRIX</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F2EFE6] mb-2">
                Compare Properties
              </h1>
              <p className="text-sm text-[#A9AAA3] max-w-2xl leading-relaxed">
                Side-by-side service intelligence matrix evaluating disaggregated quality metrics, uncertainty intervals, and dimensional consistency across up to 4 venues.
              </p>
            </div>

            {selectedSlugs.length < 4 && (
              <button
                onClick={() => setAddSelectorOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#59D98B] text-[#090B09] font-bold text-xs uppercase tracking-wider rounded transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Property ({selectedSlugs.length}/4)</span>
              </button>
            )}
          </div>
        </div>

        {/* Cross Industry Notice */}
        {hasMixedIndustries && (
          <div className="mb-8 p-4 bg-[#181612] border border-[#C8A96B]/30 rounded-md text-xs text-[#D8BE89] flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-[#C8A96B] shrink-0 mt-0.5" />
            <div>
              <strong className="block font-semibold mb-0.5">Cross-Industry Comparison Notice</strong>
              Comparing restaurants with hotels. Note that each industry operates on calibrated domain models (RESTAURANT_V1.0 vs HOTEL_V1.0) with customized dimension weights.
            </div>
          </div>
        )}

        {/* Property Selector Drawer / Modal */}
        {addSelectorOpen && (
          <div className="mb-8 p-6 bg-[#121512] border border-[#59D98B]/40 rounded-md animate-in fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-[#F2EFE6] uppercase font-mono-data">
                Select Property to Add
              </h3>
              <button onClick={() => setAddSelectorOpen(false)} className="text-[#A9AAA3] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by name or neighborhood..."
              className="w-full bg-[#090B09] border border-[#272A26] px-3 py-2 text-xs rounded text-[#F2EFE6] mb-4 focus:outline-none"
              autoFocus
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-60 overflow-y-auto">
              {availableToAdd.slice(0, 18).map((b) => (
                <button
                  key={b.id}
                  onClick={() => handleAdd(b.slug)}
                  className="p-2.5 bg-[#161916] hover:bg-[#1C201C] border border-[#272A26] rounded text-left flex items-center justify-between group text-xs"
                >
                  <div className="truncate mr-2">
                    <div className="font-semibold text-[#F2EFE6] group-hover:text-[#59D98B] truncate">
                      {b.name}
                    </div>
                    <div className="text-[10px] text-[#A9AAA3]">
                      {b.neighborhood} · {b.industry}
                    </div>
                  </div>
                  <span className="text-xs font-mono-data font-bold text-[#F2EFE6]">
                    {b.current_sqi}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Comparison Matrix Table */}
        {businesses.length === 0 ? (
          <div className="py-16 text-center bg-[#121512] border border-[#272A26] rounded-md text-xs text-[#A9AAA3]">
            No properties selected for comparison. Click &ldquo;Add Property&rdquo; above.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[800px] bg-[#121512] border border-[#272A26] rounded-md divide-y divide-[#272A26]">
              
              {/* Row 1: Property Cards Header */}
              <div className="grid grid-cols-5 p-6 gap-4 items-start bg-[#0D100D]">
                <div className="text-xs font-mono-data text-[#A9AAA3] uppercase pt-2">
                  Properties
                </div>

                {businesses.map((b) => {
                  const isRest = b.industry === 'restaurant';
                  const accent = isRest ? '#E9A45F' : '#D8BE89';

                  return (
                    <div key={b.id} className="relative p-4 bg-[#161916] border border-[#272A26] rounded-md space-y-2">
                      <button
                        onClick={() => handleRemove(b.slug)}
                        title="Remove"
                        className="absolute top-2 right-2 p-1 text-[#A9AAA3] hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-1.5 text-[10px] font-mono-data uppercase" style={{ color: accent }}>
                        {isRest ? <UtensilsCrossed className="w-3 h-3" /> : <Building2 className="w-3 h-3" />}
                        <span>{b.industry}</span>
                      </div>

                      <h4
                        onClick={() => navigate(`/${isRest ? 'restaurants' : 'hotels'}/${b.slug}`)}
                        className="text-base font-bold text-[#F2EFE6] hover:underline cursor-pointer truncate"
                      >
                        {b.name}
                      </h4>
                      <div className="text-xs text-[#A9AAA3]">
                        {b.neighborhood} · {b.price_segment}
                      </div>
                    </div>
                  );
                })}

                {Array.from({ length: 4 - businesses.length }).map((_, i) => (
                  <div
                    key={`empty-${i}`}
                    onClick={() => setAddSelectorOpen(true)}
                    className="p-8 border border-dashed border-[#272A26] hover:border-[#59D98B]/50 rounded-md flex flex-col items-center justify-center text-xs text-[#A9AAA3] hover:text-[#F2EFE6] cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4 mb-1" />
                    <span>Add Slot</span>
                  </div>
                ))}
              </div>

              {/* Row 2: SQI Quality Score & Grade */}
              <div className="grid grid-cols-5 p-6 gap-4 items-center">
                <div className="text-xs font-mono-data text-[#A9AAA3] uppercase">
                  SQI Quality Score
                </div>

                {businesses.map((b) => (
                  <div key={b.id} className="font-mono-data">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-bold text-[#59D98B]">{b.current_sqi}</span>
                      <span className="text-xs text-[#A9AAA3]">/100</span>
                      <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-[#1C201C] text-[#F2EFE6] ml-1">
                        {b.grade}
                      </span>
                    </div>
                    <span className="text-[10px] text-[#A9AAA3]">
                      Uncertainty: ±{Math.abs(b.uncertainty_low)} pts
                    </span>
                  </div>
                ))}
              </div>

              {/* Row 3: Confidence & Evidence Coverage */}
              <div className="grid grid-cols-5 p-6 gap-4 items-center">
                <div className="text-xs font-mono-data text-[#A9AAA3] uppercase">
                  Confidence & Coverage
                </div>

                {businesses.map((b) => (
                  <div key={b.id} className="text-xs font-mono-data space-y-1">
                    <div className="flex justify-between text-[#F2EFE6]">
                      <span>Confidence:</span>
                      <strong>{b.confidence}/100</strong>
                    </div>
                    <div className="flex justify-between text-[#A9AAA3]">
                      <span>Coverage:</span>
                      <span>{b.coverage}%</span>
                    </div>
                    <div className="text-[10px] text-[#59D98B]">
                      {b.status === 'RANK_ELIGIBLE' ? '✓ Rank Eligible' : '● Emerging Watchlist'}
                    </div>
                  </div>
                ))}
              </div>

              {/* Row 4: Platform Rating vs SQI Gap */}
              <div className="grid grid-cols-5 p-6 gap-4 items-center">
                <div className="text-xs font-mono-data text-[#A9AAA3] uppercase">
                  Platform Rating (Raw)
                </div>

                {businesses.map((b) => (
                  <div key={b.id} className="text-xs font-mono-data">
                    <div className="text-base font-bold text-[#A9AAA3]">
                      {b.rating_evidence.toFixed(1)} ★
                    </div>
                    <div className="text-[10px] text-[#A9AAA3]/70">
                      {b.review_count.toLocaleString()} raw reviews
                    </div>
                  </div>
                ))}
              </div>

              {/* Row 5: Service Predictability & Volatility */}
              <div className="grid grid-cols-5 p-6 gap-4 items-center">
                <div className="text-xs font-mono-data text-[#A9AAA3] uppercase">
                  Service Predictability
                </div>

                {businesses.map((b) => (
                  <div key={b.id} className="text-xs font-mono-data">
                    <span className="font-semibold text-[#F2EFE6] block">
                      {b.volatility} Volatility
                    </span>
                    <span className="text-[10px] text-[#59D98B]">Trend: {b.trend}</span>
                  </div>
                ))}
              </div>

              {/* Row 6: Best For Tags */}
              <div className="grid grid-cols-5 p-6 gap-4 items-start">
                <div className="text-xs font-mono-data text-[#A9AAA3] uppercase pt-1">
                  Best-For Tags
                </div>

                {businesses.map((b) => (
                  <div key={b.id} className="flex flex-wrap gap-1">
                    {b.best_for.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded-xs bg-[#161916] border border-[#272A26] text-[#A9AAA3]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
