import { Business } from '../types';
import { SEED_RESTAURANTS } from './restaurants';
import { SEED_HOTELS } from './hotels';
import { RESTAURANT_MODEL_V1, HOTEL_MODEL_V1 } from './models';
import { getBusinessPhotos } from './photography';
import { ALL_MULTI_CITY_BUSINESSES, getSupportedCities } from './cities';

export * from './restaurants';
export * from './hotels';
export * from './models';
export * from './scoringEngine';
export * from './photography';
export * from './cities';

export const ALL_BUSINESSES: Business[] = [...SEED_RESTAURANTS, ...SEED_HOTELS, ...ALL_MULTI_CITY_BUSINESSES].map((b) => {
  const photo = getBusinessPhotos(b.id, b.industry);
  return {
    ...b,
    hero_image: b.hero_image || photo.hero_image,
    gallery_images: b.gallery_images || photo.gallery_images,
    image_source: b.image_source || photo.image_source,
    image_attribution: b.image_attribution || photo.image_attribution,
  };
});

export function getBusinessBySlug(slug: string): Business | undefined {
  return ALL_BUSINESSES.find((b) => b.slug.toLowerCase() === slug.toLowerCase() || b.id === slug);
}

export function getBusinessesByIndustry(industry: 'restaurant' | 'hotel'): Business[] {
  return ALL_BUSINESSES.filter((b) => b.industry === industry);
}

export function getRankedBusinesses(industry: 'restaurant' | 'hotel'): Business[] {
  return ALL_BUSINESSES
    .filter((b) => b.industry === industry)
    .sort((a, b) => {
      // Primary: Current SQI (higher first)
      if (b.current_sqi !== a.current_sqi) {
        return b.current_sqi - a.current_sqi;
      }
      // Secondary: Confidence
      if (b.confidence !== a.confidence) {
        return b.confidence - a.confidence;
      }
      // Tertiary: Review Count
      return b.review_count - a.review_count;
    });
}

export function getEmergingBusinesses(industry?: 'restaurant' | 'hotel'): Business[] {
  return ALL_BUSINESSES.filter(
    (b) => b.status === 'EMERGING' && (!industry || b.industry === industry)
  );
}

export function searchBusinesses(query: string, filterIndustry?: 'restaurant' | 'hotel'): Business[] {
  const q = query.toLowerCase().trim();
  return ALL_BUSINESSES.filter((b) => {
    if (filterIndustry && b.industry !== filterIndustry) return false;
    if (!q) return true;
    return (
      b.name.toLowerCase().includes(q) ||
      b.neighborhood.toLowerCase().includes(q) ||
      b.subcategory.toLowerCase().includes(q) ||
      b.city.toLowerCase().includes(q) ||
      b.price_segment.includes(q) ||
      b.best_for.some((bf) => bf.toLowerCase().includes(q))
    );
  });
}

/**
 * Extension API: Fuzzy lookup by business name for the Chrome extension.
 * Uses token overlap scoring to handle Google display name variations.
 */
export function lookupBusinessForExtension(query: string): Business | null {
  const q = query.toLowerCase().trim();
  if (!q) return null;

  // 1. Exact substring match (highest confidence)
  const exactMatch = ALL_BUSINESSES.find((b) => b.name.toLowerCase().includes(q));
  if (exactMatch) return exactMatch;

  // 2. Token overlap scoring
  const queryTokens = q.split(/\s+/).filter((t) => t.length > 2);
  if (queryTokens.length === 0) return null;

  let bestMatch: Business | null = null;
  let bestScore = 0;

  for (const biz of ALL_BUSINESSES) {
    const bizName = biz.name.toLowerCase();
    const bizTokens = bizName.split(/\s+/);

    // Also check subcategory and neighborhood
    const searchText = `${bizName} ${biz.subcategory} ${biz.neighborhood} ${biz.city}`.toLowerCase();

    let matchedTokens = 0;
    for (const token of queryTokens) {
      if (searchText.includes(token)) {
        matchedTokens++;
      }
    }

    const score = (matchedTokens / queryTokens.length) * 100;
    if (score > bestScore && score >= 60) {
      bestScore = score;
      bestMatch = biz;
    }
  }

  return bestMatch;
}

export { getSupportedCities };
