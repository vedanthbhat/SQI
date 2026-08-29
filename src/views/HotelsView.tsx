import React, { useState, useMemo } from 'react';
import { Search, Filter, Building2, ShieldCheck, ArrowRight } from 'lucide-react';
import { SEED_HOTELS } from '../data/hotels';
import { Business } from '../types';

interface HotelsViewProps {
  navigate: (path: string) => void;
  initialQuery?: string;
}

export const HotelsView: React.FC<HotelsViewProps> = ({ navigate, initialQuery = '' }) => {
  const [search, setSearch] = useState(initialQuery);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedPrice, setSelectedPrice] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'sqi' | 'confidence' | 'reviews'>('sqi');

  const neighborhoods = useMemo(() => {
    const list = Array.from(new Set(SEED_HOTELS.map((h) => h.neighborhood))).sort();
    return ['all', ...list];
  }, []);

  const filtered = useMemo(() => {
    let list = [...SEED_HOTELS];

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
        
        {/* Header Banner - Hotel Champagne styling */}
        <div className="mb-12 border-b border-[#272A26] pb-8">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#181612] border border-[#C8A96B]/30 text-[#D8BE89] rounded-xs text-[11px] font-mono-data uppercase tracking-widest mb-4">
            <Building2 className="w-3.5 h-3.5" />
            <span>MUMBAI HOTEL REGISTRY · HOTEL_V1.0</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F2EFE6] mb-4">
            Mumbai Hotels
          </h1>
          <p className="text-sm text-[#A9AAA3] max-w-3xl leading-relaxed">
            Standardized service metrics evaluating operational reliability (18%), guest experience (18%), stay consistency (16%), staff responsiveness (13%), value (12%), and trust (10%).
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
                placeholder="Filter by hotel name, neighborhood, transit proximity..."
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
              <option value="₹₹">₹₹ (Smart Value)</option>
              <option value="₹₹₹">₹₹₹ (Upscale)</option>
              <option value="₹₹₹₹">₹₹₹₹ (Luxury)</option>
              <option value="₹₹₹₹₹">₹₹₹₹₹ (Flagship Grand Luxe)</option>
            </select>

            <div className="ml-auto text-[11px] font-mono-data text-[#A9AAA3]">
              Showing <strong className="text-[#D8BE89]">{filtered.length}</strong> of 25 hotels
            </div>
          </div>

        </div>

        {/* Hotel Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((b) => (
            <div
              key={b.id}
              onClick={() => navigate(`/hotels/${b.slug}`)}
              className="bg-[#121512] border border-[#272A26] hover:border-[#C8A96B]/70 rounded-md p-6 flex flex-col justify-between transition-all group cursor-pointer"
            >
              <div>
                
                {/* Meta header */}
                <div className="flex items-center justify-between text-xs font-mono-data text-[#A9AAA3] mb-3">
                  <span className="text-[#D8BE89] font-semibold">{b.neighborhood}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-[#181612] text-[#D8BE89] border border-[#C8A96B]/30 text-[10px]">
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
                <h3 className="text-xl font-bold text-[#F2EFE6] group-hover:text-[#D8BE89] transition-colors mb-1.5">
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
                  <div className="text-[10px] font-mono-data text-[#D8BE89] uppercase font-semibold">
                    SQI Quality Score
                  </div>
                  <div className="flex items-baseline justify-end gap-1.5">
                    <span className="text-3xl font-extrabold font-mono-data text-[#D8BE89]">
                      {b.current_sqi}
                    </span>
                    <span className="text-xs text-[#A9AAA3]">/100</span>
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-[#181612] text-[#D8BE89] border border-[#C8A96B]/30">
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
