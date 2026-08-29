import React from 'react';
import { BookOpen, Layers, ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight, HelpCircle } from 'lucide-react';
import { RESTAURANT_MODEL_V1, HOTEL_MODEL_V1 } from '../data/models';

interface MethodologyViewProps {
  navigate: (path: string) => void;
}

export const MethodologyView: React.FC<MethodologyViewProps> = ({ navigate }) => {
  return (
    <div className="min-h-screen text-[#F2EFE6] bg-[#090B09] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-[#272A26] pb-8 mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#161916] border border-[#272A26] rounded-xs text-[11px] font-mono-data uppercase tracking-widest text-[#59D98B] mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>STANDARDIZED MEASUREMENT SPECIFICATION · V1.0</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F2EFE6] mb-4">
            SQI Methodology & Mathematical Rules
          </h1>
          <p className="text-base text-[#A9AAA3] leading-relaxed">
            Service Quality Intelligence (SQI) replaces opaque user-generated star ratings with an open, mathematically deterministic scoring framework grounded in operational parameters and evidence quality weights.
          </p>
        </div>

        {/* 1. The Core Problem */}
        <section className="mb-16 space-y-4">
          <span className="text-[11px] font-mono-data uppercase tracking-widest text-[#59D98B]">
            01 · FOUNDATIONAL PREMISE
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F2EFE6]">
            The Structural Failure of Star Ratings
          </h2>
          <p className="text-sm text-[#A9AAA3] leading-relaxed">
            Consumer review platforms aggregate subjective 1-to-5 star ratings into raw arithmetic means. This produces critical distortion:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-5 bg-[#121512] border border-[#272A26] rounded-md space-y-2">
              <h4 className="text-sm font-bold text-[#F2EFE6]">Volume Conflation</h4>
              <p className="text-xs text-[#A9AAA3] leading-relaxed">
                Platforms treat a 4.8★ with 30 reviews identically to a 4.8★ with 30,000 reviews, hiding statistical uncertainty.
              </p>
            </div>

            <div className="p-5 bg-[#121512] border border-[#272A26] rounded-md space-y-2">
              <h4 className="text-sm font-bold text-[#F2EFE6]">Dimensional Invisibility</h4>
              <p className="text-xs text-[#A9AAA3] leading-relaxed">
                A single rating merges food quality, wait times, hygiene, and value into one number, hiding operational failure points.
              </p>
            </div>

            <div className="p-5 bg-[#121512] border border-[#272A26] rounded-md space-y-2">
              <h4 className="text-sm font-bold text-[#F2EFE6]">Recency Blindness</h4>
              <p className="text-xs text-[#A9AAA3] leading-relaxed">
                Management or chef departures 3 months ago are washed out by 5 years of historical review momentum.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Mathematical Formulation */}
        <section className="mb-16 bg-[#121512] border border-[#272A26] p-8 rounded-md space-y-6">
          <span className="text-[11px] font-mono-data uppercase tracking-widest text-[#59D98B]">
            02 · MATHEMATICAL FORMULATION
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F2EFE6]">
            Deterministic Calculation Architecture
          </h2>

          <div className="space-y-4 font-mono-data text-xs bg-[#090B09] p-6 rounded border border-[#272A26] text-[#F2EFE6]">
            <div className="text-[#59D98B] font-bold text-sm">
              SQI = Σ ( DimensionScore_i × DimensionWeight_i ) / Σ ( ActiveDimensionWeights )
            </div>
            <div className="text-[#A9AAA3] pt-2 text-[11px]">
              Where each DimensionScore is computed from its measured parameter evidence:
            </div>
            <div className="text-[#F2EFE6] pt-1">
              DimensionScore = Σ ( ParamScore_j × EQ_j × Indep_j × Temp_j × ParamWeight_j ) / Σ ( EQ_j × Indep_j × Temp_j × ParamWeight_j )
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#A9AAA3]">
            <div>
              <strong className="text-[#F2EFE6] block mb-1">Evidence Quality (EQ)</strong>
              Score between 0–100 evaluating excerpt directness, verified stay corroboration, and descriptive depth.
            </div>
            <div>
              <strong className="text-[#F2EFE6] block mb-1">Independence Factor (Indep)</strong>
              Discounting multiplier applied to promotional, influencer, or internal brand marketing claims.
            </div>
            <div>
              <strong className="text-[#F2EFE6] block mb-1">Temporal Relevance (Temp)</strong>
              Time decay weighting prioritizing recent operating quarters over stale multi-year archives.
            </div>
          </div>
        </section>

        {/* 3. The Missing Data Rule */}
        <section className="mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#161916] rounded text-[10px] font-mono-data uppercase tracking-wider text-[#59D98B]">
            <ShieldCheck className="w-3.5 h-3.5" />
            CRITICAL GOVERNANCE MANDATE
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F2EFE6]">
            The Missing Data Rule
          </h2>
          
          <div className="p-6 bg-[#181A18] border border-[#2C382C] rounded-md space-y-3 text-xs text-[#A9AAA3] leading-relaxed">
            <p className="text-sm font-semibold text-[#F2EFE6]">
              If a parameter or dimension lacks sufficient evidence:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#F2EFE6]">
              <li>DO NOT assign zero.</li>
              <li>DO NOT assign an arbitrary penalty score.</li>
              <li>DO NOT artificially suppress the venue&rsquo;s observed quality.</li>
              <li>Mark status as <code>INSUFFICIENT_EVIDENCE</code> and proportionally redistribute available weight across measured parameters.</li>
            </ul>
            <p className="pt-2 text-[11px] text-[#59D98B] font-mono-data">
              Missing evidence reduces coverage and confidence, NOT quality.
            </p>
          </div>
        </section>

        {/* 4. Confidence vs SQI Quality */}
        <section className="mb-16 space-y-4">
          <span className="text-[11px] font-mono-data uppercase tracking-widest text-[#59D98B]">
            04 · ORTHOGONAL MEASUREMENT AXES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F2EFE6]">
            Confidence Is Not Quality
          </h2>
          <p className="text-sm text-[#A9AAA3] leading-relaxed">
            SQI strictly separates quality (how good the service is) from confidence (how certain we are of the measurement).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-6 bg-[#121512] border border-[#272A26] rounded-md space-y-2">
              <span className="text-xs font-mono-data uppercase text-[#59D98B] font-bold">
                SQI Quality Score (0–100)
              </span>
              <p className="text-xs text-[#A9AAA3] leading-relaxed">
                Represents the expected caliber of service delivered during a standard visit. A new venue can have an SQI of 95 if every verified diner experiences exceptional craft.
              </p>
            </div>

            <div className="p-6 bg-[#121512] border border-[#272A26] rounded-md space-y-2">
              <span className="text-xs font-mono-data uppercase text-[#A9AAA3] font-bold">
                Confidence Index (0–100)
              </span>
              <p className="text-xs text-[#A9AAA3] leading-relaxed">
                Function of evidence volume, source diversity, temporal consistency, and cross-source agreement. A high-quality venue with 50 reviews will have high SQI (94) but moderate confidence (72).
              </p>
            </div>
          </div>
        </section>

        {/* 5. Industry Dimension Specifications */}
        <section className="mb-16 space-y-8">
          <div>
            <span className="text-[11px] font-mono-data uppercase tracking-widest text-[#59D98B]">
              05 · CALIBRATED INDUSTRY MODELS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F2EFE6] mt-1">
              Active Dimensional Models
            </h2>
          </div>

          {/* Restaurant Model Table */}
          <div className="bg-[#121512] border border-[#272A26] rounded-md overflow-hidden">
            <div className="p-4 bg-[#1A1814] border-b border-[#272A26] flex items-center justify-between">
              <div className="text-xs font-mono-data uppercase font-bold text-[#E9A45F]">
                RESTAURANT_V1.0 (8 Dimensions · 100% Weight)
              </div>
              <span className="text-[10px] font-mono-data text-[#A9AAA3]">Mumbai Calibration</span>
            </div>

            <div className="divide-y divide-[#272A26] text-xs">
              {RESTAURANT_MODEL_V1.dimensions.map((dim) => (
                <div key={dim.id} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                  <div className="md:col-span-4">
                    <span className="font-bold text-[#F2EFE6] uppercase">{dim.name}</span>
                    <span className="text-[10px] font-mono-data text-[#E9A45F] ml-2 font-bold">
                      ({dim.weight}% wt)
                    </span>
                  </div>
                  <div className="md:col-span-8 text-[#A9AAA3] text-[11px]">
                    {dim.description}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hotel Model Table */}
          <div className="bg-[#121512] border border-[#272A26] rounded-md overflow-hidden">
            <div className="p-4 bg-[#181612] border-b border-[#272A26] flex items-center justify-between">
              <div className="text-xs font-mono-data uppercase font-bold text-[#D8BE89]">
                HOTEL_V1.0 (8 Dimensions · 100% Weight)
              </div>
              <span className="text-[10px] font-mono-data text-[#A9AAA3]">Mumbai Calibration</span>
            </div>

            <div className="divide-y divide-[#272A26] text-xs">
              {HOTEL_MODEL_V1.dimensions.map((dim) => (
                <div key={dim.id} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                  <div className="md:col-span-4">
                    <span className="font-bold text-[#F2EFE6] uppercase">{dim.name}</span>
                    <span className="text-[10px] font-mono-data text-[#D8BE89] ml-2 font-bold">
                      ({dim.weight}% wt)
                    </span>
                  </div>
                  <div className="md:col-span-8 text-[#A9AAA3] text-[11px]">
                    {dim.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
