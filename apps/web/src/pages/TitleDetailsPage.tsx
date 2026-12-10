
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Calendar,
  Clock,
  Database,
  Film,
  Play,
  RefreshCw,
  Star,
  X,
} from 'lucide-react';
import {
  APP_ROUTES,
  extractReleaseYear,
  formatRating,
  formatRuntime,
} from '@movcin/shared';
import { CastGrid } from '@/components/media/CastGrid';
import { MediaRail } from '@/components/media/MediaRail';
import { WatchOptionsPanel } from '@/components/media/WatchOptionsPanel';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { WEB_ENV } from '@/configuration/env';
import { useTitleDetails } from '@/hooks/useTitleDetails';

export function TitleDetailsPage() {
  const { mediaType, id } = useParams<{ mediaType: string; id: string }>();
  const navigate = useNavigate();

  const { isConfigured, isLoading, error, details, reload } =
    useTitleDetails(mediaType, id);

  const [myListNotice, setMyListNotice] = useState(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [selectedEpisode, setSelectedEpisode] = useState(1);

  const isMovie = details?.mediaType === 'movie';
  const isTv = details?.mediaType === 'tv';

  const playerUrl =
    id && WEB_ENV.nexstream.apiKey && details
      ? isMovie
        ? `https://api.codespecters.com/embed/movie/${id}?apikey=${WEB_ENV.nexstream.apiKey}`
        : isTv
          ? `https://api.codespecters.com/embed/tv/${id}/${selectedSeason}/${selectedEpisode}?apikey=${WEB_ENV.nexstream.apiKey}`
          : null
      : null;

  const hasPlayableSource = Boolean(playerUrl);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(APP_ROUTES.home);
    }
  };

  if (!isConfigured) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 space-y-6">
        <Button variant="ghost" size="sm" onClick={handleBack}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <EmptyState
          icon={Database}
          title="TMDB token required"
          description="Set VITE_TMDB_READ_ACCESS_TOKEN in MovCin/apps/web/.env.local to load title details."
        />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 space-y-8">
        <Skeleton className="h-8 w-24" />
        <div className="grid gap-8 md:grid-cols-[240px_1fr]">
          <Skeleton className="aspect-[2/3] w-full max-w-[240px]" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <div className="flex gap-3">
              <Skeleton className="h-10 w-36" />
              <Skeleton className="h-10 w-36" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !details) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 space-y-6">
        <Button variant="ghost" size="sm" onClick={handleBack}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <EmptyState
          icon={AlertTriangle}
          title="Unable to load title details"
          description={error ?? 'This title could not be found.'}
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

  const backdropUrl = details.backdropPath
    ? `${WEB_ENV.tmdb.tmdbImageBaseUrl}/w1280${details.backdropPath}`
    : null;

  const posterUrl = details.posterPath
    ? `${WEB_ENV.tmdb.tmdbImageBaseUrl}/w500${details.posterPath}`
    : null;

  const rating = formatRating(details.voteAverage);
  const runtime = formatRuntime(details.runtimeMinutes);
  const year = extractReleaseYear(details.releaseDate);
  const seasonCount = Math.max(1, details.numberOfSeasons || 1);

  return (
    <div className="pb-12">
      <div className="relative border-b border-white/8 bg-[#0B0B0F]">
        {backdropUrl ? (
          <img
            src={backdropUrl}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        ) : null}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/80 to-[#08080A]/60"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 space-y-6">
          <Button variant="outline" size="sm" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          <div className="grid gap-6 md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr] md:items-start">
            <div className="w-[180px] sm:w-[220px] lg:w-[260px] shrink-0 overflow-hidden rounded-[4px] border border-white/12 bg-[#111115]">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={details.title}
                  className="aspect-[2/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full items-center justify-center text-[#71717A]">
                  <Film className="h-10 w-10" />
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="neutral">
                  {isTv ? 'TV Series' : 'Movie'}
                </Badge>

                {details.status ? (
                  <Badge tone="subtle">{details.status}</Badge>
                ) : null}

                {rating ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F4F4F5]">
                    <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                    {rating} / 10
                  </span>
                ) : null}
              </div>

              <div>
                <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  {details.title}
                </h1>

                {details.tagline ? (
                  <p className="mt-1.5 text-sm italic text-[#A1A1AA]">
                    {details.tagline}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#D4D4D8]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#71717A]" />
                  {details.releaseDate || year}
                </span>

                {runtime ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#71717A]" />
                    {runtime}
                  </span>
                ) : null}

                {isTv && details.numberOfSeasons ? (
                  <span>
                    {details.numberOfSeasons} Season{details.numberOfSeasons > 1 ? 's' : ''}
                    {details.numberOfEpisodes ? ` · ${details.numberOfEpisodes} Episodes` : ''}
                  </span>
                ) : null}

                {details.director ? (
                  <span>
                    <span className="text-[#71717A]">
                      {isTv ? 'Created by: ' : 'Director: '}
                    </span>
                    <span className="font-medium text-white">
                      {details.director}
                    </span>
                  </span>
                ) : null}
              </div>

              {details.genres && details.genres.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {details.genres.map((genre) => (
                    <Badge key={genre.id} tone="subtle">
                      {genre.name}
                    </Badge>
                  ))}
                </div>
              ) : null}

              <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#D4D4D8]">
                {details.overview}
              </p>

              {isTv ? (
                <div className="flex flex-wrap gap-3 pt-2">
                  <div className="space-y-1.5">
                    <label htmlFor="season-select" className="text-xs text-[#A1A1AA]">
                      Season
                    </label>
                    <select
                      id="season-select"
                      value={selectedSeason}
                      onChange={(event) => {
                        setSelectedSeason(Number(event.target.value));
                        setSelectedEpisode(1);
                        setIsPlayerOpen(false);
                      }}
                      className="rounded-md border border-white/15 bg-[#17171C] px-3 py-2 text-sm text-white"
                    >
                      {Array.from({ length: seasonCount }, (_, index) => index + 1).map((season) => (
                        <option key={season} value={season}>
                          Season {season}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="episode-select" className="text-xs text-[#A1A1AA]">
                      Episode
                    </label>
                    <input
                      id="episode-select"
                      type="number"
                      min="1"
                      step="1"
                      value={selectedEpisode}
                      onChange={(event) => {
                        setSelectedEpisode(Math.max(1, Number(event.target.value) || 1));
                        setIsPlayerOpen(false);
                      }}
                      className="w-24 rounded-md border border-white/15 bg-[#17171C] px-3 py-2 text-sm text-white"
                    />
                  </div>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {hasPlayableSource ? (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setIsPlayerOpen(true)}
                  >
                    <Play className="h-4 w-4 fill-current" />
                    {isTv ? 'Watch Episode' : 'Play Movie'}
                  </Button>
                ) : null}

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setMyListNotice((prev) => !prev)}
                >
                  <Bookmark className="h-4 w-4" />
                  Add to My List
                </Button>
              </div>

              {myListNotice ? (
                <p className="text-xs text-[#A1A1AA]">
                  My List synchronization across devices activates with Firebase Authentication in
                  Phases 5 &amp; 6.
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {isPlayerOpen && playerUrl ? (
        <div className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-10">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-white">
              {isTv
                ? `Now Playing: ${details.title} — S${selectedSeason} E${selectedEpisode}`
                : `Now Playing: ${details.title}`}
            </h2>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsPlayerOpen(false)}
            >
              <X className="h-4 w-4" />
              Close Player
            </Button>
          </div>

          <div className="relative aspect-video w-full rounded-lg border border-white/10 bg-black">
            <iframe
              src={playerUrl}
              title={`Watch ${details.title}`}
              className="h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      ) : null}

      <div className="mx-auto max-w-[1440px] space-y-10 px-4 pt-8 sm:px-6 lg:px-10">
        <WatchOptionsPanel watchProviders={details.watchProviders} />
        <CastGrid cast={details.cast} />
      </div>

      {details.similar.length > 0 ? (
        <div className="mx-auto max-w-[1440px] pt-10">
          <MediaRail title="Similar Titles" items={details.similar} />
        </div>
      ) : null}
    </div>
  );
}
