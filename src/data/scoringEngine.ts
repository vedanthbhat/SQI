import { Business, BusinessStatus, Dimension, EvidenceItem, IndustryModelConfig } from '../types';
import { RESTAURANT_MODEL_V1, HOTEL_MODEL_V1 } from './models';

export function calculateGrade(score: number): string {
  if (score >= 95) return 'A+';
  if (score >= 90) return 'A';
  if (score >= 85) return 'A−';
  if (score >= 80) return 'B+';
  if (score >= 75) return 'B';
  if (score >= 70) return 'B−';
  if (score >= 65) return 'C+';
  if (score >= 60) return 'C';
  if (score >= 55) return 'C−';
  if (score >= 45) return 'D';
  return 'F';
}

export function calculateUncertainty(confidence: number, coverage: number, reviewCount: number): { low: number; high: number } {
  // Higher confidence & coverage & volume = tighter uncertainty interval
  const baseBand = Math.max(1, Math.round((100 - confidence) * 0.15 + (100 - coverage) * 0.1));
  const low = -Math.min(8, baseBand);
  const high = Math.min(8, baseBand + (reviewCount < 200 ? 1 : 0));
  return { low, high };
}

export function calculateSQIFromEvidence(
  business: Partial<Business>,
  evidence: EvidenceItem[],
  model: IndustryModelConfig
): {
  sqi: number;
  confidence: number;
  coverage: number;
  grade: string;
  uncertainty: { low: number; high: number };
  status: BusinessStatus;
  dimensionScores: Record<string, number>;
} {
  const dimensionScores: Record<string, number> = {};
  let totalWeightedScore = 0;
  let totalDimensionWeight = 0;

  for (const dim of model.dimensions) {
    const dimEvidence = evidence.filter((e) => e.dimension_id === dim.id);
    
    if (dimEvidence.length === 0) {
      // Missing dimension evidence -> Redistributed in missing data rule
      continue;
    }

    let num = 0;
    let den = 0;

    for (const item of dimEvidence) {
      const eq = (item.evidence_quality || 85) / 100;
      const ind = (item.independence_factor || 90) / 100;
      const temp = (item.temporal_relevance || 95) / 100;
      const weight = eq * ind * temp;

      // Base score extraction from evidence rating or polarity
      let itemScore = 88;
      if (item.structured_rating) {
        // Convert 1-5 rating into calibrated 0-100 scale non-linearly
        itemScore = Math.min(100, Math.round(item.structured_rating * 19.5));
      } else if (item.polarity === 'positive') {
        itemScore = 95;
      } else if (item.polarity === 'negative') {
        itemScore = item.severity === 'critical' ? 40 : item.severity === 'major' ? 60 : 75;
      } else {
        itemScore = 85;
      }

      num += itemScore * weight;
      den += weight;
    }

    const calculatedDimScore = den > 0 ? Math.round(num / den) : 88;
    dimensionScores[dim.name] = calculatedDimScore;
    totalWeightedScore += calculatedDimScore * dim.weight;
    totalDimensionWeight += dim.weight;
  }

  // Missing data rule: redistribute weights proportionally
  const finalSQI = totalDimensionWeight > 0 ? Math.round(totalWeightedScore / totalDimensionWeight) : business.current_sqi || 90;
  
  // Calculate confidence from volume, diversity, and coverage
  const evidenceCount = evidence.length;
  const coveragePercent = Math.min(100, Math.round((totalDimensionWeight / 100) * 100));
  const rawConfidence = Math.min(99, Math.max(50, Math.round(coveragePercent * 0.6 + Math.min(40, evidenceCount * 1.5))));
  
  const grade = calculateGrade(finalSQI);
  const uncertainty = calculateUncertainty(rawConfidence, coveragePercent, (business.review_count || 100) + evidenceCount);

  let status: BusinessStatus = 'RANK_ELIGIBLE';
  if (rawConfidence < 75 || coveragePercent < 70) {
    status = 'EMERGING';
  }

  return {
    sqi: finalSQI,
    confidence: rawConfidence,
    coverage: coveragePercent,
    grade,
    uncertainty,
    status,
    dimensionScores,
  };
}

export function getModelForIndustry(industry: 'restaurant' | 'hotel'): IndustryModelConfig {
  return industry === 'restaurant' ? RESTAURANT_MODEL_V1 : HOTEL_MODEL_V1;
}
