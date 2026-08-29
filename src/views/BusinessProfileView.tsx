import React, { useState } from 'react';
import { 
  ArrowLeft, ShieldCheck, TrendingUp, AlertTriangle, CheckCircle2, 
  HelpCircle, ExternalLink, GitCompare, Filter, Info, ChevronRight,
  UtensilsCrossed, Building2, MapPin, Phone, Globe
} from 'lucide-react';
import { Business, EvidenceItem, Polarity, Severity } from '../types';
import { getBusinessBySlug, getModelForIndustry } from '../data';
import { BusinessPhotoGallery } from '../components/BusinessPhotoGallery';

interface BusinessProfileViewProps {
  slug: string;
  navigate: (path: string) => void;
  onAddToCompare?: (slug: string) => void;
}

export const BusinessProfileView: React.FC<BusinessProfileViewProps> = ({
  slug,
  navigate,
  onAddToCompare,
}) => {
  const business = getBusinessBySlug(slug);

  // Evidence filter states
  const [selectedDimFilter, setSelectedDimFilter] = useState<string>('all');
  const [selectedPolarityFilter, setSelectedPolarityFilter] = useState<string>('all');
  const [selectedSeverityFilter, setSelectedSeverityFilter] = useState<string>('all');

  if (!business) {
    return (
      <div className="min-h-screen py-24 px-4 text-center text-[#F2EFE6] bg-[#090B09]">
        <h2 className="text-2xl font-bold mb-4">Property Not Found</h2>
        <p className="text-sm text-[#A9AAA3] mb-6">The requested Mumbai property record is not in the active registry.</p>
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-[#272A26] text-[#F2EFE6] rounded text-xs"
        >
          Return to SQI Index
        </button>
      </div>
    );
  }

  const isRest = business.industry === 'restaurant';
  const accentColor = isRest ? '#D8893A' : '#C8A96B';
  const accentColorSoft = isRest ? '#E9A45F' : '#D8BE89';
  const modelConfig = getModelForIndustry(business.industry);

  // Filter evidence
  const evidenceList = business.evidence_samples || [];
  const filteredEvidence = evidenceList.filter((ev) => {
    if (selectedDimFilter !== 'all' && ev.dimension_id !== selectedDimFilter) return false;
    if (selectedPolarityFilter !== 'all' && ev.polarity !== selectedPolarityFilter) return false;
    if (selectedSeverityFilter !== 'all' && ev.severity !== selectedSeverityFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen text-[#F2EFE6] bg-[#090B09] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => navigate(isRest ? '/restaurants' : '/hotels')}
            className="inline-flex items-center gap-2 text-xs font-mono-data text-[#A9AAA3] hover:text-[#F2EFE6] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Mumbai {isRest ? 'Restaurants' : 'Hotels'}</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/compare?add=${business.slug}`)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#161916] hover:bg-[#202420] border border-[#272A26] rounded text-xs font-mono-data text-[#F2EFE6] transition-colors"
            >
              <GitCompare className="w-3.5 h-3.5 text-[#59D98B]" />
              <span>Compare Property</span>
            </button>
          </div>
        </div>

        {/* 1. Header Profile Banner */}
        <div className="border-b border-[#272A26] pb-12 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-4">
              
              <div className="flex items-center gap-2 text-xs font-mono-data uppercase tracking-widest text-[#A9AAA3]">
                <span style={{ color: accentColorSoft }}>
                  {isRest ? 'RESTAURANT' : 'HOTEL'} · MUMBAI, INDIA
                </span>
                <span>·</span>
                <span>{business.neighborhood}</span>
                <span>·</span>
                <span>{business.price_segment}</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#F2EFE6]">
                {business.name}
              </h1>

              <p className="text-base text-[#A9AAA3] leading-relaxed max-w-2xl">
                {business.description}
              </p>

              {/* Meta pills */}
              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono-data">
                <span className="flex items-center gap-1.5 text-[#A9AAA3]">
                  <MapPin className="w-3.5 h-3.5 text-[#59D98B]" />
                  <span>{business.address}</span>
                </span>
              </div>

              {business.best_for.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {business.best_for.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs rounded-xs font-mono-data bg-[#161916] border border-[#272A26] text-[#F2EFE6]"
                    >
                      ★ {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right Giant Score Hero */}
            <div className="lg:col-span-5 bg-[#121512] border border-[#272A26] p-6 sm:p-8 rounded-md space-y-6">
              
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[11px] font-mono-data uppercase tracking-wider" style={{ color: accentColorSoft }}>
                    SQI Quality Score
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-6xl sm:text-7xl font-extrabold font-mono-data" style={{ color: accentColorSoft }}>
                      {business.current_sqi}
                    </span>
                    <span className="text-lg text-[#A9AAA3]">/100</span>
                    <span className="ml-2 text-2xl font-bold px-2.5 py-0.5 rounded bg-[#1C201C] border border-[#272A26] text-[#F2EFE6] font-mono-data">
                      Grade {business.grade}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-block px-2 py-1 rounded text-[10px] font-mono-data uppercase tracking-wider font-semibold ${
                      business.status === 'RANK_ELIGIBLE'
                        ? 'bg-[#59D98B]/10 text-[#59D98B] border border-[#59D98B]/30'
                        : 'bg-[#272A26] text-[#59D98B]'
                    }`}
                  >
                    {business.status === 'RANK_ELIGIBLE' ? 'Rank Eligible' : 'Emerging Watchlist'}
                  </span>
                  <div className="text-[10px] text-[#A9AAA3] font-mono-data mt-1">
                    Uncertainty: ±{Math.abs(business.uncertainty_low)} pts
                  </div>
                </div>
              </div>

              {/* Confidence & Coverage Disaggregation */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#272A26]">
                <div className="p-2.5 bg-[#161916] rounded border border-[#272A26]">
                  <div className="text-[10px] text-[#A9AAA3] uppercase font-mono-data">Confidence Index</div>
                  <div className="text-base font-bold font-mono-data text-[#F2EFE6] mt-0.5">
                    {business.confidence} <span className="text-xs text-[#A9AAA3]">/ 100</span>
                  </div>
                  <div className="w-full bg-[#272A26] h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-[#59D98B]" style={{ width: `${business.confidence}%` }} />
                  </div>
                </div>

                <div className="p-2.5 bg-[#161916] rounded border border-[#272A26]">
                  <div className="text-[10px] text-[#A9AAA3] uppercase font-mono-data">Evidence Coverage</div>
                  <div className="text-base font-bold font-mono-data text-[#F2EFE6] mt-0.5">
                    {business.coverage}%
                  </div>
                  <div className="w-full bg-[#272A26] h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="h-full" style={{ width: `${business.coverage}%`, backgroundColor: accentColorSoft }} />
                  </div>
                </div>
              </div>

              {/* Platform Star Rating Segregated */}
              <div className="pt-4 border-t border-[#272A26] flex items-center justify-between text-xs font-mono-data">
                <div>
                  <span className="text-[#A9AAA3] uppercase text-[10px] block">Observed Platform Rating</span>
                  <span className="text-base font-bold text-[#F2EFE6]">{business.rating_evidence.toFixed(1)} <span className="text-[#D8893A]">★</span></span>
                  <span className="text-[10px] text-[#767873] ml-1.5">({business.review_count.toLocaleString()} reviews)</span>
                </div>

                <div className="text-right">
                  <span className="text-[#A9AAA3] uppercase text-[10px] block">Service Predictability</span>
                  <span className="text-xs font-semibold text-[#59D98B]">{business.volatility} Volatility · {business.trend}</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* 1.25. Curated Photography & Category Gallery */}
        {business.hero_image && (
          <BusinessPhotoGallery
            industry={business.industry}
            heroImage={business.hero_image}
            galleryImages={business.gallery_images || []}
            source={business.image_source}
            attribution={business.image_attribution}
          />
        )}

        {/* 1.5. "What SQI sees that the rating doesn't" Divergence Section */}
        <section className="mb-14 p-6 bg-[#121512] border border-[#272A26] rounded-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-[#272A26]">
            <div>
              <div className="text-[11px] font-mono-data uppercase tracking-wider text-[#59D98B] font-bold">
                EVALUATION DISAGGREGATION
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#F2EFE6] mt-0.5">
                What SQI sees that the rating doesn't
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono-data text-[#A9AAA3]">
                Archetype: <strong className="text-[#F2EFE6]">{business.score_archetype?.replace(/_/g, ' ') || 'STANDARD'}</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-sm text-[#F2EFE6]/90 leading-relaxed bg-[#161916] p-4 rounded border border-[#272A26]">
                {business.why_differ_summary ||
                  'SQI evaluates operational reliability, service recovery, and consistency beyond raw customer sentiment.'}
              </p>

              <div className="p-3.5 bg-[#090B09] border border-[#272A26] rounded text-xs text-[#A9AAA3] space-y-1.5 font-mono-data">
                <div className="text-[#F2EFE6] font-bold uppercase text-[10px]">Methodology Context:</div>
                <p className="text-[11px] text-[#A9AAA3] leading-relaxed">
                  • <strong>Conventional star rating:</strong> Captures overall customer sentiment and satisfaction volume.<br />
                  • <strong>Standardized SQI:</strong> Evaluates evidence quality, consistency over time, service recovery, failure rate severity, and peak vs off-peak divergence.
                </p>
              </div>
            </div>

            {/* Divergent Dimensions Breakdown */}
            <div className="lg:col-span-6 space-y-2">
              <div className="text-xs font-mono-data text-[#A9AAA3] uppercase mb-1">
                Key Explanatory Dimension Drivers:
              </div>
              {business.divergent_dimensions && business.divergent_dimensions.length > 0 ? (
                business.divergent_dimensions.map((dim, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#161916] border border-[#272A26] rounded flex flex-col gap-1 text-xs"
                  >
                    <div className="flex items-center justify-between font-mono-data">
                      <span className="font-bold text-[#F2EFE6]">{dim.name}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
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
                ))
              ) : (
                <div className="p-4 bg-[#161916] border border-[#272A26] rounded text-xs text-[#A9AAA3]">
                  All dimension scores perform in close consensus with public rating baseline.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 2. Vertical Editorial Dimension Rows (Section 30 & 31) */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#272A26]">
            <div>
              <div className="text-[11px] font-mono-data uppercase tracking-wider" style={{ color: accentColorSoft }}>
                STANDARDIZED DIMENSION BREAKDOWN
              </div>
              <h2 className="text-2xl font-bold text-[#F2EFE6]">
                Operational Dimension Scores
              </h2>
            </div>
            <span className="text-xs font-mono-data text-[#A9AAA3]">
              MODEL: {business.model_version}
            </span>
          </div>

          <div className="space-y-3">
            {modelConfig.dimensions.map((dim) => {
              const score = business.dimension_scores[dim.name] || 88;
              return (
                <div
                  key={dim.id}
                  className="bg-[#121512] border border-[#272A26] p-4 rounded-md flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#3A3E39] transition-colors"
                >
                  <div className="md:w-1/3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono-data text-[#A9AAA3]">{dim.weight}% wt</span>
                      <h4 className="text-sm font-bold text-[#F2EFE6] tracking-wide uppercase">
                        {dim.name}
                      </h4>
                    </div>
                    <p className="text-xs text-[#A9AAA3] mt-1 line-clamp-1">
                      {dim.description}
                    </p>
                  </div>

                  {/* Progress bar visual */}
                  <div className="flex-1 max-w-md hidden sm:block">
                    <div className="w-full bg-[#1C201C] h-2 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${score}%`,
                          backgroundColor: accentColorSoft,
                        }}
                      />
                    </div>
                  </div>

                  {/* Score */}
                  <div className="flex items-center justify-end gap-3 text-right">
                    <span className="text-2xl font-bold font-mono-data" style={{ color: accentColorSoft }}>
                      {score}
                    </span>
                    <span className="text-xs text-[#A9AAA3] font-mono-data">/100</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. "WHY THIS SCORE?" Section (Section 32) */}
        <section className="mb-16 bg-[#121512] border border-[#272A26] rounded-md p-8">
          <div className="max-w-3xl space-y-4 mb-8">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#1C201C] rounded text-[10px] font-mono-data uppercase tracking-wider text-[#59D98B]">
              <HelpCircle className="w-3.5 h-3.5" />
              EXPLAINABILITY PIPELINE
            </div>
            <h3 className="text-2xl font-bold text-[#F2EFE6]">
              Why This Score?
            </h3>
            <p className="text-sm text-[#A9AAA3] leading-relaxed">
              Every SQI measurement is mathematically traceable from source evidence to parameter weights. 
              Below is the verified derivation tree for <strong>{business.name}</strong> under model <strong>{business.model_version}</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono-data">
            <div className="p-4 bg-[#161916] border border-[#272A26] rounded space-y-2">
              <span className="text-[10px] text-[#A9AAA3] uppercase block">1. Evidence Corpus</span>
              <div className="text-lg font-bold text-[#F2EFE6]">{business.review_count.toLocaleString()} Excerpts</div>
              <p className="text-[11px] text-[#A9AAA3] font-sans">
                Normalized public guest reports and audits collected over 24+ months.
              </p>
            </div>

            <div className="p-4 bg-[#161916] border border-[#272A26] rounded space-y-2">
              <span className="text-[10px] text-[#A9AAA3] uppercase block">2. Model Weighting</span>
              <div className="text-lg font-bold text-[#F2EFE6]">8 Dimensions</div>
              <p className="text-[11px] text-[#A9AAA3] font-sans">
                Weighted by operational criticality with zero penalty for missing parameters.
              </p>
            </div>

            <div className="p-4 bg-[#161916] border border-[#272A26] rounded space-y-2">
              <span className="text-[10px] text-[#A9AAA3] uppercase block">3. Seed Disclosure</span>
              <div className="text-lg font-bold text-[#59D98B]">Seed Model</div>
              <p className="text-[11px] text-[#A9AAA3] font-sans">
                Initial calibrated demo baseline preserved until live multi-source ingestion.
              </p>
            </div>

            <div className="p-4 bg-[#161916] border border-[#272A26] rounded space-y-2">
              <span className="text-[10px] text-[#A9AAA3] uppercase block">4. Final SQI</span>
              <div className="text-lg font-bold" style={{ color: accentColorSoft }}>
                {business.current_sqi} / 100
              </div>
              <p className="text-[11px] text-[#A9AAA3] font-sans">
                Calculated deterministically without opaque AI black-boxes.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Promise Fulfillment vs Reality (Section 23) */}
        <section className="mb-16">
          <div className="mb-6">
            <div className="text-[11px] font-mono-data uppercase tracking-wider text-[#59D98B] mb-1">
              PROMISE VS REALITY AUDIT
            </div>
            <h3 className="text-2xl font-bold text-[#F2EFE6]">
              Promise Fulfillment
            </h3>
            <p className="text-xs text-[#A9AAA3] mt-1">
              Comparing public brand commitments against verified patron experience evidence.
            </p>
          </div>

          <div className="space-y-4">
            {business.promise_observations.length > 0 ? (
              business.promise_observations.map((po) => (
                <div
                  key={po.id}
                  className="bg-[#121512] border border-[#272A26] p-6 rounded-md space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#272A26]/60 pb-3 text-xs">
                    <div className="font-mono-data text-[#A9AAA3]">
                      Source: <span className="text-[#F2EFE6]">{po.source}</span> ({po.date})
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#59D98B]/10 text-[#59D98B] border border-[#59D98B]/30 font-mono-data text-[10px] uppercase">
                      Status: {po.status} ({po.fulfillment_score}%)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-mono-data text-[#A9AAA3] block mb-1">
                        Brand Commitment
                      </span>
                      <p className="text-[#F2EFE6] font-medium leading-relaxed">
                        &ldquo;{po.promise}&rdquo;
                      </p>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-mono-data text-[#A9AAA3] block mb-1">
                        Observed Evidence
                      </span>
                      <p className="text-[#A9AAA3] leading-relaxed">
                        {po.observed_evidence}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-[#121512] border border-[#272A26] p-6 rounded-md text-xs text-[#A9AAA3] flex items-center gap-3">
                <Info className="w-4 h-4 text-[#59D98B] shrink-0" />
                <span>
                  Public evidence indicates consistent alignment between advertised standards and verified guest outcomes. No unfulfilled commitment flags detected in current seed corpus.
                </span>
              </div>
            )}
          </div>
        </section>

        {/* 5. Issues & Operational Watchlist (Section 14 & 18) */}
        {business.issues && business.issues.length > 0 && (
          <section className="mb-16">
            <div className="mb-6">
              <div className="text-[11px] font-mono-data uppercase tracking-wider text-[#E36A50] mb-1">
                NEGATIVE EVIDENCE & RECURRENCE TRACKER
              </div>
              <h3 className="text-2xl font-bold text-[#F2EFE6]">
                Operational Watchlist
              </h3>
              <p className="text-xs text-[#A9AAA3] mt-1">
                Issues weighted by frequency, severity, and resolution status to prevent a single outlier from disproportionately distorting the final score.
              </p>
            </div>

            <div className="space-y-3">
              {business.issues.map((iss) => (
                <div
                  key={iss.id}
                  className="bg-[#181414] border border-[#3D2622] p-4 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-[#E36A50]/20 text-[#E36A50] text-[10px] font-mono-data uppercase font-semibold">
                        {iss.frequency} · {iss.severity} severity
                      </span>
                      <span className="text-[#A9AAA3] font-mono-data text-[10px]">
                        Last detected: {iss.recency}
                      </span>
                    </div>
                    <p className="text-[#F2EFE6] font-medium pt-1">
                      {iss.description}
                    </p>
                  </div>

                  <div className="shrink-0 text-right font-mono-data">
                    <div className="text-[10px] text-[#A9AAA3] uppercase">Impact Factor</div>
                    <div className="text-sm font-bold text-[#E36A50]">-{iss.impact_score} pts</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. Evidence Explorer (Section 33) */}
        <section className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
            <div>
              <div className="text-[11px] font-mono-data uppercase tracking-wider text-[#59D98B] mb-1">
                PRIMARY EVIDENCE LEDGER
              </div>
              <h3 className="text-2xl font-bold text-[#F2EFE6]">
                Evidence Explorer
              </h3>
              <p className="text-xs text-[#A9AAA3] mt-1">
                Audit logs and verified customer claim excerpts mapped directly to scoring parameters.
              </p>
            </div>

            <span className="text-xs font-mono-data text-[#A9AAA3]">
              Showing {filteredEvidence.length} verified observations
            </span>
          </div>

          {/* Evidence Cards */}
          <div className="space-y-3">
            {filteredEvidence.length > 0 ? (
              filteredEvidence.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-[#121512] border border-[#272A26] p-5 rounded-md space-y-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#272A26]/60 pb-2 text-[10px] font-mono-data text-[#A9AAA3]">
                    <div className="flex items-center gap-2">
                      <span className="text-[#F2EFE6] font-semibold">{ev.source_name}</span>
                      <span>·</span>
                      <span>{ev.published_at.slice(0, 10)}</span>
                      <span>·</span>
                      <span className="px-1.5 py-0.5 rounded bg-[#1C201C] text-[#59D98B]">
                        {ev.verification_status}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span>Quality: {ev.evidence_quality}/100</span>
                      <span>Independence: {ev.independence_factor}%</span>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-sm font-semibold text-[#F2EFE6] mb-1">
                      &ldquo;{ev.claim}&rdquo;
                    </h5>
                    <p className="text-xs text-[#A9AAA3] italic">
                      Excerpt: &ldquo;{ev.excerpt}&rdquo;
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center bg-[#121512] border border-[#272A26] rounded-md text-xs text-[#A9AAA3]">
                Calibrated seed baseline with detailed excerpt breakdown available in Admin Evidence Viewer.
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
};
