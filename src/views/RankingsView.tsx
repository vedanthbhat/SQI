import React, { useState, useMemo } from 'react';
import { Award, ArrowRight, UtensilsCrossed, Building2, Sparkles, Filter, Info, ShieldCheck, HelpCircle, Activity } from 'lucide-react';
import { getRankedBusinesses } from '../data';
import { Business, Industry } from '../types';
import { RatingVsSqiScatter } from '../components/RatingVsSqiScatter';

interface RankingsViewProps {
  navigate: (path: string) => void;
  initialIndustry?: Industry;
}

export const RankingsView: React.FC<RankingsViewProps> = ({
  navigate,
  initialIndustry = 'restaurant',
}) => {
  const [activeTab, setActiveTab] = useState<Industry>(initialIndustry);
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const ranked = useMemo(() => {
    let list = getRankedBusinesses(activeTab);
    if (selectedTag !== 'all') {
      list = list.filter((b) => b.best_for.includes(selectedTag));
    }
    return list;
  }, [activeTab, selectedTag]);

  const bestForCategories = [
    'all',
    'Best Overall',
    'Best Experience',
    activeTab === 'restaurant' ? 'Best Food' : 'Best Value',
    'Most Reliable',
    'Most Consistent',
  ];

  const accentColor = activeTab === 'restaurant' ? '#D8893A' : '#C8A96B';
  const accentColorSoft = activeTab === 'restaurant' ? '#E9A45F' : '#D8BE89';

  return (
    <div className="min-h-screen text-[#F2EFE6] bg-[#090B09] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-[#272A26] pb-8 mb-8">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#161916] border border-[#272A26] rounded-xs text-[11px] font-mono-data uppercase tracking-widest text-[#59D98B] mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>MUMBAI SERVICE QUALITY RANKINGS · 2025/2026</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#F2EFE6] mb-4">
            {activeTab === 'restaurant' ? 'Best Restaurants in Mumbai' : 'Best Hotels in Mumbai'}
          </h1>
          <p className="text-sm text-[#A9AAA3] max-w-3xl leading-relaxed">
            Ranked deterministically by standardized service quality, disaggregating raw star averages from statistical confidence, multi-year consistency, and verifiable evidence depth.
          </p>
        </div>

        {/* Rating != SQI Callout Explainer Box */}
        <div className="mb-8 p-5 bg-[#121512] border border-[#272A26] rounded-lg text-xs leading-relaxed text-[#A9AAA3]">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-[#1A1D1A] border border-[#272A26] text-[#59D98B] shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="font-mono-data text-xs uppercase font-bold text-[#F2EFE6]">
                Rating ≠ SQI: Standardized Evidence vs Conventional Sentiment
              </div>
              <p className="text-[#A9AAA3] leading-relaxed">
                <strong>SQI is not a replacement for customer reviews.</strong> It is a standardized interpretation of service-quality evidence. A high platform star rating reflects broad positive sentiment, but SQI additionally evaluates <strong>operational reliability, consistency, service recovery, pricing transparency, and recency</strong>. Consequently, a high rating can coexist with a lower SQI, and an understated venue can achieve top-tier SQI marks.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Rating vs SQI Scatter Matrix */}
        <RatingVsSqiScatter
          initialIndustry={activeTab}
          navigate={navigate}
        />

        {/* Tab Switcher & Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pt-4 border-t border-[#272A26]">
          <div className="flex items-center bg-[#121512] border border-[#272A26] p-1 rounded-md">
            <button
              onClick={() => {
                setActiveTab('restaurant');
                setSelectedTag('all');
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'restaurant'
                  ? 'bg-[#1A1814] text-[#E9A45F] border border-[#D8893A]/40'
                  : 'text-[#A9AAA3] hover:text-[#F2EFE6]'
              }`}
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Restaurants (25)</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('hotel');
                setSelectedTag('all');
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'hotel'
                  ? 'bg-[#181612] text-[#D8BE89] border border-[#C8A96B]/40'
                  : 'text-[#A9AAA3] hover:text-[#F2EFE6]'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Hotels (25)</span>
            </button>
          </div>

          {/* Best-For Filters */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono-data">
            <span className="text-[#A9AAA3] text-[10px] uppercase mr-1">Best For:</span>
            {bestForCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedTag(cat)}
                className={`px-2.5 py-1 rounded text-xs transition-colors ${
                  selectedTag === cat
                    ? 'bg-[#272A26] text-[#F2EFE6]'
                    : 'bg-[#121512] text-[#A9AAA3] hover:text-[#F2EFE6] border border-[#272A26]'
                }`}
                style={{
                  color: selectedTag === cat ? accentColorSoft : undefined,
                }}
              >
                {cat === 'all' ? 'All Ranked' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tie Handling Notice */}
        <div className="mb-6 p-3 bg-[#121512] border border-[#272A26] rounded text-xs text-[#A9AAA3] flex items-center justify-between font-mono-data">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#59D98B] shrink-0" />
            <span>
              Rankings sorted strictly by Standardized SQI Score. Secondary sorting uses confidence and evidence volume.
            </span>
          </div>
          <span>Showing {ranked.length} properties</span>
        </div>

        {/* Oversized Editorial Ranking List */}
        <div className="space-y-4">
          {ranked.map((b, index) => {
            const rankNumber = String(index + 1).padStart(2, '0');

            return (
              <div
                key={b.id}
                onClick={() => navigate(`/${b.industry === 'hotel' ? 'hotels' : 'restaurants'}/${b.slug}`)}
                className="bg-[#121512] border border-[#272A26] hover:border-[#3A3E39] rounded-md p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all group cursor-pointer"
              >
                {/* Left: Rank, Thumbnail & Title */}
                <div className="flex items-start md:items-center gap-4 sm:gap-5 min-w-0">
                  <div
                    className="text-3xl sm:text-4xl font-extrabold font-mono-data shrink-0 opacity-60 group-hover:opacity-100 transition-opacity w-10 sm:w-12"
                    style={{ color: accentColorSoft }}
                  >
                    {rankNumber}
                  </div>

                  {b.hero_image && (
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xs overflow-hidden border border-[#272A26] shrink-0 bg-[#161916]">
                      <img
                        src={b.hero_image}
                        alt={b.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-mono-data text-[#A9AAA3] mb-1">
                      <span>{b.neighborhood}</span>
                      <span>·</span>
                      <span>{b.price_segment}</span>
                      {b.status === 'EMERGING' && (
                        <span className="px-1.5 py-0.5 rounded bg-[#272A26] text-[#59D98B] text-[10px]">
                          Emerging
                        </span>
                      )}
                      {b.score_archetype === 'MODERATE_RATING_HIGH_SQI' && (
                        <span className="px-1.5 py-0.5 rounded bg-[#1F2E22] text-[#59D98B] border border-[#59D98B]/30 text-[10px]">
                          Operational Outperformer
                        </span>
                      )}
                      {b.score_archetype === 'HIGH_RATING_LOW_SQI' && (
                        <span className="px-1.5 py-0.5 rounded bg-[#2E1A1A] text-[#EF4444] border border-[#EF4444]/30 text-[10px]">
                          Sentiment Divergence
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-[#F2EFE6] group-hover:text-white transition-colors truncate">
                      {b.name}
                    </h3>
                    <p className="text-xs text-[#A9AAA3] line-clamp-1 mt-0.5 max-w-xl">
                      {b.why_differ_summary || b.subcategory}
                    </p>

                    {b.best_for.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {b.best_for.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] px-2 py-0.5 rounded-xs bg-[#1A1D1A] border border-[#272A26] text-[#A9AAA3]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Metrics Cluster */}
                <div className="flex items-center justify-between md:justify-end gap-6 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-[#272A26]">
                  
                  {/* Platform rating */}
                  <div className="text-right hidden sm:block">
                    <div className="text-[10px] text-[#A9AAA3] uppercase font-mono-data">
                      Platform Rating
                    </div>
                    <div className="text-xs font-semibold text-[#F2EFE6]">
                      {b.rating_evidence.toFixed(1)} ★
                    </div>
                    <div className="text-[10px] text-[#767873] font-mono-data">
                      {b.review_count.toLocaleString()} reviews
                    </div>
                  </div>

                  {/* Confidence */}
                  <div className="text-right hidden lg:block">
                    <div className="text-[10px] text-[#A9AAA3] uppercase font-mono-data">
                      Confidence
                    </div>
                    <div className="text-xs font-semibold text-[#F2EFE6] font-mono-data">
                      {b.confidence}/100
                    </div>
                    <div className="text-[10px] text-[#59D98B] font-mono-data">
                      Coverage: {b.coverage}%
                    </div>
                  </div>

                  {/* SQI Score */}
                  <div className="text-right pl-4 border-l border-[#272A26]">
                    <div className="text-[10px] font-mono-data uppercase font-semibold" style={{ color: accentColorSoft }}>
                      SQI Score
                    </div>
                    <div className="flex items-baseline justify-end gap-1">
                      <span className="text-3xl font-extrabold font-mono-data" style={{ color: accentColorSoft }}>
                        {b.current_sqi}
                      </span>
                      <span className="text-xs text-[#A9AAA3]">/100</span>
                      <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-[#1A1D1A] text-[#F2EFE6] ml-1">
                        {b.grade}
                      </span>
                    </div>
                  </div>

                  <ArrowRight className="w-5 h-5 text-[#A9AAA3] group-hover:text-[#F2EFE6] group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

