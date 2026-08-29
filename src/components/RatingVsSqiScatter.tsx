import React, { useState, useMemo } from 'react';
import { Business, Industry } from '../types';
import { ALL_BUSINESSES } from '../data';
import { Sparkles, TrendingUp, TrendingDown, Minus, Info, ArrowUpRight, CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';

interface RatingVsSqiScatterProps {
  initialIndustry?: Industry | 'all';
  onSelectBusiness?: (business: Business) => void;
  navigate?: (path: string) => void;
}

export const RatingVsSqiScatter: React.FC<RatingVsSqiScatterProps> = ({
  initialIndustry = 'all',
  onSelectBusiness,
  navigate,
}) => {
  const [filter, setFilter] = useState<Industry | 'all'>(initialIndustry);
  const [hoveredBiz, setHoveredBiz] = useState<Business | null>(null);
  const [selectedBiz, setSelectedBiz] = useState<Business | null>(null);

  const businesses = useMemo(() => {
    if (filter === 'all') return ALL_BUSINESSES;
    return ALL_BUSINESSES.filter((b) => b.industry === filter);
  }, [filter]);

  // Set default selected business if none selected
  const activeBiz = selectedBiz || hoveredBiz || businesses.find(b => b.score_archetype === 'HIGH_RATING_LOW_SQI') || businesses[0];

  // Chart dimensions & scaling
  const width = 800;
  const height = 440;
  const margin = { top: 30, right: 30, bottom: 50, left: 60 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  // Domain constants
  const minRating = 3.6;
  const maxRating = 5.1;
  const minSqi = 65;
  const maxSqi = 100;

  const scaleX = (r: number) => {
    return margin.left + ((r - minRating) / (maxRating - minRating)) * innerWidth;
  };

  const scaleY = (sqi: number) => {
    return margin.top + innerHeight - ((sqi - minSqi) / (maxSqi - minSqi)) * innerHeight;
  };

  // Correlation calculation
  const stats = useMemo(() => {
    const n = businesses.length;
    if (n === 0) return { r: 0, highRatingLowSqi: 0, modRatingHighSqi: 0 };
    const xs = businesses.map(b => b.rating_evidence);
    const ys = businesses.map(b => b.current_sqi);
    const mx = xs.reduce((a, b) => a + b, 0) / n;
    const my = ys.reduce((a, b) => a + b, 0) / n;
    let num = 0, d1 = 0, d2 = 0;
    for (let i = 0; i < n; i++) {
      num += (xs[i] - mx) * (ys[i] - my);
      d1 += (xs[i] - mx) ** 2;
      d2 += (ys[i] - my) ** 2;
    }
    const r = d1 * d2 > 0 ? num / Math.sqrt(d1 * d2) : 0;
    const highRatingLowSqi = businesses.filter(b => b.rating_evidence >= 4.7 && b.current_sqi <= 82).length;
    const modRatingHighSqi = businesses.filter(b => b.rating_evidence <= 4.5 && b.current_sqi >= 88).length;
    return { r: r.toFixed(2), highRatingLowSqi, modRatingHighSqi };
  }, [businesses]);

  const ratingTicks = [3.8, 4.0, 4.2, 4.4, 4.6, 4.8, 5.0];
  const sqiTicks = [70, 75, 80, 85, 90, 95, 100];

  return (
    <div className="bg-[#121512] border border-[#272A26] rounded-lg p-6 my-8 text-[#F2EFE6] shadow-xl">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#272A26]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-xs bg-[#1F241F] text-[#59D98B] font-mono-data text-[10px] uppercase font-bold tracking-wider">
              Dispersion Matrix
            </span>
            <span className="text-xs text-[#A9AAA3] font-mono-data">
              Pearson r = <strong className="text-[#F2EFE6]">{stats.r}</strong> (Weak-to-Moderate Correlation)
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#F2EFE6]">
            Platform Rating vs Standardized SQI
          </h2>
          <p className="text-xs text-[#A9AAA3] mt-1 max-w-2xl">
            SQI evaluates service reliability, consistency, and operational discipline independently from public sentiment. Hover or click any property to see why scores diverge.
          </p>
        </div>

        {/* Industry Filter Buttons */}
        <div className="flex items-center bg-[#090B09] border border-[#272A26] p-1 rounded-md shrink-0">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded text-xs font-mono-data uppercase transition-all ${
              filter === 'all'
                ? 'bg-[#272A26] text-[#F2EFE6] font-bold'
                : 'text-[#A9AAA3] hover:text-[#F2EFE6]'
            }`}
          >
            All (50)
          </button>
          <button
            onClick={() => setFilter('restaurant')}
            className={`px-3 py-1.5 rounded text-xs font-mono-data uppercase transition-all ${
              filter === 'restaurant'
                ? 'bg-[#D8893A]/20 text-[#E9A45F] border border-[#D8893A]/50 font-bold'
                : 'text-[#A9AAA3] hover:text-[#F2EFE6]'
            }`}
          >
            Restaurants (25)
          </button>
          <button
            onClick={() => setFilter('hotel')}
            className={`px-3 py-1.5 rounded text-xs font-mono-data uppercase transition-all ${
              filter === 'hotel'
                ? 'bg-[#C8A96B]/20 text-[#D8BE89] border border-[#C8A96B]/50 font-bold'
                : 'text-[#A9AAA3] hover:text-[#F2EFE6]'
            }`}
          >
            Hotels (25)
          </button>
        </div>
      </div>

      {/* Main Grid: Scatter plot + Why they differ sidebar / bottom panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-start">
        {/* SVG Scatter Chart Area */}
        <div className="lg:col-span-8 bg-[#090B09] border border-[#272A26] rounded-md p-4 relative overflow-hidden">
          {/* Quadrant Watermarks */}
          <div className="absolute top-8 left-16 text-[10px] font-mono-data text-[#59D98B]/30 uppercase tracking-widest pointer-events-none select-none">
            ↖ High SQI · Mod. Rating (Operational Outperformers)
          </div>
          <div className="absolute top-8 right-6 text-[10px] font-mono-data text-[#F2EFE6]/20 uppercase tracking-widest pointer-events-none select-none text-right">
            ↗ High SQI · High Rating (Consensus Elite)
          </div>
          <div className="absolute bottom-16 right-6 text-[10px] font-mono-data text-[#E9A45F]/40 uppercase tracking-widest pointer-events-none select-none text-right">
            ↘ Lower SQI · High Rating (Sentiment Divergence)
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto select-none"
            style={{ minHeight: '340px' }}
          >
            {/* Grid Lines */}
            {sqiTicks.map((tick) => (
              <g key={`sqi-grid-${tick}`}>
                <line
                  x1={margin.left}
                  y1={scaleY(tick)}
                  x2={width - margin.right}
                  y2={scaleY(tick)}
                  stroke="#1A1D1A"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text
                  x={margin.left - 10}
                  y={scaleY(tick) + 4}
                  textAnchor="end"
                  fill="#767873"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  {tick}
                </text>
              </g>
            ))}

            {ratingTicks.map((tick) => (
              <g key={`rating-grid-${tick}`}>
                <line
                  x1={scaleX(tick)}
                  y1={margin.top}
                  x2={scaleX(tick)}
                  y2={height - margin.bottom}
                  stroke="#1A1D1A"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text
                  x={scaleX(tick)}
                  y={height - margin.bottom + 20}
                  textAnchor="middle"
                  fill="#767873"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  {tick.toFixed(1)}★
                </text>
              </g>
            ))}

            {/* Reference Center Lines */}
            <line
              x1={scaleX(4.55)}
              y1={margin.top}
              x2={scaleX(4.55)}
              y2={height - margin.bottom}
              stroke="#272A26"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <line
              x1={margin.left}
              y1={scaleY(85)}
              x2={width - margin.right}
              y2={scaleY(85)}
              stroke="#272A26"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Axis Titles */}
            <text
              x={margin.left + innerWidth / 2}
              y={height - 10}
              textAnchor="middle"
              fill="#A9AAA3"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="bold"
            >
              CONVENTIONAL PUBLIC STAR RATING →
            </text>

            <text
              x={-((margin.top + innerHeight) / 2)}
              y={18}
              transform="rotate(-90)"
              textAnchor="middle"
              fill="#A9AAA3"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="bold"
            >
              STANDARDIZED SQI SCORE (0–100) →
            </text>

            {/* Data Points */}
            {businesses.map((b) => {
              const cx = scaleX(b.rating_evidence);
              const cy = scaleY(b.current_sqi);
              const isSelected = activeBiz?.id === b.id;
              const isRestaurant = b.industry === 'restaurant';
              const dotColor = isRestaurant ? '#E9A45F' : '#D8BE89';
              const isOutlierHighLow = b.rating_evidence >= 4.7 && b.current_sqi <= 82;
              const isOutlierModHigh = b.rating_evidence <= 4.5 && b.current_sqi >= 88;

              return (
                <g
                  key={b.id}
                  className="cursor-pointer transition-transform duration-150"
                  onClick={() => {
                    setSelectedBiz(b);
                    if (onSelectBusiness) onSelectBusiness(b);
                  }}
                  onMouseEnter={() => setHoveredBiz(b)}
                  onMouseLeave={() => setHoveredBiz(null)}
                >
                  {/* Outer pulse / focus ring if selected or divergent */}
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="16"
                      fill={isRestaurant ? '#D8893A' : '#C8A96B'}
                      fillOpacity="0.25"
                      stroke={dotColor}
                      strokeWidth="1.5"
                    />
                  )}

                  {isOutlierHighLow && !isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="10"
                      fill="#EF4444"
                      fillOpacity="0.15"
                      stroke="#EF4444"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                  )}

                  {isOutlierModHigh && !isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="10"
                      fill="#59D98B"
                      fillOpacity="0.15"
                      stroke="#59D98B"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                  )}

                  {/* The dot circle */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 7 : 5}
                    fill={isSelected ? '#F2EFE6' : dotColor}
                    stroke={isSelected ? dotColor : '#090B09'}
                    strokeWidth={isSelected ? 3 : 1.5}
                    className="transition-all hover:scale-125"
                  />

                  {/* Micro label for notable divergent properties */}
                  {(isSelected || isOutlierHighLow || isOutlierModHigh) && (
                    <text
                      x={cx + (cx > width - 180 ? -10 : 10)}
                      y={cy - 8}
                      textAnchor={cx > width - 180 ? 'end' : 'start'}
                      fill={isSelected ? '#F2EFE6' : '#A9AAA3'}
                      fontSize={isSelected ? '11' : '9.5'}
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      fontFamily="sans-serif"
                      className="pointer-events-none"
                    >
                      {b.name}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Chart Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 mt-2 border-t border-[#1A1D1A] text-[11px] font-mono-data text-[#A9AAA3]">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E9A45F] inline-block" />
                <span>Restaurant</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D8BE89] inline-block" />
                <span>Hotel</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-[#EF4444] bg-[#EF4444]/20 inline-block" />
                <span>High Rating / Lower SQI</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-[#59D98B] bg-[#59D98B]/20 inline-block" />
                <span>Moderate Rating / High SQI</span>
              </span>
            </div>
            <span className="text-[#767873]">Click any point for breakdown</span>
          </div>
        </div>

        {/* Why They Differ Detail Panel */}
        <div className="lg:col-span-4 bg-[#090B09] border border-[#272A26] rounded-md p-5 flex flex-col justify-between h-full">
          {activeBiz ? (
            <div>
              {/* Header Badge */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className="px-2 py-0.5 rounded text-[10px] font-mono-data uppercase font-bold tracking-wider"
                  style={{
                    backgroundColor: activeBiz.industry === 'restaurant' ? 'rgba(216, 137, 58, 0.15)' : 'rgba(200, 169, 107, 0.15)',
                    color: activeBiz.industry === 'restaurant' ? '#E9A45F' : '#D8BE89',
                    border: `1px solid ${activeBiz.industry === 'restaurant' ? 'rgba(216, 137, 58, 0.4)' : 'rgba(200, 169, 107, 0.4)'}`,
                  }}
                >
                  {activeBiz.industry === 'restaurant' ? 'Restaurant' : 'Hotel'} · {activeBiz.neighborhood}
                </span>

                <span className="text-[11px] font-mono-data text-[#A9AAA3]">
                  Archetype: <strong className="text-[#F2EFE6]">{activeBiz.score_archetype?.replace(/_/g, ' ') || 'STANDARD'}</strong>
                </span>
              </div>

              {/* Business Name */}
              <h3 className="text-xl font-bold text-[#F2EFE6] leading-tight mb-1">
                {activeBiz.name}
              </h3>
              <p className="text-xs text-[#A9AAA3] line-clamp-1 mb-4">
                {activeBiz.subcategory}
              </p>

              {/* Side by Side Score Metrics */}
              <div className="grid grid-cols-2 gap-3 p-3 bg-[#121512] border border-[#272A26] rounded-md mb-4 font-mono-data">
                <div className="border-r border-[#272A26] pr-2">
                  <div className="text-[10px] text-[#A9AAA3] uppercase tracking-wider">
                    Platform Rating
                  </div>
                  <div className="text-2xl font-extrabold text-[#F2EFE6] mt-0.5">
                    {activeBiz.rating_evidence.toFixed(1)} <span className="text-sm font-normal text-[#D8893A]">★</span>
                  </div>
                  <div className="text-[10px] text-[#767873] mt-0.5">
                    {activeBiz.review_count.toLocaleString()} public reviews
                  </div>
                </div>

                <div className="pl-2">
                  <div className="text-[10px] text-[#E9A45F] uppercase tracking-wider">
                    SQI Quality Score
                  </div>
                  <div className="text-2xl font-extrabold text-[#59D98B] mt-0.5 flex items-baseline gap-1">
                    {activeBiz.current_sqi}
                    <span className="text-xs text-[#A9AAA3]">/100</span>
                    <span className="text-xs px-1 rounded bg-[#272A26] text-[#F2EFE6] ml-1">
                      {activeBiz.grade}
                    </span>
                  </div>
                  <div className="text-[10px] text-[#59D98B] mt-0.5">
                    Confidence: {activeBiz.confidence}% · {activeBiz.trend}
                  </div>
                </div>
              </div>

              {/* Why They Differ Explanation */}
              <div className="space-y-3">
                <div className="text-[11px] font-mono-data text-[#E9A45F] uppercase font-bold tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#E9A45F]" />
                  <span>Why They Differ</span>
                </div>

                <p className="text-xs text-[#F2EFE6]/90 leading-relaxed bg-[#161916] p-3 rounded border border-[#272A26]">
                  {activeBiz.why_differ_summary ||
                    'SQI evaluates operational reliability, service recovery, and consistency beyond raw customer sentiment.'}
                </p>

                {/* Divergent Dimensions List */}
                {activeBiz.divergent_dimensions && activeBiz.divergent_dimensions.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="text-[10px] font-mono-data text-[#A9AAA3] uppercase">
                      Key Explanatory Dimensions:
                    </div>
                    {activeBiz.divergent_dimensions.map((dim, idx) => (
                      <div
                        key={idx}
                        className="text-xs bg-[#121512] border border-[#272A26] rounded p-2 flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between font-mono-data">
                          <span className="font-semibold text-[#F2EFE6]">{dim.name}</span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              dim.delta >= 0 ? 'bg-[#1F2E22] text-[#59D98B]' : 'bg-[#2E1A1A] text-[#EF4444]'
                            }`}
                          >
                            Score: {dim.score} ({dim.delta >= 0 ? `+${dim.delta}` : dim.delta})
                          </span>
                        </div>
                        <p className="text-[11px] text-[#A9AAA3] leading-snug">
                          {dim.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-xs text-[#A9AAA3]">
              Select any point on the chart to inspect its divergence profile.
            </div>
          )}

          {/* Action button */}
          {activeBiz && navigate && (
            <button
              onClick={() => navigate(`/${activeBiz.industry === 'hotel' ? 'hotels' : 'restaurants'}/${activeBiz.slug}`)}
              className="mt-5 w-full py-2.5 px-4 bg-[#1F241F] hover:bg-[#272A26] border border-[#272A26] hover:border-[#3A3E39] text-[#F2EFE6] text-xs font-semibold rounded transition-all flex items-center justify-center gap-2 group"
            >
              <span>View Full Service Audit for {activeBiz.name}</span>
              <ArrowUpRight className="w-4 h-4 text-[#59D98B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
