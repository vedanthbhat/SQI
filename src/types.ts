export type Industry = 'restaurant' | 'hotel';

export type BusinessStatus = 'DISCOVERED' | 'EMERGING' | 'RANK_ELIGIBLE' | 'NOT_YET_RATED';

export type Polarity = 'positive' | 'negative' | 'mixed' | 'neutral';

export type Severity = 'none' | 'minor' | 'moderate' | 'major' | 'critical';

export type VerificationStatus = 'VERIFIED_PUBLIC' | 'CORROBORATED' | 'SINGLE_SOURCE' | 'UNDER_REVIEW';

export type TrendStatus = 'Improving' | 'Stable' | 'Declining' | 'Insufficient Evidence';

export type VolatilityLevel = 'Low' | 'Moderate' | 'High';

export type PromiseStatus = 'Fulfilled' | 'Mostly Fulfilled' | 'Mixed' | 'Potential Gap' | 'Insufficient Evidence';

export type ScoreArchetype =
  | 'HIGH_RATING_HIGH_SQI'
  | 'HIGH_RATING_LOW_SQI'
  | 'MODERATE_RATING_HIGH_SQI'
  | 'MODERATE_RATING_MODERATE_SQI'
  | 'LOW_RATING_LOW_SQI'
  | 'HIGH_RATING_LOW_CONFIDENCE'
  | 'IMPROVING'
  | 'DECLINING';

export interface DivergentDimension {
  name: string;
  score: number;
  delta: number; // difference from rating expectation
  explanation: string;
}

export interface Dimension {
  id: string;
  industry_model_id: string;
  name: string;
  description: string;
  weight: number; // percentage, e.g. 22
  order: number;
}

export interface Parameter {
  id: string;
  industry_model_id: string;
  dimension_id: string;
  name: string;
  description: string;
  measurement_type: 'observed_score' | 'frequency_ratio' | 'threshold_compliance';
  weight: number;
  benchmark_type: 'peer_relative' | 'absolute_standard' | 'category_norm';
  normalization_rule: string;
  minimum_evidence: number;
  active: boolean;
}

export interface EvidenceItem {
  id: string;
  business_id: string;
  source_id: string;
  source_type: 'PUBLIC_REVIEWS' | 'INSPECTION' | 'DIRECT_AUDIT' | 'AGGREGATED_PLATFORM' | 'EDITORIAL';
  source_url?: string;
  source_name: string;
  published_at: string;
  collected_at: string;
  claim: string;
  excerpt: string;
  parameter_id: string;
  dimension_id: string;
  polarity: Polarity;
  severity: Severity;
  source_quality: number; // 0-100
  directness: number; // 0-100
  relevance: number; // 0-100
  temporal_relevance: number; // 0-100
  independence_factor: number; // 0-100
  evidence_quality: number; // 0-100
  structured_rating?: number; // e.g. 4.8
  review_volume?: number;
  metadata?: Record<string, any>;
  verification_status: VerificationStatus;
}

export interface PromiseObservation {
  id: string;
  business_id: string;
  promise: string;
  source: string;
  date: string;
  related_parameter: string;
  observed_evidence: string;
  fulfillment_score: number; // 0-100
  confidence: number; // 0-100
  status: PromiseStatus;
}

export interface IssueItem {
  id: string;
  business_id: string;
  parameter_id: string;
  description: string;
  frequency: 'isolated' | 'infrequent' | 'occasional' | 'recurring';
  severity: Severity;
  recency: string;
  evidence_quality: number;
  impact_score: number;
  resolution_status: 'unresolved' | 'monitoring' | 'remediated';
  active: boolean;
}

export interface GalleryImage {
  url: string;
  caption?: string;
  category: string;
}

export interface Business {
  id: string;
  name: string;
  slug: string;
  industry: Industry;
  subcategory: string;
  city: string;
  country: string;
  neighborhood: string;
  address: string;
  latitude: number;
  longitude: number;
  price_segment: '₹' | '₹₹' | '₹₹₹' | '₹₹₹₹' | '₹₹₹₹₹';
  business_scale: string;
  description: string;
  website: string;
  phone: string;
  claimed_status: boolean;
  status: BusinessStatus;

  // Photography layer
  hero_image?: string;
  gallery_images?: GalleryImage[];
  image_source?: string;
  image_attribution?: string;
  
  // Seed & Calibration Data
  rating_evidence: number; // Platform observed rating (e.g. 4.9)
  review_count: number; // Reviews (e.g. 2516)
  current_sqi: number; // 0-100
  historical_sqi: number; // 0-100
  confidence: number; // 0-100
  coverage: number; // 0-100 (%)
  grade: string; // A+, A, A-, B+, etc.
  uncertainty_low: number; // e.g. -3
  uncertainty_high: number; // e.g. +4
  trend: TrendStatus;
  volatility: VolatilityLevel;
  ranking_eligible: boolean;
  eligibility_reason: string;
  percentile: number;
  
  data_status: 'seed_demo' | 'live_calculated';
  seed_source: string;
  seed_model: string;
  model_version: string;
  
  best_for: string[];
  score_archetype?: ScoreArchetype;
  why_differ_summary?: string;
  divergent_dimensions?: DivergentDimension[];
  dimension_scores: Record<string, number>;
  promise_observations: PromiseObservation[];
  issues: IssueItem[];
  evidence_samples: EvidenceItem[];
  
  created_at: string;
  updated_at: string;
}

export interface IndustryModelConfig {
  id: string;
  industry: Industry;
  version: string;
  status: 'ACTIVE' | 'DRAFT' | 'DEPRECATED';
  effective_date: string;
  dimensions: Dimension[];
  parameters: Parameter[];
}
