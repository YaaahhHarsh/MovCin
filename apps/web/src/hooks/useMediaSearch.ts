import { useCallback, useEffect, useState } from 'react';
import type { MediaItem, SearchMediaFilter } from '@movcin/types';
import { buildGenreLookupMap, tmdbClient } from '@/services';
import { useDebounce } from './useDebounce';

export function useMediaSearch(
  rawQuery: string,
  filter: SearchMediaFilter,
  page: number
) {
  const isConfigured = tmdbClient.isConfigured();
  const debouncedQuery = useDebounce(rawQuery.trim(), 350);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [trendingSuggestions, setTrendingSuggestions] = useState<MediaItem[]>([]);
  const [genreMap, setGenreMap] = useState<Map<number, string>>(() => new Map());
  const [refreshTick, setRefreshTick] = useState(0);

  const reload = useCallback(() => {
    tmdbClient.clearCache();
    setRefreshTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!isConfigured) return;
    let cancelled = false;

    async function loadSuggestionsAndGenres() {
      try {
        const [movieGenres, tvGenres, trending] = await Promise.all([
          tmdbClient.getGenres('movie'),
          tmdbClient.getGenres('tv'),
          tmdbClient.getTrendingMovies('week'),
        ]);
        if (cancelled) return;
        const combined = buildGenreLookupMap([...movieGenres, ...tvGenres]);
        setGenreMap(combined);
        setTrendingSuggestions(trending.items.slice(0, 8));
      } catch {
        // Non-blocking: trending chips are optional helpers
      }
    }

    void loadSuggestionsAndGenres();
    return () => {
      cancelled = true;
    };
  }, [isConfigured]);

  useEffect(() => {
    if (!isConfigured || !debouncedQuery) {
      setIsLoading(false);
      setError(null);
      setItems([]);
      setTotalPages(1);
      setTotalResults(0);
      return;
    }

    let cancelled = false;

    async function runSearch() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await tmdbClient.searchMedia(debouncedQuery, filter, page);
        if (cancelled) return;
        setItems(result.items);
        setTotalPages(Math.max(1, result.totalPages));
        setTotalResults(result.totalResults);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Search failed.');
        setItems([]);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void runSearch();
    return () => {
      cancelled = true;
    };
  }, [isConfigured, debouncedQuery, filter, page, refreshTick]);

  return {
    isConfigured,
    debouncedQuery,
    isDebouncing: rawQuery.trim() !== debouncedQuery,
    isLoading,
    error,
    items,
    totalPages,
    totalResults,
    trendingSuggestions,
    genreMap,
    reload,
  };
}
