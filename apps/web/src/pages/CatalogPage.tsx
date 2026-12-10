import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Database,
  Film,
  LayoutGrid,
  RefreshCw,
  Tv,
} from 'lucide-react';
import { MediaCard } from '@/components/media/MediaCard';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PaginationControls } from '@/components/ui/PaginationControls';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  useCatalogBrowse,
  type MovieFilterMode,
  type TvFilterMode,
} from '@/hooks/useCatalogBrowse';
import { cn } from '@/utilities/cn';

interface CatalogPageProps {
  mode: 'movies' | 'tv' | 'categories';
}

const CATALOG_META = {
  movies: {
    title: 'Movies',
    description: 'Explore popular, top-rated, now playing, and upcoming films.',
    icon: Film,
  },
  tv: {
    title: 'TV Shows',
    description: 'Browse popular and top-rated television series.',
    icon: Tv,
  },
  categories: {
    title: 'Categories',
    description: 'Filter movies and series by official TMDB genres.',
    icon: LayoutGrid,
  },
} as const;

const MOVIE_TABS: ReadonlyArray<{ id: MovieFilterMode; label: string }> = [
  { id: 'popular', label: 'Popular' },
  { id: 'top_rated', label: 'Top Rated' },
  { id: 'now_playing', label: 'Now Playing' },
  { id: 'upcoming', label: 'Upcoming' },
];

const TV_TABS: ReadonlyArray<{ id: TvFilterMode; label: string }> = [
  { id: 'popular', label: 'Popular' },
  { id: 'top_rated', label: 'Top Rated' },
];

export function CatalogPage({ mode }: CatalogPageProps) {
  const meta = CATALOG_META[mode];
  const [movieFilter, setMovieFilter] = useState<MovieFilterMode>('popular');
  const [tvFilter, setTvFilter] = useState<TvFilterMode>('popular');
  const [categoryMediaType, setCategoryMediaType] = useState<'movie' | 'tv'>('movie');
  const [selectedGenreId, setSelectedGenreId] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setSelectedGenreId(null);
    setPage(1);
  }, [mode]);

  const { isConfigured, isLoading, error, items, totalPages, genres, genreMap, reload } =
    useCatalogBrowse({
      mode,
      movieFilter,
      tvFilter,
      categoryMediaType,
      selectedGenreId,
      page,
    });

  const activeCategoryGenreId =
    mode === 'categories' ? (selectedGenreId ?? genres[0]?.id ?? null) : selectedGenreId;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 space-y-6">
      <div className="flex flex-col gap-4 border-b border-white/8 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F4F4F5]">{meta.title}</h1>
          <p className="mt-1 text-sm text-[#A1A1AA]">{meta.description}</p>
        </div>

        {mode === 'movies' ? (
          <div className="flex flex-wrap gap-1.5">
            {MOVIE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMovieFilter(tab.id);
                  setSelectedGenreId(null);
                  setPage(1);
                }}
                className={cn(
                  'rounded-[4px] px-3 py-1.5 text-xs font-medium transition-colors border',
                  movieFilter === tab.id && selectedGenreId === null
                    ? 'bg-[#E50914] text-white border-transparent'
                    : 'bg-[#111115] text-[#A1A1AA] border-white/10 hover:text-white'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : null}

        {mode === 'tv' ? (
          <div className="flex flex-wrap gap-1.5">
            {TV_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setTvFilter(tab.id);
                  setSelectedGenreId(null);
                  setPage(1);
                }}
                className={cn(
                  'rounded-[4px] px-3 py-1.5 text-xs font-medium transition-colors border',
                  tvFilter === tab.id && selectedGenreId === null
                    ? 'bg-[#E50914] text-white border-transparent'
                    : 'bg-[#111115] text-[#A1A1AA] border-white/10 hover:text-white'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : null}

        {mode === 'categories' ? (
          <div className="flex gap-1.5">
            {(['movie', 'tv'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setCategoryMediaType(type);
                  setSelectedGenreId(null);
                  setPage(1);
                }}
                className={cn(
                  'rounded-[4px] px-3 py-1.5 text-xs font-medium transition-colors border',
                  categoryMediaType === type
                    ? 'bg-[#E50914] text-white border-transparent'
                    : 'bg-[#111115] text-[#A1A1AA] border-white/10 hover:text-white'
                )}
              >
                {type === 'movie' ? 'Movie Genres' : 'TV Genres'}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {isConfigured && genres.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {mode !== 'categories' ? (
            <button
              type="button"
              onClick={() => {
                setSelectedGenreId(null);
                setPage(1);
              }}
              className={cn(
                'rounded-[4px] border px-2.5 py-1 text-xs font-medium transition-colors',
                selectedGenreId === null
                  ? 'border-white/30 bg-white/10 text-white'
                  : 'border-white/8 bg-[#111115] text-[#A1A1AA] hover:text-white'
              )}
            >
              All Genres
            </button>
          ) : null}
          {genres.map((genre) => {
            const isActive = activeCategoryGenreId === genre.id;
            return (
              <button
                key={genre.id}
                type="button"
                onClick={() => {
                  setSelectedGenreId(genre.id);
                  setPage(1);
                }}
                className={cn(
                  'rounded-[4px] border px-2.5 py-1 text-xs font-medium transition-colors',
                  isActive
                    ? 'border-[#E50914] bg-[#E50914]/15 text-white'
                    : 'border-white/8 bg-[#111115] text-[#A1A1AA] hover:text-white hover:border-white/20'
                )}
              >
                {genre.name}
              </button>
            );
          })}
        </div>
      ) : null}

      {!isConfigured ? (
        <EmptyState
          icon={Database}
          title={`${meta.title} awaiting TMDB token`}
          description="Set VITE_TMDB_READ_ACCESS_TOKEN in MovCin/apps/web/.env.local and restart the dev server to load live titles."
        />
      ) : error ? (
        <EmptyState
          icon={AlertTriangle}
          title="Failed to load catalog"
          description={error}
          action={
            <Button variant="primary" size="sm" onClick={reload}>
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </Button>
          }
        />
      ) : isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {Array.from({ length: 18 }).map((_, idx) => (
            <div key={idx} className="space-y-2.5">
              <Skeleton className="aspect-[2/3] w-full" />
              <Skeleton className="h-3.5 w-4/5" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={meta.icon}
          title="No titles matched"
          description="Try selecting a different genre or filter."
        />
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}
