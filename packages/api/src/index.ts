/**
 * @movcin/api
 * Shared API contracts, response cache, and TMDB client.
 */

export interface ApiClientConfig {
  tmdbBaseUrl: string;
  tmdbImageBaseUrl: string;
  tmdbReadAccessToken?: string;
}

export class ApiConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiConfigurationError';
  }
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

/**
 * Lightweight in-memory TTL cache to prevent redundant TMDB and metadata requests.
 */
export class TtlCache<T = unknown> {
  private readonly store = new Map<string, CacheEntry<T>>();
  private readonly defaultTtlMs: number;

  constructor(defaultTtlMs = 5 * 60 * 1000) {
    this.defaultTtlMs = defaultTtlMs;
  }

  get(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value;
  }

  set(key: string, value: T, ttlMs = this.defaultTtlMs): void {
    this.store.set(key, {
      value,
      expiresAt: Date.now() + ttlMs,
    });
  }

  clear(): void {
    this.store.clear();
  }
}

export * from './tmdb/types';
export * from './tmdb/mappers';
export * from './tmdb/TmdbClient';
export type {
  MediaItem,
  MediaDetails,
  TitleWatchProviders,
  WatchProviderOption,
  SearchMediaFilter,
  Genre,
  VideoSource,
  CastMember,
} from '@movcin/types';
