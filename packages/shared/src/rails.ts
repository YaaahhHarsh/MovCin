import type { RailDefinition } from '@movcin/types';

/**
 * Canonical homepage content rails aligned with the MovCin catalog structure.
 */
export const HOMEPAGE_RAILS: readonly RailDefinition[] = [
  { key: 'trending', title: 'Trending Now' },
  { key: 'popular_movies', title: 'Popular Movies' },
  { key: 'top_rated', title: 'Top Rated' },
  { key: 'popular_tv', title: 'Popular TV Shows' },
  { key: 'action', title: 'Action Movies' },
  { key: 'comedy', title: 'Comedy Movies' },
  { key: 'horror', title: 'Horror Movies' },
  { key: 'sci_fi', title: 'Science Fiction' },
  { key: 'recently_added', title: 'Recently Added' },
  { key: 'recommended', title: 'Recommended For You' },
] as const;

export const TMDB_ATTRIBUTION_NOTICE =
  'This product uses the TMDB API but is not endorsed or certified by TMDB.';
