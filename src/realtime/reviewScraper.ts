import { ApifyClient } from 'apify-client';

const APIFY_TOKEN = process.env.APIFY_TOKEN;
const client = APIFY_TOKEN ? new ApifyClient({ token: APIFY_TOKEN }) : null;

export interface ScrapedReview {
  text: string;
  rating: number | null;
  date: string | null;
  author: string | null;
  platform: 'google' | 'yelp' | 'tripadvisor';
}

export interface ScrapedBusiness {
  name: string;
  address: string | null;
  phone: string | null;
  website: string | null;
  overallRating: number | null;
  reviewCount: number | null;
  category: string | null;
  hours: string | null;
  reviews: ScrapedReview[];
  platform: 'google' | 'yelp' | 'tripadvisor';
  imageUrl: string | null;
}

/**
 * Scrape Google Maps reviews for a business
 */
export async function scrapeGoogleReviews(
  query: string,
  maxReviews: number = 50
): Promise<ScrapedBusiness | null> {
  if (!client) {
    console.warn('[Scraper] No APIFY_TOKEN configured, skipping Google scrape');
    return null;
  }

  try {
    const run = await client.actor('compass/crawler-google-places').call({
      searchStringsArray: [query],
      maxCrawledPlacesPerSearch: 1,
      language: 'en',
      includeWebResults: false,
      maxReviews: maxReviews,
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();

    if (!items || items.length === 0) {
      return null;
    }

    const place = items[0] as any;
    return {
      name: place.title || place.name || query,
      address: place.address || place.street || null,
      phone: place.phone || place.phoneUnformatted || null,
      website: place.website || null,
      overallRating: place.totalScore || place.averageRating || null,
      reviewCount: place.reviewsCount || place.totalReviews || null,
      category: place.categoryName || place.category || null,
      hours: place.openingHours ? JSON.stringify(place.openingHours) : null,
      imageUrl: place.imageUrl || place.photos?.[0] || null,
      platform: 'google',
      reviews: (place.reviews || []).map((r: any) => ({
        text: r.text || r.reviewText || '',
        rating: r.stars || r.rating || null,
        date: r.time || r.publishAt || r.date || null,
        author: r.author || r.authorName || null,
        platform: 'google' as const,
      })),
    };
  } catch (error: any) {
    console.error('[Scraper] Google scrape error:', error.message);
    return null;
  }
}

/**
 * Scrape Yelp reviews for a business
 */
export async function scrapeYelpReviews(
  query: string,
  maxReviews: number = 50
): Promise<ScrapedBusiness | null> {
  if (!client) return null;

  try {
    const run = await client.actor('usamaelite/yelp-scraper').call({
      searchTerms: [query],
      maxItems: 1,
    });

    const { items } = await client.dataset(run.defaultDatasetId).listItems();

    if (!items || items.length === 0) return null;

    const place = items[0] as any;
    return {
      name: place.name || query,
      address: place.address || null,
      phone: place.phone || null,
      website: place.url || null,
      overallRating: place.rating || null,
      reviewCount: place.reviewCount || null,
      category: place.categories?.join(', ') || null,
      hours: place.hours || null,
      imageUrl: place.imageUrl || null,
      platform: 'yelp',
      reviews: (place.reviews || []).map((r: any) => ({
        text: r.text || '',
        rating: r.rating || null,
        date: r.timeCreated || null,
        author: r.user?.name || null,
        platform: 'yelp' as const,
      })),
    };
  } catch (error: any) {
    console.error('[Scraper] Yelp scrape error:', error.message);
    return null;
  }
}

/**
 * Scrape all platforms in parallel and merge results
 */
export async function scrapeAllPlatforms(
  query: string,
  maxReviews: number = 50
): Promise<{
  businesses: ScrapedBusiness[];
  totalReviews: number;
}> {
  const [google, yelp] = await Promise.allSettled([
    scrapeGoogleReviews(query, maxReviews),
    scrapeYelpReviews(query, Math.floor(maxReviews / 2)),
  ]);

  const businesses: ScrapedBusiness[] = [];
  let totalReviews = 0;

  if (google.status === 'fulfilled' && google.value) {
    businesses.push(google.value);
    totalReviews += google.value.reviews.length;
  }

  if (yelp.status === 'fulfilled' && yelp.value) {
    businesses.push(yelp.value);
    totalReviews += yelp.value.reviews.length;
  }

  return { businesses, totalReviews };
}
