import type { MediaItem } from '@movcin/types';

export interface TmdbRawMedia {
  id: number;
  media_type?: 'movie' | 'tv' | 'person';
  title?: string;
  name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  genre_ids?: number[];
}

export interface TmdbPaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface TmdbGenreListResponse {
  genres: Array<{ id: number; name: string }>;
}

export interface PaginatedMediaResult {
  items: MediaItem[];
  page: number;
  totalPages: number;
  totalResults: number;
}

export interface TmdbRawCast {
  id: number;
  name: string;
  character?: string;
  profile_path?: string | null;
  order?: number;
}

export interface TmdbRawCrew {
  id: number;
  name: string;
  job?: string;
  department?: string;
}

export interface TmdbRawWatchProviderEntry {
  provider_id: number;
  provider_name: string;
  logo_path?: string | null;
}

export interface TmdbRawWatchProviderRegion {
  link?: string;
  flatrate?: TmdbRawWatchProviderEntry[];
  free?: TmdbRawWatchProviderEntry[];
  ads?: TmdbRawWatchProviderEntry[];
  rent?: TmdbRawWatchProviderEntry[];
  buy?: TmdbRawWatchProviderEntry[];
}

export interface TmdbRawDetailsResponse extends TmdbRawMedia {
  tagline?: string | null;
  status?: string | null;
  runtime?: number | null;
  episode_run_time?: number[];
  number_of_seasons?: number | null;
  number_of_episodes?: number | null;
  genres?: Array<{ id: number; name: string }>;
  created_by?: Array<{ id: number; name: string }>;
  credits?: {
    cast?: TmdbRawCast[];
    crew?: TmdbRawCrew[];
  };
  similar?: TmdbPaginatedResponse<TmdbRawMedia>;
  'watch/providers'?: {
    results?: Record<string, TmdbRawWatchProviderRegion>;
  };
}
