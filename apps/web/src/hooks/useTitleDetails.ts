import { useCallback, useEffect, useState } from 'react';
import type { MediaDetails, MediaType } from '@movcin/types';
import { tmdbClient } from '@/services';

function detectPreferredRegion(): string {
  if (typeof navigator === 'undefined') return 'US';
  const locale = navigator.language || 'en-US';
  const parts = locale.split('-');
  if (parts.length >= 2 && parts[1]?.length === 2) {
    return parts[1].toUpperCase();
  }
  return 'US';
}

export function useTitleDetails(mediaTypeParam?: string, idParam?: string) {
  const isConfigured = tmdbClient.isConfigured();
  const isValidMediaType = mediaTypeParam === 'movie' || mediaTypeParam === 'tv';
  const parsedId = Number(idParam);
  const isValidId = Number.isInteger(parsedId) && parsedId > 0;

  const [isLoading, setIsLoading] = useState(isConfigured && isValidMediaType && isValidId);
  const [error, setError] = useState<string | null>(null);
  const [details, setDetails] = useState<MediaDetails | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  const reload = useCallback(() => {
    tmdbClient.clearCache();
    setRefreshTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!isValidMediaType || !isValidId) {
      setIsLoading(false);
      setError('Invalid title identifier.');
      setDetails(null);
      return;
    }

    if (!isConfigured) {
      setIsLoading(false);
      setError(null);
      setDetails(null);
      return;
    }

    let cancelled = false;
    const validType: MediaType = mediaTypeParam;

    async function loadDetails() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await tmdbClient.getTitleDetails(
          validType,
          parsedId,
          detectPreferredRegion()
        );
        if (!cancelled) {
          setDetails(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load title details.');
          setDetails(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadDetails();
    return () => {
      cancelled = true;
    };
  }, [isConfigured, isValidMediaType, isValidId, mediaTypeParam, parsedId, refreshTick]);

  return {
    isConfigured,
    isLoading,
    error,
    details,
    reload,
  };
}
