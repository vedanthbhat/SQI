import { GoogleGenAI } from '@google/genai';
import { ScrapedReview } from './reviewScraper';

export interface AnalyzedDimension {
  id: string;
  name: string;
  score: number; // 0-100
  confidence: number; // 0-100
  evidenceCount: number;
  topPositive: string[];
  topNegative: string[];
  summary: string;
}

export interface AnalyzedReview {
  text: string;
  rating: number | null;
  overallSentiment: number; // -1 to 1
  dimensions: Record<string, number>; // dimension_id -> -1 to 1
  issues: string[];
  highlights: string[];
  qualitySignals: {
    detailedExperience: boolean;
    specificMentions: boolean;
    recencyIndicator: boolean;
    photosAttached: boolean;
  };
}

export interface AnalysisResult {
  businessName: string;
  overallScore: number; // 0-100
  grade: string;
  platformRating: number | null;
  totalReviewsAnalyzed: number;
  sentimentDistribution: { positive: number; neutral: number; negative: number };
  dimensions: AnalyzedDimension[];
  individualReviews: AnalyzedReview[];
  issues: string[];
  summary: string;
  confidence: number;
  recencyScore: number; // how recent the data is
}

const GEMINI_MODEL = 'gemini-3.6-flash';

const REVIEW_ANALYSIS_PROMPT = `You are the SQI Evidence Extraction Engine for hospitality businesses.
Analyze these customer reviews and extract service quality signals.

For each review, extract:
1. Overall sentiment (-1.0 to 1.0)
2. Per-dimension scores (-1.0 to 1.0) for each of these dimensions:
   - food_quality: Taste, freshness, presentation, menu variety
   - service_consistency: Staff friendliness, attentiveness, consistency across visits
   - value_for_money: Price fairness, portion sizes, perceived value
   - ambiance_atmosphere: Interior, noise, lighting, comfort
   - hygiene_cleanliness: Cleanliness, food safety, restroom quality
   - operational_reliability: Wait times, reservation handling, order accuracy
   - experience_design: Uniqueness, personalization, memorable moments
   - brand_trust: Transparency, complaint handling, reputation consistency
3. Issues found (food poisoning, hygiene violations, rude staff, etc.)
4. Highlights (specific dishes, staff mentions, unique experiences)
5. Quality signals: Is it a detailed review? Does it mention specific items? Is it recent?

Output valid JSON ONLY.`;

const BATCH_SCORING_PROMPT = `You are the SQI Scoring Engine. Based on the extracted review analysis data, calculate a comprehensive Service Quality Intelligence score.

Given:
- Multiple analyzed reviews with per-dimension sentiment scores
- Platform rating (if available)
- Review count and recency

Calculate:
1. Final SQI score (0-100) using weighted dimensions:
   - food_quality: 25%
   - service_consistency: 20%
   - value_for_money: 15%
   - ambiance_atmosphere: 10%
   - hygiene_cleanliness: 10%
   - operational_reliability: 10%
   - experience_design: 5%
   - brand_trust: 5%

2. Letter grade (A+ to F)
3. Per-dimension final scores (0-100)
4. Key issues and highlights
5. Confidence score based on review count, recency, and consistency
6. A human-readable summary explaining the score

Output valid JSON ONLY.`;

/**
 * Analyze individual reviews using Gemini
 */
async function analyzeReviews(
  ai: GoogleGenAI,
  reviews: ScrapedReview[],
  businessName: string
): Promise<AnalyzedReview[]> {
  if (reviews.length === 0) return [];

  // Process in batches of 20 to stay within token limits
  const batchSize = 20;
  const allAnalyzed: AnalyzedReview[] = [];

  for (let i = 0; i < reviews.length; i += batchSize) {
    const batch = reviews.slice(i, i + batchSize);
    const reviewTexts = batch
      .filter(r => r.text && r.text.trim().length > 10)
      .map((r, idx) => `[Review ${idx + 1}] (Rating: ${r.rating || 'N/A'}, Date: ${r.date || 'unknown'}):\n${r.text}`)
      .join('\n\n');

    if (!reviewTexts) continue;

    const prompt = `${REVIEW_ANALYSIS_PROMPT}

Business: ${businessName}
Reviews to analyze:
${reviewTexts}

Return JSON array with analysis for each review.`;

    try {
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });

      const parsed = JSON.parse(response.text || '[]');
      const reviews_data = Array.isArray(parsed) ? parsed : parsed.reviews || parsed.analyses || [];

      for (const item of reviews_data) {
        allAnalyzed.push({
          text: item.text || item.excerpt || '',
          rating: item.rating || null,
          overallSentiment: Math.max(-1, Math.min(1, item.overallSentiment || item.sentiment || 0)),
          dimensions: item.dimensions || {},
          issues: item.issues || [],
          highlights: item.highlights || [],
          qualitySignals: {
            detailedExperience: item.detailedExperience || item.qualitySignals?.detailedExperience || false,
            specificMentions: item.specificMentions || item.qualitySignals?.specificMentions || false,
            recencyIndicator: item.recencyIndicator || item.qualitySignals?.recencyIndicator || false,
            photosAttached: item.photosAttached || item.qualitySignals?.photosAttached || false,
          },
        });
      }
    } catch (error: any) {
      console.error(`[Analyzer] Batch ${i}-${i + batchSize} error:`, error.message);
    }
  }

  return allAnalyzed;
}

/**
 * Calculate final SQI score from analyzed reviews
 */
async function calculateFinalScore(
  ai: GoogleGenAI,
  analyzedReviews: AnalyzedReview[],
  platformRating: number | null,
  reviewCount: number,
  businessName: string
): Promise<Omit<AnalysisResult, 'individualReviews' | 'businessName' | 'totalReviewsAnalyzed'>> {
  const prompt = `${BATCH_SCORING_PROMPT}

Business: ${businessName}
Platform Rating: ${platformRating || 'N/A'} (${reviewCount} reviews)
Total reviews analyzed with AI: ${analyzedReviews.length}

Review analysis summary:
- Average sentiment: ${analyzedReviews.length > 0 ? (analyzedReviews.reduce((s, r) => s + r.overallSentiment, 0) / analyzedReviews.length).toFixed(3) : 'N/A'}
- Reviews with issues: ${analyzedReviews.filter(r => r.issues.length > 0).length}
- Detailed reviews: ${analyzedReviews.filter(r => r.qualitySignals.detailedExperience).length}
- Recent reviews: ${analyzedReviews.filter(r => r.qualitySignals.recencyIndicator).length}

All dimension averages:
${getDimensionAverages(analyzedReviews)}

Return the final SQI score, grade, dimension scores, issues, highlights, summary, and confidence.`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: { responseMimeType: 'application/json' },
    });

    const result = JSON.parse(response.text || '{}');
    return {
      overallScore: Math.round(Math.max(0, Math.min(100, result.overallScore || result.sqi || 50))),
      grade: result.grade || 'C',
      platformRating,
      sentimentDistribution: result.sentimentDistribution || { positive: 0, neutral: 0, negative: 0 },
      dimensions: (result.dimensions || []).map((d: any) => ({
        id: d.id || d.name,
        name: d.name || d.id,
        score: Math.round(Math.max(0, Math.min(100, d.score || 50))),
        confidence: Math.round(Math.max(0, Math.min(100, d.confidence || 70))),
        evidenceCount: d.evidenceCount || 0,
        topPositive: d.topPositive || [],
        topNegative: d.topNegative || [],
        summary: d.summary || '',
      })),
      issues: result.issues || [],
      summary: result.summary || 'Analysis complete.',
      confidence: Math.round(Math.max(0, Math.min(100, result.confidence || 70))),
      recencyScore: Math.round(Math.max(0, Math.min(100, result.recencyScore || 50))),
    };
  } catch (error: any) {
    console.error('[Analyzer] Final scoring error:', error.message);
    // Fallback: calculate from raw sentiment
    return fallbackScoring(analyzedReviews, platformRating);
  }
}

function getDimensionAverages(reviews: AnalyzedReview[]): string {
  const dimensions = [
    'food_quality', 'service_consistency', 'value_for_money',
    'ambiance_atmosphere', 'hygiene_cleanliness', 'operational_reliability',
    'experience_design', 'brand_trust',
  ];

  return dimensions.map(dim => {
    const values = reviews
      .map(r => r.dimensions[dim])
      .filter(v => v !== undefined && v !== null);
    const avg = values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : null;
    return `  ${dim}: ${avg !== null ? avg.toFixed(3) : 'N/A'} (${values.length} reviews)`;
  }).join('\n');
}

function fallbackScoring(
  reviews: AnalyzedReview[],
  platformRating: number | null
): Omit<AnalysisResult, 'individualReviews' | 'businessName' | 'totalReviewsAnalyzed'> {
  const avgSentiment = reviews.length > 0
    ? reviews.reduce((s, r) => s + r.overallSentiment, 0) / reviews.length
    : 0;

  // Map sentiment (-1 to 1) to score (0-100)
  const sentimentScore = Math.round(((avgSentiment + 1) / 2) * 100);
  const platformScore = platformRating ? Math.round((platformRating / 5) * 100) : null;

  const overallScore = platformScore !== null
    ? Math.round((sentimentScore * 0.6 + platformScore * 0.4))
    : sentimentScore;

  const grade = overallScore >= 90 ? 'A+' :
    overallScore >= 80 ? 'A' :
    overallScore >= 70 ? 'B+' :
    overallScore >= 60 ? 'B' :
    overallScore >= 50 ? 'C+' :
    overallScore >= 40 ? 'C' :
    overallScore >= 30 ? 'D' : 'F';

  return {
    overallScore,
    grade,
    platformRating,
    sentimentDistribution: {
      positive: reviews.filter(r => r.overallSentiment > 0.2).length,
      neutral: reviews.filter(r => r.overallSentiment >= -0.2 && r.overallSentiment <= 0.2).length,
      negative: reviews.filter(r => r.overallSentiment < -0.2).length,
    },
    dimensions: [],
    issues: reviews.flatMap(r => r.issues),
    summary: `Based on ${reviews.length} analyzed reviews. ${overallScore >= 70 ? 'Generally positive sentiment.' : overallScore >= 50 ? 'Mixed sentiment across reviews.' : 'Mostly negative sentiment.'}`,
    confidence: Math.min(95, 40 + reviews.length * 3),
    recencyScore: 50,
  };
}

/**
 * Full analysis pipeline: scrape → analyze → score
 */
export async function analyzeBusiness(
  ai: GoogleGenAI,
  reviews: ScrapedReview[],
  platformRating: number | null,
  reviewCount: number,
  businessName: string
): Promise<AnalysisResult> {
  console.log(`[Analyzer] Analyzing ${reviews.length} reviews for "${businessName}"`);

  const analyzedReviews = await analyzeReviews(ai, reviews, businessName);
  console.log(`[Analyzer] Successfully analyzed ${analyzedReviews.length} reviews`);

  const scoring = await calculateFinalScore(
    ai,
    analyzedReviews,
    platformRating,
    reviewCount,
    businessName
  );

  return {
    businessName,
    totalReviewsAnalyzed: analyzedReviews.length,
    individualReviews: analyzedReviews,
    ...scoring,
  };
}
