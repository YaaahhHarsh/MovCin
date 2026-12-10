import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Film, Play, Star } from 'lucide-react';
import type { MediaItem } from '@movcin/types';
import { buildTitleDetailsPath, extractReleaseYear, formatRating } from '@movcin/shared';
import { WEB_ENV } from '@/configuration/env';
import { cn } from '@/utilities/cn';

interface MediaCardProps {
  item: MediaItem;
  genreLabel?: string;
  hasPlayableSource?: boolean;
  fluid?: boolean;
  className?: string;
}

export function MediaCard({
  item,
  genreLabel,
  hasPlayableSource = false,
  fluid = false,
  className,
}: MediaCardProps) {
  const year = extractReleaseYear(item.releaseDate);
  const rating = formatRating(item.voteAverage);
  const posterUrl = item.posterPath
    ? `${WEB_ENV.tmdb.tmdbImageBaseUrl}/w342${item.posterPath}`
    : null;

  const [imgStatus, setImgStatus] = useState<'loading' | 'loaded' | 'error'>(
    posterUrl ? 'loading' : 'error'
  );

  useEffect(() => {
    setImgStatus(posterUrl ? 'loading' : 'error');
  }, [posterUrl]);

  return (
    <Link
      to={buildTitleDetailsPath(item.mediaType, item.tmdbId)}
      className={cn(
        'group relative block focus-visible:outline-none',
        fluid ? 'w-full' : 'w-[152px] sm:w-[176px] md:w-[196px] shrink-0 snap-start',
        className
      )}
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[4px] border border-white/8 bg-[#111115] transition-all duration-200 group-hover:border-white/25 group-hover:-translate-y-0.5">
        {posterUrl && imgStatus !== 'error' ? (
          <>
            {imgStatus === 'loading' ? (
              <div aria-hidden="true" className="skeleton-shimmer absolute inset-0" />
            ) : null}
            <img
              src={posterUrl}
              alt={item.title}
              loading="lazy"
              decoding="async"
              onLoad={() => setImgStatus('loaded')}
              onError={() => setImgStatus('error')}
              className={cn(
                'h-full w-full object-cover transition-all duration-300 group-hover:scale-[1.03]',
                imgStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
              )}
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#111115] px-3 text-center text-[#71717A]">
            <Film className="h-7 w-7 opacity-60" />
            <span className="line-clamp-2 text-xs font-medium text-[#A1A1AA]">{item.title}</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/85 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

        {hasPlayableSource ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#E50914] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            <Play className="h-4 w-4 fill-current" />
          </div>
        ) : null}
      </div>

      <div className="mt-2 space-y-0.5">
        <h3 className="truncate text-[13px] font-medium text-[#F4F4F5] group-hover:text-white transition-colors">
          {item.title}
        </h3>
        <div className="flex items-center gap-1.5 text-[11px] text-[#71717A]">
          <span>{year}</span>
          {rating ? (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="inline-flex items-center gap-0.5 text-[#A1A1AA]">
                <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
                {rating}
              </span>
            </>
          ) : null}
          {genreLabel ? (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="truncate">{genreLabel}</span>
            </>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
