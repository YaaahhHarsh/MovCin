import { useMemo, useState } from 'react';
import { AlertTriangle, Database, Eye, EyeOff, RefreshCw } from 'lucide-react';
import { HOMEPAGE_RAILS } from '@movcin/shared';
import { HeroBanner } from '@/components/media/HeroBanner';
import { MediaRail } from '@/components/media/MediaRail';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { MediaRailSkeleton } from '@/components/ui/Skeleton';
import { useHomeCatalog } from '@/hooks/useHomeCatalog';

export function HomePage() {
  const { isConfigured, isLoading, error, featured, rails, movieGenreMap, tvGenreMap, reload } =
    useHomeCatalog();
  const [showSkeletonPreview, setShowSkeletonPreview] = useState(false);

  const featuredGenreLabels = useMemo(() => {
    if (!featured) return [];
    const lookup = featured.mediaType === 'tv' ? tvGenreMap : movieGenreMap;
    return featured.genreIds
      .map((id) => lookup.get(id))
      .filter((name): name is string => Boolean(name));
  }, [featured, movieGenreMap, tvGenreMap]);

  if (!isConfigured) {
    return (
      <div className="space-y-10 pb-8">
        <HeroBanner item={null} />

        <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <EmptyState
            icon={Database}
            title="Add your TMDB Read Access Token to load live movies"
            description="Paste your token into MovCin/apps/web/.env.local as VITE_TMDB_READ_ACCESS_TOKEN=... and restart the dev server to populate all 10 live catalog rails."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSkeletonPreview((prev) => !prev)}
              >
                {showSkeletonPreview ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    Hide Rail Skeletons
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    Preview Rail Skeletons
                  </>
                )}
              </Button>
            }
          />
        </section>

        {showSkeletonPreview ? (
          <div className="mx-auto max-w-[1440px] space-y-8">
            {HOMEPAGE_RAILS.slice(0, 4).map((rail) => (
              <MediaRailSkeleton key={rail.key} title={rail.title} />
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  if (error && !isLoading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        <EmptyState
          icon={AlertTriangle}
          title="Unable to load TMDB catalog"
          description={error}
          action={
            <Button variant="primary" size="sm" onClick={reload}>
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-10">
      <HeroBanner
        item={featured}
        genreLabels={featuredGenreLabels}
        hasPlayableSource={false}
        isLoading={isLoading}
      />

      <div className="mx-auto max-w-[1440px] space-y-9">
        {HOMEPAGE_RAILS.map((rail) => (
          <MediaRail
            key={rail.key}
            title={rail.title}
            subtitle={rail.subtitle}
            items={rails[rail.key] ?? []}
            isLoading={isLoading}
            genreMap={rail.key === 'popular_tv' ? tvGenreMap : movieGenreMap}
          />
        ))}
      </div>
    </div>
  );
}
