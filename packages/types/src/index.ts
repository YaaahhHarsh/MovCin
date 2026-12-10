/**
 * Core domain types shared across MovCin Web and Android applications.
 */

export type MediaType = 'movie' | 'tv';

export type UserRole = 'admin' | 'member' | 'pending';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface Genre {
  id: number;
  name: string;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profilePath: string | null;
}

export interface MediaItem {
  id: string;
  tmdbId: number;
  mediaType: MediaType;
  title: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate: string;
  voteAverage: number | null;
  genreIds: number[];
  genres?: Genre[];
  runtimeMinutes?: number | null;
  director?: string | null;
}

export interface WatchProviderOption {
  providerId: number;
  providerName: string;
  logoPath: string | null;
}

export interface TitleWatchProviders {
  regionCode: string;
  tmdbLink: string;
  flatrate: WatchProviderOption[];
  free: WatchProviderOption[];
  rent: WatchProviderOption[];
  buy: WatchProviderOption[];
}

export interface MediaDetails extends MediaItem {
  tagline?: string | null;
  status?: string | null;
  numberOfSeasons?: number | null;
  numberOfEpisodes?: number | null;
  cast: CastMember[];
  similar: MediaItem[];
  watchProviders: TitleWatchProviders | null;
}

export type SearchMediaFilter = 'all' | 'movie' | 'tv';

export type VideoProvider =
  | 'internet_archive'
  | 'youtube'
  | 'direct_html5'
  | 'shaka_adaptive';

export type VideoSourceType = 'mp4' | 'hls' | 'dash' | 'youtube_iframe' | 'ia_embed';

export type RightsStatus = 'public_domain' | 'cc_licensed' | 'authorized_embed' | 'private_licensed';

export type AvailabilityStatus = 'available' | 'unavailable' | 'pending_review';

export interface VideoSource {
  sourceId: string;
  movieId: string;
  provider: VideoProvider;
  sourceType: VideoSourceType;
  playbackUrlOrIdentifier: string;
  rightsStatus: RightsStatus;
  availabilityStatus: AvailabilityStatus;
  label?: string;
}

export interface WatchlistRecord {
  uid: string;
  movieIds: string[];
}

export interface WatchHistoryRecord {
  uid: string;
  movieId: string;
  playbackPosition: number;
  duration: number;
  updatedAt: string;
}

export type RailCategoryKey =
  | 'continue_watching'
  | 'trending'
  | 'popular_movies'
  | 'top_rated'
  | 'popular_tv'
  | 'action'
  | 'comedy'
  | 'horror'
  | 'sci_fi'
  | 'recently_added'
  | 'recommended';

export interface RailDefinition {
  key: RailCategoryKey;
  title: string;
  subtitle?: string;
}
