import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Database,
  Film,
  RefreshCw,
  Search as SearchIcon,
  X,
} from 'lucide-react';
import type { SearchMediaFilter } from '@movcin/types';
import { buildTitleDetailsPath, extractReleaseYear } from '@movcin/shared';
import { MediaCard } from '@/components/media/MediaCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PaginationControls } from '@/components/ui/PaginationControls';
import { Skeleton } from '@/components/ui/Skeleton';
import { WEB_ENV } from '@/configuration/env';
import { useMediaSearch } from '@/hooks/useMediaSearch';
import { cn } from '@/utilities/cn';

const FILTER_OPTIONS: ReadonlyArray<{ id: SearchMediaFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'movie', label: 'Movies' },
  { id: 'tv', label: 'TV Shows' },
];

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialTypeParam = searchParams.get('type');
  const initialFilter: SearchMediaFilter =
    initialTypeParam === 'movie' || initialTypeParam === 'tv' ? initialTypeParam : 'all';

  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<SearchMediaFilter>(initialFilter);
  const [page, setPage] = useState(1);
  const [isInputFocused, setIsInputFocused] = useState(false);

  const {
    isConfigured,
    debouncedQuery,
    isDebouncing,
    isLoading,
    error,
    items,
    totalPages,
    totalResults,
    trendingSuggestions,
    genreMap,
    reload,
  } = useMediaSearch(query, filter, page);

  useEffect(() => {
    const next = new URLSearchParams();
    if (debouncedQuery) next.set('q', debouncedQuery);
    if (filter !== 'all') next.set('type', filter);
    setSearchParams(next, { replace: true });
  }, [debouncedQuery, filter, setSearchParams]);

  const showDropdownSuggestions =
    isInputFocused && debouncedQuery.length > 0 && items.length > 0 && !isLoading;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 space-y-6">
      <div className="flex flex-col gap-4 border-b border-white/8 pb-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3 w-full max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-[#F4F4F5]">Search</h1>

          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
            <input
              type="search"
              value={query}
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => {
                window.setTimeout(() => setIsInputFocused(false), 150);
              }}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search movies and TV shows by title..."
              aria-label="Search movies and TV shows"
              className="h-11 w-full rounded-[4px] border border-white/12 bg-[#111115] pl-10 pr-10 text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:border-[#E50914] focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery('');
                  setPage(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}

            {showDropdownSuggestions ? (
              <div
                role="listbox"
                aria-label="Quick search suggestions"
                className="absolute left-0 right-0 top-12 z-20 rounded-[4px] border border-white/12 bg-[#111115] shadow-2xl divide-y divide-white/6"
              >
                {items.slice(0, 5).map((suggestion) => {
                  const thumb = suggestion.posterPath
                    ? `${WEB_ENV.tmdb.tmdbImageBaseUrl}/w92${suggestion.posterPath}`
                    : null;
                  return (
                    <Link
                      key={`suggest-${suggestion.mediaType}-${suggestion.tmdbId}`}
                      to={buildTitleDetailsPath(suggestion.mediaType, suggestion.tmdbId)}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-white/5 transition-colors"
                    >
                      <div className="h-11 w-8 shrink-0 overflow-hidden rounded-[2px] bg-[#18181D] flex items-center justify-center">
                        {thumb ? (
                          <img
                            src={thumb}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Film className="h-3.5 w-3.5 text-[#71717A]" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#F4F4F5]">
                          {suggestion.title}
                        </p>
                        <p className="text-[11px] text-[#71717A]">
                          {extractReleaseYear(suggestion.releaseDate)}
                        </p>
                      </div>
                      <Badge tone="subtle">
                        {suggestion.mediaType === 'tv' ? 'TV' : 'Movie'}
                      </Badge>
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex gap-1.5 shrink-0">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                setFilter(option.id);
                setPage(1);
              }}
              className={cn(
                'rounded-[4px] px-3 py-1.5 text-xs font-medium transition-colors border',
                filter === option.id
                  ? 'bg-[#E50914] text-white border-transparent'
                  : 'bg-[#111115] text-[#A1A1AA] border-white/10 hover:text-white'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {!isConfigured ? (
        <EmptyState
          icon={Database}
          title="TMDB token required for search"
          description="Set VITE_TMDB_READ_ACCESS_TOKEN in MovCin/apps/web/.env.local to search movies and TV shows."
        />
      ) : error ? (
        <EmptyState
          icon={AlertTriangle}
          title="Search error"
          description={error}
          action={
            <Button variant="primary" size="sm" onClick={reload}>
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </Button>
          }
        />
      ) : !debouncedQuery && !isDebouncing ? (
        <div className="space-y-6">
          <EmptyState
            icon={SearchIcon}
            title="Find movies and TV series"
            description="Type any title above to search the TMDB catalog. Suggestions update automatically as you type."
          />

          {trendingSuggestions.length > 0 ? (
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-wider text-[#71717A]">
                Trending Suggestions
              </p>
              <div className="flex flex-wrap gap-2">
                {trendingSuggestions.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setQuery(entry.title);
                      setPage(1);
                    }}
                    className="rounded-[4px] border border-white/10 bg-[#111115] px-3 py-1.5 text-xs font-medium text-[#E4E4E7] hover:border-white/25 hover:bg-[#18181D] transition-colors"
                  >
                    {entry.title}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : isLoading || isDebouncing ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div key={idx} className="space-y-2.5">
              <Skeleton className="aspect-[2/3] w-full" />
              <Skeleton className="h-3.5 w-4/5" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={SearchIcon}
          title={`No results for "${debouncedQuery}"`}
          description="Try checking your spelling, switching the Movies / TV Shows filter, or searching a broader title."
        />
      ) : (
        <div className="space-y-6">
          <p className="text-xs text-[#A1A1AA]">
            Showing {items.length} of {totalResults.toLocaleString()} results for{' '}
            <span className="font-medium text-[#F4F4F5]">&ldquo;{debouncedQuery}&rdquo;</span>
          </p>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-5">
            {items.map((item) => {
              const firstGenre = item.genreIds[0];
              return (
                <MediaCard
                  key={`${item.mediaType}-${item.tmdbId}`}
                  item={item}
                  genreLabel={firstGenre !== undefined ? genreMap.get(firstGenre) : undefined}
                  fluid
                />
              );
            })}
          </div>

          <PaginationControls
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
