import React, { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, UtensilsCrossed, ArrowRight, ShieldCheck, Sparkles, Building2 } from 'lucide-react';
import { SEED_RESTAURANTS } from '../data/restaurants';
import { Business } from '../types';

interface RestaurantsViewProps {
  navigate: (path: string) => void;
  initialQuery?: string;
}

export const RestaurantsView: React.FC<RestaurantsViewProps> = ({ navigate, initialQuery = '' }) => {
  const [search, setSearch] = useState(initialQuery);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedPrice, setSelectedPrice] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'sqi' | 'confidence' | 'reviews'>('sqi');

  const neighborhoods = useMemo(() => {
    const list = Array.from(new Set(SEED_RESTAURANTS.map((r) => r.neighborhood))).sort();
    return ['all', ...list];
  }, []);

  const filtered = useMemo(() => {
    let list = [...SEED_RESTAURANTS];

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.subcategory.toLowerCase().includes(q) ||
          b.neighborhood.toLowerCase().includes(q) ||
          b.best_for.some((bf) => bf.toLowerCase().includes(q))
      );
    }

    if (selectedNeighborhood !== 'all') {
      list = list.filter((b) => b.neighborhood === selectedNeighborhood);
    }

    if (selectedStatus !== 'all') {
      list = list.filter((b) => b.status === selectedStatus);
    }

    if (selectedPrice !== 'all') {
      list = list.filter((b) => b.price_segment === selectedPrice);
    }

    if (sortBy === 'sqi') {
      list.sort((a, b) => b.current_sqi - a.current_sqi || b.confidence - a.confidence);
    } else if (sortBy === 'confidence') {
      list.sort((a, b) => b.confidence - a.confidence);
    } else if (sortBy === 'reviews') {
      list.sort((a, b) => b.review_count - a.review_count);
    }

    return list;
  }, [search, selectedNeighborhood, selectedStatus, selectedPrice, sortBy]);

  return (
    <div className="min-h-screen text-[#F2EFE6] bg-[#090B09] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Banner - Saffron editorial styling */}
        <div className="mb-12 border-b border-[#272A26] pb-8">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#1A1814] border border-[#D8893A]/30 text-[#E9A45F] rounded-xs text-[11px] font-mono-data uppercase tracking-widest mb-4">
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>MUMBAI RESTAURANT REGISTRY · RESTAURANT_V1.0</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F2EFE6] mb-4">
            Mumbai Restaurants
          </h1>
          <p className="text-sm text-[#A9AAA3] max-w-3xl leading-relaxed">
            Service quality scores calibrated across culinary craftsmanship (22%), hospitality experience (18%), operational reliability (15%), consistency (14%), and 4 other audited dimensions.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#121512] border border-[#272A26] p-4 rounded-md mb-8 space-y-4">
          
          {/* Top Row: Search and Sort */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 flex items-center bg-[#090B09] border border-[#272A26] px-3 py-2 rounded">
              <Search className="w-4 h-4 text-[#A9AAA3] mr-2.5 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by name, cuisine, neighborhood, or specialty..."
                className="w-full bg-transparent text-xs text-[#F2EFE6] placeholder-[#A9AAA3]/60 focus:outline-none"
              />
              {search && (
                <button onClick={() => setSearch('')} className="text-xs text-[#A9AAA3] hover:text-white px-2">
                  Clear
                </button>
              )}
            </div>

            <div className="md:col-span-4 flex items-center justify-end gap-2 text-xs font-mono-data">
              <span className="text-[#A9AAA3] uppercase text-[10px]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-[#090B09] border border-[#272A26] text-[#F2EFE6] text-xs px-2.5 py-2 rounded focus:outline-none"
              >
                <option value="sqi">SQI Quality (High to Low)</option>
                <option value="confidence">Confidence Index</option>
                <option value="reviews">Evidence Volume</option>
              </select>
            </div>
          </div>

          {/* Bottom Row: Neighborhood, Status, Price */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#272A26]/60 text-xs">
            <div className="flex items-center gap-1 mr-2 text-[10px] uppercase font-mono-data text-[#A9AAA3]">
              <Filter className="w-3 h-3" />
              <span>Neighborhood:</span>
            </div>
            
            <select
              value={selectedNeighborhood}
              onChange={(e) => setSelectedNeighborhood(e.target.value)}
              className="bg-[#090B09] border border-[#272A26] text-[#F2EFE6] text-xs px-2.5 py-1 rounded"
            >
              {neighborhoods.map((n) => (
                <option key={n} value={n}>
                  {n === 'all' ? 'All Neighborhoods' : n}
                </option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-[#090B09] border border-[#272A26] text-[#F2EFE6] text-xs px-2.5 py-1 rounded ml-2"
            >
              <option value="all">All Statuses</option>
              <option value="RANK_ELIGIBLE">Rank Eligible Only</option>
              <option value="EMERGING">Emerging Watchlist Only</option>
            </select>

            <select
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
              className="bg-[#090B09] border border-[#272A26] text-[#F2EFE6] text-xs px-2.5 py-1 rounded ml-2"
            >
              <option value="all">All Price Segments</option>
              <option value="₹₹">₹₹ (Moderate)</option>
              <option value="₹₹₹">₹₹₹ (Upscale)</option>
              <option value="₹₹₹₹">₹₹₹₹ (Fine Dining)</option>
              <option value="₹₹₹₹₹">₹₹₹₹₹ (Ultra-Luxury)</option>
            </select>

            <div className="ml-auto text-[11px] font-mono-data text-[#A9AAA3]">
              Showing <strong className="text-[#E9A45F]">{filtered.length}</strong> of 25 restaurants
            </div>
          </div>

        </div>

        {/* Restaurant Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((b) => (
            <div
              key={b.id}
              onClick={() => navigate(`/restaurants/${b.slug}`)}
              className="bg-[#121512] border border-[#272A26] hover:border-[#D8893A]/70 rounded-md p-6 flex flex-col justify-between transition-all group cursor-pointer"
            >
              <div>
                
                {/* Meta header */}
                <div className="flex items-center justify-between text-xs font-mono-data text-[#A9AAA3] mb-3">
                  <span className="text-[#E9A45F] font-semibold">{b.neighborhood}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-[#1A1814] text-[#E9A45F] border border-[#D8893A]/30 text-[10px]">
                      {b.price_segment}
                    </span>
                    {b.status === 'EMERGING' && (
                      <span className="px-1.5 py-0.5 rounded bg-[#272A26] text-[#59D98B] text-[10px]">
                        EMERGING
                      </span>
                    )}
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-xl font-bold text-[#F2EFE6] group-hover:text-[#E9A45F] transition-colors mb-1.5">
                  {b.name}
                </h3>
                <p className="text-xs text-[#A9AAA3] line-clamp-2 leading-relaxed mb-4">
                  {b.subcategory} · {b.description}
                </p>

                {/* Best For Tags */}
                {b.best_for.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {b.best_for.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded-xs bg-[#1A1D1A] border border-[#272A26] text-[#A9AAA3]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Metrics Bar */}
              <div className="pt-4 border-t border-[#272A26] grid grid-cols-2 gap-4 items-end">
                
                {/* Left: Platform Rating & Evidence */}
                <div>
                  <div className="text-[10px] text-[#A9AAA3] uppercase font-mono-data">
                    Platform Rating
                  </div>
                  <div className="text-sm font-semibold text-[#A9AAA3]">
                    {b.rating_evidence.toFixed(1)} ★
                  </div>
                  <div className="text-[10px] text-[#A9AAA3]/70 font-mono-data mt-0.5">
                    {b.review_count.toLocaleString()} reviews
                  </div>
                </div>

                {/* Right: SQI Score & Grade */}
                <div className="text-right pl-3 border-l border-[#272A26]">
                  <div className="text-[10px] font-mono-data text-[#E9A45F] uppercase font-semibold">
                    SQI Quality Score
                  </div>
                  <div className="flex items-baseline justify-end gap-1.5">
                    <span className="text-3xl font-extrabold font-mono-data text-[#E9A45F]">
                      {b.current_sqi}
                    </span>
                    <span className="text-xs text-[#A9AAA3]">/100</span>
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-[#1A1814] text-[#E9A45F] border border-[#D8893A]/30">
                      {b.grade}
                    </span>
                  </div>
                  <div className="text-[10px] text-[#A9AAA3] font-mono-data mt-0.5">
                    Conf: {b.confidence} · Cov: {b.coverage}%
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
