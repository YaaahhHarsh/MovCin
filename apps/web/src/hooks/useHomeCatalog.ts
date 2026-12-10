import { useCallback, useEffect, useState } from 'react';
import { ApiConfigurationError, TMDB_MOVIE_GENRES } from '@movcin/api';
import type { MediaItem, RailCategoryKey } from '@movcin/types';
import { buildGenreLookupMap, tmdbClient } from '@/services';

export interface HomeCatalogState {
  isConfigured: boolean;
  isLoading: boolean;
  error: string | null;
  featured: MediaItem | null;
  rails: Partial<Record<RailCategoryKey, MediaItem[]>>;
  movieGenreMap: Map<number, string>;
  tvGenreMap: Map<number, string>;
  reload: () => void;
}

export function useHomeCatalog(): HomeCatalogState {
  const isConfigured = tmdbClient.isConfigured();
  const [isLoading, setIsLoading] = useState(isConfigured);
  const [error, setError] = useState<string | null>(null);
  const [featured, setFeatured] = useState<MediaItem | null>(null);
  const [rails, setRails] = useState<Partial<Record<RailCategoryKey, MediaItem[]>>>({});
  const [movieGenreMap, setMovieGenreMap] = useState<Map<number, string>>(() => new Map());
  const [tvGenreMap, setTvGenreMap] = useState<Map<number, string>>(() => new Map());
  const [refreshTick, setRefreshTick] = useState(0);

  const reload = useCallback(() => {
    tmdbClient.clearCache();
    setRefreshTick((tick) => tick + 1);
  }, []);

  useEffect(() => {
    if (!isConfigured) {
      setIsLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;

    async function loadHome() {
      setIsLoading(true);
      setError(null);

      try {
        const [
          movieGenres,
          tvGenres,
          trending,
          popularMovies,
          topRated,
          popularTv,
          action,
          comedy,
          horror,
          sciFi,
          recentlyAdded,
          recommended,
        ] = await Promise.all([
          tmdbClient.getGenres('movie'),
          tmdbClient.getGenres('tv'),
          tmdbClient.getTrendingMovies('week'),
          tmdbClient.getPopularMovies(),
          tmdbClient.getTopRatedMovies(),
          tmdbClient.getPopularTv(),
          tmdbClient.discoverMoviesByGenre(TMDB_MOVIE_GENRES.ACTION),
          tmdbClient.discoverMoviesByGenre(TMDB_MOVIE_GENRES.COMEDY),
          tmdbClient.discoverMoviesByGenre(TMDB_MOVIE_GENRES.HORROR),
          tmdbClient.discoverMoviesByGenre(TMDB_MOVIE_GENRES.SCIENCE_FICTION),
          tmdbClient.getNowPlayingMovies(),
          tmdbClient.getRecommendedMovies(),
        ]);

        if (cancelled) return;

        setMovieGenreMap(buildGenreLookupMap(movieGenres));
        setTvGenreMap(buildGenreLookupMap(tvGenres));

        const heroCandidate =
          trending.items.find((item) => Boolean(item.backdropPath)) ?? trending.items[0] ?? null;
        setFeatured(heroCandidate);

        setRails({
          trending: trending.items,
          popular_movies: popularMovies.items,
          top_rated: topRated.items,
          popular_tv: popularTv.items,
          action: action.items,
          comedy: comedy.items,
          horror: horror.items,
          sci_fi: sciFi.items,
          recently_added: recentlyAdded.items,
          recommended: recommended.items,
        });
      } catch (err) {
        if (cancelled) return;
        if (err instanceof ApiConfigurationError) {
          setError(err.message);
        } else if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Unable to load TMDB catalog.');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadHome();
    return () => {
      cancelled = true;
    };
  }, [isConfigured, refreshTick]);

  return {
    isConfigured,
    isLoading,
    error,
    featured,
    rails,
    movieGenreMap,
    tvGenreMap,
    reload,
  };
}
