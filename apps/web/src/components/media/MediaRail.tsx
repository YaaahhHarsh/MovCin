import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { MediaItem } from '@movcin/types';
import { MediaCard } from '@/components/media/MediaCard';
import { MediaRailSkeleton } from '@/components/ui/Skeleton';

interface MediaRailProps {
  title: string;
  subtitle?: string;
  items: MediaItem[];
  isLoading?: boolean;
  genreMap?: ReadonlyMap<number, string>;
  playableIds?: ReadonlySet<string>;
}

export function MediaRail({
  title,
  subtitle,
  items,
  isLoading = false,
  genreMap,
  playableIds,
}: MediaRailProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  if (isLoading) {
    return <MediaRailSkeleton title={title} />;
  }

  if (items.length === 0) {
    return null;
  }

  const scrollByDirection = (direction: 'prev' | 'next') => {
    const container = scrollerRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.75, 320);
    container.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section aria-label={title} className="group/rail relative space-y-3">
      <div className="flex items-end justify-between px-4 sm:px-6 lg:px-10">
        <div>
          <h2 className="text-base sm:text-lg font-semibold tracking-tight text-[#F4F4F5]">
            {title}
          </h2>
          {subtitle ? <p className="text-xs text-[#71717A] mt-0.5">{subtitle}</p> : null}
        </div>

        <div className="hidden md:flex items-center gap-1.5 opacity-0 transition-opacity duration-150 group-hover/rail:opacity-100 focus-within:opacity-100">
          <button
            type="button"
            onClick={() => scrollByDirection('prev')}
            aria-label={`Scroll ${title} left`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-white/10 bg-[#111115] text-[#A1A1AA] hover:border-white/25 hover:text-white transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection('next')}
            aria-label={`Scroll ${title} right`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-white/10 bg-[#111115] text-[#A1A1AA] hover:border-white/25 hover:text-white transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="rail-scroll flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-2 sm:px-6 lg:px-10"
      >
        {items.map((item) => {
          const firstGenreId = item.genreIds[0];
          const genreLabel =
            firstGenreId !== undefined && genreMap ? genreMap.get(firstGenreId) : undefined;
          return (
            <MediaCard
              key={`${item.mediaType}-${item.tmdbId}`}
              item={item}
              genreLabel={genreLabel}
              hasPlayableSource={playableIds ? playableIds.has(item.id) : false}
            />
          );
        })}
      </div>
    </section>
  );
}
