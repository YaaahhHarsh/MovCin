import { Link } from 'react-router-dom';
import { Clapperboard, Info, Play, Star } from 'lucide-react';
import type { MediaItem } from '@movcin/types';
import {
  APP_ROUTES,
  buildTitleDetailsPath,
  extractReleaseYear,
  formatRating,
} from '@movcin/shared';
import { WEB_ENV } from '@/configuration/env';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';

interface HeroBannerProps {
  item: MediaItem | null;
  genreLabels?: string[];
  hasPlayableSource?: boolean;
  isLoading?: boolean;
}

export function HeroBanner({
  item,
  genreLabels = [],
  hasPlayableSource = false,
  isLoading = false,
}: HeroBannerProps) {
  if (isLoading) {
    return (
      <section className="relative mx-auto max-w-[1440px] px-4 pt-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[6px] border border-white/8 bg-[#111115] min-h-[380px] sm:min-h-[440px] lg:min-h-[500px] flex items-end p-6 sm:p-10">
          <div className="w-full max-w-xl space-y-4">
            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-10 w-36" />
              <Skeleton className="h-10 w-40" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="relative mx-auto max-w-[1440px] px-4 pt-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[6px] border border-white/10 bg-[#111115] min-h-[360px] sm:min-h-[420px] flex items-end p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(229,9,20,0.12),transparent_55%)]"
          />
          <div className="relative z-10 max-w-2xl space-y-4">
            <Badge tone="accent">Private Cinema Platform &middot; Phase 1 Foundation</Badge>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F4F4F5]">
              Your Movies. Your World.
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              MovCin is ready with its core design system, responsive navigation, and shared
              monorepo architecture. Live TMDB catalog discovery and authorized playback sources
              will connect in the upcoming integration phases.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to={APP_ROUTES.categories}>
                <Button variant="primary" size="md">
                  <Clapperboard className="h-4 w-4" />
                  Explore Sections
                </Button>
              </Link>
              <Link to={APP_ROUTES.search}>
                <Button variant="outline" size="md">
                  <Info className="h-4 w-4" />
                  Search Workspace
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const backdropUrl = item.backdropPath
    ? `${WEB_ENV.tmdb.tmdbImageBaseUrl}/w1280${item.backdropPath}`
    : null;
  const year = extractReleaseYear(item.releaseDate);
  const rating = formatRating(item.voteAverage);
  const detailsPath = buildTitleDetailsPath(item.mediaType, item.tmdbId);

  return (
    <section className="relative mx-auto max-w-[1440px] px-4 pt-4 sm:px-6 lg:px-10">
      <div className="relative overflow-hidden rounded-[6px] border border-white/10 bg-[#111115] min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-end">
        {backdropUrl ? (
          <img
            src={backdropUrl}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : null}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08080A]/90 via-[#08080A]/45 to-transparent"
        />

        <div className="relative z-10 max-w-2xl p-6 sm:p-10 lg:p-12 space-y-3.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
            <Badge tone="neutral">{item.mediaType === 'tv' ? 'TV Series' : 'Featured Film'}</Badge>
            <span>{year}</span>
            {rating ? (
              <span className="inline-flex items-center gap-1 text-[#F4F4F5]">
                <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                {rating}
              </span>
            ) : null}
            {genreLabels.slice(0, 3).map((genre) => (
              <Badge key={genre} tone="subtle">
                {genre}
              </Badge>
            ))}
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {item.title}
          </h1>

          <p className="line-clamp-3 text-sm sm:text-base leading-relaxed text-[#D4D4D8]">
            {item.overview}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {hasPlayableSource ? (
              <Link to={detailsPath}>
                <Button variant="primary" size="lg">
                  <Play className="h-4 w-4 fill-current" />
                  Watch Now
                </Button>
              </Link>
            ) : null}
            <Link to={detailsPath}>
              <Button variant={hasPlayableSource ? 'outline' : 'secondary'} size="lg">
                <Info className="h-4 w-4" />
                More Information
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
