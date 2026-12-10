import type { Genre, MediaDetails, MediaType, SearchMediaFilter } from '@movcin/types';
import { ApiConfigurationError, TtlCache, type ApiClientConfig } from '../index';
import { mapTmdbDetailsToMediaDetails, mapTmdbMediaToItem } from './mappers';
import type {
  PaginatedMediaResult,
  TmdbGenreListResponse,
  TmdbPaginatedResponse,
  TmdbRawDetailsResponse,
  TmdbRawMedia,
} from './types';

export const TMDB_MOVIE_GENRES = {
  ACTION: 28,
  COMEDY: 35,
  HORROR: 27,
  SCIENCE_FICTION: 878,
} as const;

export class TmdbApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'TmdbApiError';
    this.status = status;
  }
}

const FIVE_MINUTES_MS = 5 * 60 * 1000;
const THIRTY_MINUTES_MS = 30 * 60 * 1000;

export class TmdbClient {
  private readonly config: ApiClientConfig;
  private readonly listCache = new TtlCache<PaginatedMediaResult>(FIVE_MINUTES_MS);
  private readonly genreCache = new TtlCache<Genre[]>(THIRTY_MINUTES_MS);
  private readonly detailsCache = new TtlCache<MediaDetails>(FIVE_MINUTES_MS);

  constructor(config: ApiClientConfig) {
    this.config = config;
  }

  isConfigured(): boolean {
    return Boolean(this.config.tmdbReadAccessToken?.trim());
  }

  private async requestJson<T>(
    endpoint: string,
    params: Record<string, string | number | undefined> = {}
  ): Promise<T> {
    const token = this.config.tmdbReadAccessToken?.trim();
    if (!token) {
      throw new ApiConfigurationError(
        'TMDB credentials are not configured. Set VITE_TMDB_READ_ACCESS_TOKEN in apps/web/.env.local.'
      );
    }

    const base = this.config.tmdbBaseUrl.replace(/\/+$/, '');
    const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = new URL(`${base}${path}`);

    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') {
        url.searchParams.set(key, String(value));
      }
    }

    // Support both TMDB v4 Read Access Token (JWT Bearer) and v3 32-char API key seamlessly.
    const isV3ApiKey = token.length <= 40 && /^[a-f0-9]+$/i.test(token);
    const headers: Record<string, string> = {
      Accept: 'application/json',
    };

    if (isV3ApiKey) {
      url.searchParams.set('api_key', token);
    } else {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url.toString(), { headers });
    if (!response.ok) {
      if (response.status === 401) {
        throw new TmdbApiError(
          'TMDB rejected the provided API token or key (401 Unauthorized). Check VITE_TMDB_READ_ACCESS_TOKEN.',
          401
        );
      }
      if (response.status === 429) {
        throw new TmdbApiError('TMDB rate limit reached. Please try again shortly.', 429);
      }
      throw new TmdbApiError(`TMDB request failed with status ${response.status}.`, response.status);
    }

    return (await response.json()) as T;
  }

  private async fetchPaginatedMedia(
    cacheKey: string,
    endpoint: string,
    mediaType: MediaType,
    params: Record<string, string | number | undefined> = {}
  ): Promise<PaginatedMediaResult> {
    const cached = this.listCache.get(cacheKey);
    if (cached) return cached;

    const raw = await this.requestJson<TmdbPaginatedResponse<TmdbRawMedia>>(endpoint, {
      language: 'en-US',
      include_adult: 'false',
      ...params,
    });

    const result: PaginatedMediaResult = {
      items: raw.results
        .filter((entry) => entry.media_type !== 'person')
        .map((entry) => mapTmdbMediaToItem(entry, mediaType)),
      page: raw.page,
      totalPages: Math.min(raw.total_pages, 500),
      totalResults: raw.total_results,
    };

    this.listCache.set(cacheKey, result);
    return result;
  }

  getTrendingMovies(timeWindow: 'day' | 'week' = 'week', page = 1): Promise<PaginatedMediaResult> {
    return this.fetchPaginatedMedia(
      `trending:movie:${timeWindow}:${page}`,
      `/trending/movie/${timeWindow}`,
      'movie',
      { page }
    );
  }

  getPopularMovies(page = 1): Promise<PaginatedMediaResult> {
    return this.fetchPaginatedMedia(`movie:popular:${page}`, '/movie/popular', 'movie', { page });
  }

  getTopRatedMovies(page = 1): Promise<PaginatedMediaResult> {
    return this.fetchPaginatedMedia(`movie:top_rated:${page}`, '/movie/top_rated', 'movie', {
      page,
    });
  }

  getNowPlayingMovies(page = 1): Promise<PaginatedMediaResult> {
    return this.fetchPaginatedMedia(`movie:now_playing:${page}`, '/movie/now_playing', 'movie', {
      page,
    });
  }

  getUpcomingMovies(page = 1): Promise<PaginatedMediaResult> {
    return this.fetchPaginatedMedia(`movie:upcoming:${page}`, '/movie/upcoming', 'movie', { page });
  }

  getPopularTv(page = 1): Promise<PaginatedMediaResult> {
    return this.fetchPaginatedMedia(`tv:popular:${page}`, '/tv/popular', 'tv', { page });
  }

  getTopRatedTv(page = 1): Promise<PaginatedMediaResult> {
    return this.fetchPaginatedMedia(`tv:top_rated:${page}`, '/tv/top_rated', 'tv', { page });
  }

  discoverMoviesByGenre(
    genreId?: number,
    page = 1,
    sortBy = 'popularity.desc'
  ): Promise<PaginatedMediaResult> {
    return this.fetchPaginatedMedia(
      `discover:movie:${genreId ?? 'all'}:${sortBy}:${page}`,
      '/discover/movie',
      'movie',
      {
        with_genres: genreId,
        sort_by: sortBy,
        page,
      }
    );
  }

  discoverTvByGenre(
    genreId?: number,
    page = 1,
    sortBy = 'popularity.desc'
  ): Promise<PaginatedMediaResult> {
    return this.fetchPaginatedMedia(
      `discover:tv:${genreId ?? 'all'}:${sortBy}:${page}`,
      '/discover/tv',
      'tv',
      {
        with_genres: genreId,
        sort_by: sortBy,
        page,
      }
    );
  }

  getRecommendedMovies(page = 1): Promise<PaginatedMediaResult> {
    return this.fetchPaginatedMedia(`discover:recommended:${page}`, '/discover/movie', 'movie', {
      sort_by: 'vote_average.desc',
      'vote_count.gte': 1000,
      page,
    });
  }

  async getGenres(mediaType: MediaType): Promise<Genre[]> {
    const cacheKey = `genres:${mediaType}`;
    const cached = this.genreCache.get(cacheKey);
    if (cached) return cached;

    const response = await this.requestJson<TmdbGenreListResponse>(`/genre/${mediaType}/list`, {
      language: 'en-US',
    });
    this.genreCache.set(cacheKey, response.genres);
    return response.genres;
  }

  async getTitleDetails(
    mediaType: MediaType,
    tmdbId: number,
    preferredRegion = 'US'
  ): Promise<MediaDetails> {
    const cacheKey = `details:${mediaType}:${tmdbId}:${preferredRegion}`;
    const cached = this.detailsCache.get(cacheKey);
    if (cached) return cached;

    const raw = await this.requestJson<TmdbRawDetailsResponse>(`/${mediaType}/${tmdbId}`, {
      language: 'en-US',
      append_to_response: 'credits,similar,watch/providers',
    });

    const details = mapTmdbDetailsToMediaDetails(raw, mediaType, preferredRegion);
    this.detailsCache.set(cacheKey, details);
    return details;
  }

  async searchMedia(
    query: string,
    filter: SearchMediaFilter = 'all',
    page = 1
  ): Promise<PaginatedMediaResult> {
    const normalized = query.trim();
    if (!normalized) {
      return { items: [], page: 1, totalPages: 1, totalResults: 0 };
    }

    const endpoint =
      filter === 'movie'
        ? '/search/movie'
        : filter === 'tv'
          ? '/search/tv'
          : '/search/multi';

    const fallbackType: MediaType = filter === 'tv' ? 'tv' : 'movie';
    const cacheKey = `search:${filter}:${normalized.toLowerCase()}:${page}`;

    return this.fetchPaginatedMedia(cacheKey, endpoint, fallbackType, {
      query: normalized,
      page,
    });
  }

  clearCache(): void {
    this.listCache.clear();
    this.genreCache.clear();
    this.detailsCache.clear();
  }
}
