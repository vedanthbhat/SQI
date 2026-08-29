/**
 * Simple in-memory cache with TTL for real-time analysis results.
 * In production, replace with Redis for persistence across server restarts.
 */

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
  createdAt: number;
}

class TTLCache {
  private store = new Map<string, CacheEntry<any>>();
  private defaultTTL = 24 * 60 * 60 * 1000; // 24 hours

  constructor(defaultTTLMs?: number) {
    if (defaultTTLMs) this.defaultTTL = defaultTTLMs;
  }

  get<T>(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }
    return entry.data as T;
  }

  set<T>(key: string, data: T, ttlMs?: number): void {
    const ttl = ttlMs || this.defaultTTL;
    this.store.set(key, {
      data,
      expiresAt: Date.now() + ttl,
      createdAt: Date.now(),
    });
  }

  has(key: string): boolean {
    return this.get(key) !== null;
  }

  delete(key: string): void {
    this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
  }

  stats() {
    const now = Date.now();
    let active = 0;
    let expired = 0;
    this.store.forEach((entry) => {
      if (now > entry.expiresAt) expired++;
      else active++;
    });
    return { total: this.store.size, active, expired };
  }
}

// Analysis cache: 24h TTL (re-scrape daily)
export const analysisCache = new TTLCache(24 * 60 * 60 * 1000);

// Quick lookup cache: 1h TTL (for extension fast-path)
export const quickCache = new TTLCache(60 * 60 * 1000);

export function getCacheKey(platform: string, query: string): string {
  return `${platform}:${query.toLowerCase().trim()}`;
}
