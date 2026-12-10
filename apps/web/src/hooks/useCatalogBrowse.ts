import { useCallback, useEffect, useState } from 'react';
import type { PaginatedMediaResult } from '@movcin/api';
import type { Genre, MediaItem } from '@movcin/types';
import { buildGenreLookupMap, tmdbClient } from '@/services';

export type MovieFilterMode = 'popular' | 'top_rated' | 'now_playing' | 'upcoming';
export type TvFilterMode = 'popular' | 'top_rated';

interface UseCatalogBrowseOptions {
  mode: 'movies' | 'tv' | 'categories';
  movieFilter: MovieFilterMode;
  tvFilter: TvFilterMode;
  categoryMediaType: 'movie' | 'tv';
  selectedGenreId: number | null;
  page: number;
}

export function useCatalogBrowse({
  mode,
  movieFilter,
  tvFilter,
  categoryMediaType,
  selectedGenreId,
  page,
}: UseCatalogBrowseOptions) {
  const isConfigured = tmdbClient.isConfigured();
  const [isLoading, setIsLoading] = useState(isConfigured);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [genreMap, setGenreMap] = useState<Map<number, string>>(() => new Map());
  const [refreshTick, setRefreshTick] = useState(0);

  const mediaType = mode === 'tv' ? 'tv' : mode === 'movies' ? 'movie' : categoryMediaType;

  const reload = useCallback(() => {
    tmdbClient.clearCache();
    setRefreshTick((tick) => tick + 1);
  }, []);

  useEffect(() => {
    if (!isConfigured) {
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    async function loadCatalog() {
      setIsLoading(true);
      setError(null);

      try {
        const fetchedGenres = await tmdbClient.getGenres(mediaType);
        if (cancelled) return;

        setGenres(fetchedGenres);
        setGenreMap(buildGenreLookupMap(fetchedGenres));

        let result: PaginatedMediaResult;

        if (mode === 'categories') {
          const activeGenreId = selectedGenreId ?? fetchedGenres[0]?.id;
          result =
            mediaType === 'tv'
              ? await tmdbClient.discoverTvByGenre(activeGenreId, page)
              : await tmdbClient.discoverMoviesByGenre(activeGenreId, page);
        } else if (mode === 'tv') {
          if (selectedGenreId !== null) {
            result = await tmdbClient.discoverTvByGenre(selectedGenreId, page);
          } else if (tvFilter === 'top_rated') {
            result = await tmdbClient.getTopRatedTv(page);
          } else {
            result = await tmdbClient.getPopularTv(page);
          }
        } else {
          if (selectedGenreId !== null) {
            result = await tmdbClient.discoverMoviesByGenre(selectedGenreId, page);
          } else if (movieFilter === 'top_rated') {
            result = await tmdbClient.getTopRatedMovies(page);
          } else if (movieFilter === 'now_playing') {
            result = await tmdbClient.getNowPlayingMovies(page);
          } else if (movieFilter === 'upcoming') {
            result = await tmdbClient.getUpcomingMovies(page);
          } else {
            result = await tmdbClient.getPopularMovies(page);
          }
        }

        if (cancelled) return;
        setItems(result.items);
        setTotalPages(Math.max(1, result.totalPages));
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Unable to load catalog.');
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadCatalog();
    return () => {
      cancelled = true;
    };
  }, [isConfigured, mode, movieFilter, tvFilter, mediaType, selectedGenreId, page, refreshTick]);

  return {
    isConfigured,
    isLoading,
    error,
    items,
    totalPages,
    genres,
    genreMap,
    reload,
  };
}
