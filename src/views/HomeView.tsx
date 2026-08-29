import React, { useState } from 'react';
import { Search, ArrowRight, ShieldCheck, TrendingUp, HelpCircle, Layers, Sparkles, Building2, UtensilsCrossed, AlertCircle } from 'lucide-react';
import { ALL_BUSINESSES, getRankedBusinesses, getEmergingBusinesses } from '../data';
import { Business } from '../types';

interface HomeViewProps {
  navigate: (path: string) => void;
  onOpenSearch: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ navigate, onOpenSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const topRestaurants = getRankedBusinesses('restaurant').slice(0, 4);
  const topHotels = getRankedBusinesses('hotel').slice(0, 4);
  const emergingBusinesses = getEmergingBusinesses();

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/restaurants?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/restaurants');
    }
  };

  return (
    <div className="min-h-screen text-[#F2EFE6] bg-[#090B09]">
      
      {/* 1. Dramatic Editorial Hero */}
      <section className="relative pt-20 pb-28 md:pt-28 md:pb-36 border-b border-[#272A26] overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#59D98B]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-4xl">
            {/* Small uppercase label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#161916] border border-[#272A26] rounded-xs text-[11px] font-mono-data tracking-widest text-[#59D98B] uppercase mb-8">
              <span className="w-2 h-2 rounded-full bg-[#59D98B] animate-pulse" />
              SERVICE QUALITY INTELLIGENCE · RESTAURANTS + HOTELS
            </div>

            {/* Editorial Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F2EFE6] leading-[1.08] mb-8">
              Know the quality<br />
              behind the rating<br />
              <span className="font-editorial-serif font-normal italic text-[#59D98B]">
                that actually matters.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-lg sm:text-xl text-[#A9AAA3] leading-relaxed max-w-2xl mb-12 font-normal">
              SQI turns reviews, business promises and public evidence into a standardized measure of service quality — so you can see what a rating alone misses.
            </p>

            {/* Large Search Field */}
            <form onSubmit={handleHeroSearch} className="max-w-2xl bg-[#121512] border border-[#272A26] p-2 rounded-md flex flex-col sm:flex-row items-center gap-2 shadow-2xl">
              <div className="flex items-center gap-3 px-3 py-2 w-full">
                <Search className="w-5 h-5 text-[#A9AAA3] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search a restaurant or hotel in Mumbai..."
                  className="w-full bg-transparent text-sm text-[#F2EFE6] placeholder-[#A9AAA3]/60 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-between sm:justify-end px-2">
                <div className="px-2.5 py-1 bg-[#1A1E1A] border border-[#272A26] rounded text-[11px] font-mono-data text-[#A9AAA3]">
                  Mumbai
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#59D98B] hover:bg-[#4bc77b] text-[#090B09] font-bold text-xs tracking-wider uppercase rounded transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore SQI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            <div className="mt-4 flex items-center gap-4 text-xs text-[#A9AAA3]/80 font-mono-data">
              <span>INITIAL PRODUCT: MUMBAI REGISTRY</span>
              <span>·</span>
              <span>50 CALIBRATED PROPERTIES</span>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Homepage Data Moment: The Contrast */}
      <section className="py-20 border-b border-[#272A26] bg-[#0C0F0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] font-mono-data uppercase tracking-widest text-[#59D98B]">
                THE MEASUREMENT GAP
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F2EFE6] tracking-tight leading-tight">
                A conventional rating is one input.<br />
                <span className="font-editorial-serif italic text-[#A9AAA3] font-normal">
                  SQI is a structured measurement system.
                </span>
              </h2>
              <p className="text-sm text-[#A9AAA3] leading-relaxed">
                Platforms aggregate subjective stars into a simplistic average. SQI disaggregates customer reports, verified audits, and operational promises into 8 weighted dimensions, uncertainty intervals, and explicit confidence scores.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigate('/methodology')}
                  className="text-xs font-mono-data text-[#59D98B] hover:underline flex items-center gap-1.5"
                >
                  <span>Explore the full scoring formula & model rules</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Right Restrained Comparison Card */}
            <div className="lg:col-span-7 bg-[#121512] border border-[#272A26] rounded-md p-6 sm:p-8">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#272A26]">
                
                {/* Traditional Rating */}
                <div className="space-y-4 sm:pr-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono-data uppercase text-[#A9AAA3]">
                      Traditional Platform Rating
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#272A26] text-[#A9AAA3] font-mono-data">
                      Raw Average
                    </span>
                  </div>

                  <div className="pt-2">
                    <div className="text-5xl sm:text-6xl font-bold text-[#A9AAA3] font-mono-data">
                      4.7 <span className="text-amber-400">★</span>
                    </div>
                    <div className="text-xs text-[#A9AAA3]/70 mt-2">
                      Based on 2,500 unweighted reviews
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#272A26]/60 text-xs text-[#A9AAA3] space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-red-400">✕</span> No confidence weighting
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-red-400">✕</span> Conceals recurring operational failures
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-red-400">✕</span> Treats 100 reviews identically to 10,000
                    </div>
                  </div>
                </div>

                {/* SQI Measurement */}
                <div className="space-y-4 pt-6 sm:pt-0 sm:pl-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono-data uppercase text-[#59D98B] font-bold">
                      SQI Service Quality Score
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#59D98B]/20 text-[#59D98B] font-mono-data font-semibold">
                      Calibrated Model V1.0
                    </span>
                  </div>

                  <div className="pt-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl sm:text-6xl font-bold text-[#59D98B] font-mono-data">
                        91
                      </span>
                      <span className="text-sm text-[#A9AAA3]">/ 100</span>
                      <span className="ml-auto text-xl font-bold px-2.5 py-0.5 rounded bg-[#272A26] text-[#F2EFE6] font-mono-data">
                        Grade A
                      </span>
                    </div>
                  </div>

                  {/* Disaggregated Secondary Metrics */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-2 rounded bg-[#161916] border border-[#272A26]">
                      <div className="text-[10px] text-[#A9AAA3] uppercase font-mono-data">Confidence</div>
                      <div className="text-sm font-bold text-[#F2EFE6] font-mono-data">86 / 100</div>
                    </div>
                    <div className="p-2 rounded bg-[#161916] border border-[#272A26]">
                      <div className="text-[10px] text-[#A9AAA3] uppercase font-mono-data">Evidence Coverage</div>
                      <div className="text-sm font-bold text-[#F2EFE6] font-mono-data">82%</div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#272A26]/60 flex items-center justify-between text-xs font-mono-data">
                    <span className="text-[#A9AAA3]">Trend: <strong className="text-[#59D98B]">↑ Stable</strong></span>
                    <span className="text-[#A9AAA3]">Uncertainty: <strong className="text-[#F2EFE6]">±2 pts</strong></span>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 3. Featured Section: Mumbai Restaurants (Warm Saffron Atmosphere) */}
      <section className="py-20 border-b border-[#272A26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <div className="text-[11px] font-mono-data uppercase tracking-widest text-[#E9A45F] mb-1">
                INDUSTRY BENCHMARK · RESTAURANT_V1.0
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F2EFE6] tracking-tight">
                Top Rated Mumbai Restaurants
              </h2>
            </div>

            <button
              onClick={() => navigate('/restaurants')}
              className="inline-flex items-center gap-2 text-xs font-mono-data uppercase tracking-wider text-[#E9A45F] hover:underline"
            >
              <span>View All 25 Restaurants</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Restaurant Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topRestaurants.map((b) => (
              <div
                key={b.id}
                onClick={() => navigate(`/restaurants/${b.slug}`)}
                className="bg-[#121512] border border-[#272A26] hover:border-[#D8893A]/60 rounded-md p-5 flex flex-col justify-between transition-all group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono-data text-[#A9AAA3] mb-3">
                    <span>{b.neighborhood}</span>
                    <span>{b.price_segment}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#F2EFE6] group-hover:text-[#E9A45F] transition-colors mb-1">
                    {b.name}
                  </h3>
                  <p className="text-xs text-[#A9AAA3] line-clamp-2 mb-4 leading-relaxed">
                    {b.subcategory}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#272A26] flex items-end justify-between">
                  <div>
                    <div className="text-[10px] text-[#A9AAA3] uppercase font-mono-data">
                      Platform: {b.rating_evidence.toFixed(1)} ★
                    </div>
                    <div className="text-[10px] text-[#A9AAA3] font-mono-data">
                      {b.review_count.toLocaleString()} reviews
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] font-mono-data text-[#E9A45F] uppercase">
                      SQI Score
                    </div>
                    <div className="flex items-baseline gap-1 justify-end">
                      <span className="text-2xl font-bold font-mono-data text-[#E9A45F]">
                        {b.current_sqi}
                      </span>
                      <span className="text-xs text-[#A9AAA3]">/100</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Featured Section: Mumbai Hotels (Muted Champagne Atmosphere) */}
      <section className="py-20 border-b border-[#272A26] bg-[#0A0D0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <div className="text-[11px] font-mono-data uppercase tracking-widest text-[#D8BE89] mb-1">
                INDUSTRY BENCHMARK · HOTEL_V1.0
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F2EFE6] tracking-tight">
                Top Rated Mumbai Hotels
              </h2>
            </div>

            <button
              onClick={() => navigate('/hotels')}
              className="inline-flex items-center gap-2 text-xs font-mono-data uppercase tracking-wider text-[#D8BE89] hover:underline"
            >
              <span>View All 25 Hotels</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Hotel Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topHotels.map((b) => (
              <div
                key={b.id}
                onClick={() => navigate(`/hotels/${b.slug}`)}
                className="bg-[#121512] border border-[#272A26] hover:border-[#C8A96B]/60 rounded-md p-5 flex flex-col justify-between transition-all group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono-data text-[#A9AAA3] mb-3">
                    <span>{b.neighborhood}</span>
                    <span>{b.price_segment}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#F2EFE6] group-hover:text-[#D8BE89] transition-colors mb-1">
                    {b.name}
                  </h3>
                  <p className="text-xs text-[#A9AAA3] line-clamp-2 mb-4 leading-relaxed">
                    {b.subcategory}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#272A26] flex items-end justify-between">
                  <div>
                    <div className="text-[10px] text-[#A9AAA3] uppercase font-mono-data">
                      Platform: {b.rating_evidence.toFixed(1)} ★
                    </div>
                    <div className="text-[10px] text-[#A9AAA3] font-mono-data">
                      {b.review_count.toLocaleString()} reviews
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] font-mono-data text-[#D8BE89] uppercase">
                      SQI Score
                    </div>
                    <div className="flex items-baseline gap-1 justify-end">
                      <span className="text-2xl font-bold font-mono-data text-[#D8BE89]">
                        {b.current_sqi}
                      </span>
                      <span className="text-xs text-[#A9AAA3]">/100</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Core Product Concept: Emerging Businesses "Worth Watching" */}
      <section className="py-20 border-b border-[#272A26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#1A201A] border border-[#272A26] rounded-xs text-[10px] font-mono-data tracking-wider text-[#59D98B] uppercase mb-3">
              CORE SQI PRINCIPLE · QUALITY ≠ EVIDENCE VOLUME
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F2EFE6] tracking-tight mb-4">
              Worth Watching
            </h2>
            <p className="text-sm text-[#A9AAA3] leading-relaxed">
              These venues display high observed service quality (SQI 87–96), but have smaller total evidence corpuses. Rather than penalizing their score with a false zero, SQI marks them as <strong>EMERGING</strong>: strong early evidence requiring multi-quarter monitoring before entering permanent rankings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {emergingBusinesses.map((b) => (
              <div
                key={b.id}
                onClick={() => navigate(`/${b.industry === 'hotel' ? 'hotels' : 'restaurants'}/${b.slug}`)}
                className="bg-[#121512] border border-[#272A26] hover:border-[#59D98B]/60 p-4 rounded-md flex flex-col justify-between transition-all group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono-data uppercase px-1.5 py-0.5 rounded bg-[#272A26] text-[#59D98B]">
                      EMERGING
                    </span>
                    <span className="text-xs font-bold text-[#59D98B] font-mono-data">
                      {b.grade}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-[#F2EFE6] group-hover:text-[#59D98B] transition-colors mb-1">
                    {b.name}
                  </h4>
                  <div className="text-[11px] text-[#A9AAA3] mb-3">
                    {b.neighborhood} · {b.industry}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#272A26] text-xs font-mono-data">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[#A9AAA3]">Observed SQI:</span>
                    <span className="font-bold text-[#F2EFE6]">{b.current_sqi}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[#A9AAA3]/80">
                    <span>Confidence:</span>
                    <span>{b.confidence}/100</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Universal Scoring Architecture Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-[#121512] border border-[#272A26] rounded-md p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <span className="text-[11px] font-mono-data uppercase tracking-widest text-[#59D98B]">
                  METHODOLOGY ARCHITECTURE
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#F2EFE6] tracking-tight">
                  How evidence becomes intelligence.
                </h3>
                <p className="text-sm text-[#A9AAA3] leading-relaxed">
                  Raw Evidence → Evidence Quality → Parameter Measurement → Dimension Scoring → Industry Weighting → Standardized SQI.
                </p>
                <div className="pt-2 flex flex-wrap gap-3 text-xs font-mono-data text-[#A9AAA3]">
                  <span className="px-2.5 py-1 rounded bg-[#161916] border border-[#272A26]">
                    ✓ No downward zero penalty
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#161916] border border-[#272A26]">
                    ✓ Independent confidence axis
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#161916] border border-[#272A26]">
                    ✓ Deterministic math formulas
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                <button
                  onClick={() => navigate('/methodology')}
                  className="px-6 py-3 bg-[#1C201C] hover:bg-[#272A26] border border-[#59D98B]/40 text-[#59D98B] font-semibold text-xs tracking-wider uppercase rounded transition-colors"
                >
                  Read SQI Specification →
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
