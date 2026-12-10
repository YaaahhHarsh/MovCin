import type {
  CastMember,
  MediaDetails,
  MediaItem,
  MediaType,
  TitleWatchProviders,
  WatchProviderOption,
} from '@movcin/types';
import type {
  TmdbRawDetailsResponse,
  TmdbRawMedia,
  TmdbRawWatchProviderEntry,
  TmdbRawWatchProviderRegion,
} from './types';

/**
 * Normalizes a raw TMDB movie or TV item into MovCin's shared MediaItem shape.
 */
export function mapTmdbMediaToItem(
  raw: TmdbRawMedia,
  fallbackMediaType: MediaType = 'movie'
): MediaItem {
  const mediaType: MediaType =
    raw.media_type === 'tv' || raw.media_type === 'movie'
      ? raw.media_type
      : fallbackMediaType;

  return {
    id: `${mediaType}-${raw.id}`,
    tmdbId: raw.id,
    mediaType,
    title: raw.title ?? raw.name ?? 'Untitled',
    overview: raw.overview?.trim() || 'No overview available.',
    posterPath: raw.poster_path ?? null,
    backdropPath: raw.backdrop_path ?? null,
    releaseDate: raw.release_date ?? raw.first_air_date ?? '',
    voteAverage: typeof raw.vote_average === 'number' ? raw.vote_average : null,
    genreIds: Array.isArray(raw.genre_ids) ? raw.genre_ids : [],
  };
}

function mapProviderEntries(entries?: TmdbRawWatchProviderEntry[]): WatchProviderOption[] {
  if (!Array.isArray(entries)) return [];
  return entries.map((entry) => ({
    providerId: entry.provider_id,
    providerName: entry.provider_name,
    logoPath: entry.logo_path ?? null,
  }));
}

function resolveWatchProviders(
  results: Record<string, TmdbRawWatchProviderRegion> | undefined,
  preferredRegion: string
): TitleWatchProviders | null {
  if (!results) return null;

  const candidateCodes = [preferredRegion, 'IN', 'US', 'GB', ...Object.keys(results)];
  for (const code of candidateCodes) {
    const region = results[code];
    if (!region || !region.link) continue;
    const flatrate = mapProviderEntries(region.flatrate);
    const free = [...mapProviderEntries(region.free), ...mapProviderEntries(region.ads)];
    const rent = mapProviderEntries(region.rent);
    const buy = mapProviderEntries(region.buy);
    if (flatrate.length > 0 || free.length > 0 || rent.length > 0 || buy.length > 0) {
      return {
        regionCode: code,
        tmdbLink: region.link,
        flatrate,
        free,
        rent,
        buy,
      };
    }
  }

  return null;
}

export function mapTmdbDetailsToMediaDetails(
  raw: TmdbRawDetailsResponse,
  mediaType: MediaType,
  preferredRegion = 'US'
): MediaDetails {
  const base = mapTmdbMediaToItem(raw, mediaType);
  const genres = Array.isArray(raw.genres) ? raw.genres : [];

  const runtimeMinutes =
    mediaType === 'movie'
      ? (raw.runtime ?? null)
      : (Array.isArray(raw.episode_run_time) && raw.episode_run_time.length > 0
          ? raw.episode_run_time[0]
          : null);

  let director: string | null = null;
  if (mediaType === 'movie' && Array.isArray(raw.credits?.crew)) {
    const directorEntry = raw.credits.crew.find((member) => member.job === 'Director');
    director = directorEntry?.name ?? null;
  } else if (mediaType === 'tv' && Array.isArray(raw.created_by) && raw.created_by.length > 0) {
    director = raw.created_by.map((creator) => creator.name).join(', ');
  }

  const cast: CastMember[] = Array.isArray(raw.credits?.cast)
    ? raw.credits.cast.slice(0, 16).map((member) => ({
        id: member.id,
        name: member.name,
        character: member.character?.trim() || 'Cast',
        profilePath: member.profile_path ?? null,
      }))
    : [];

  const similar: MediaItem[] = Array.isArray(raw.similar?.results)
    ? raw.similar.results.slice(0, 18).map((entry) => mapTmdbMediaToItem(entry, mediaType))
    : [];

  const watchProviders = resolveWatchProviders(raw['watch/providers']?.results, preferredRegion);

  return {
    ...base,
    genreIds: genres.map((g) => g.id),
    genres,
    runtimeMinutes,
    director,
    tagline: raw.tagline?.trim() || null,
    status: raw.status ?? null,
    numberOfSeasons: raw.number_of_seasons ?? null,
    numberOfEpisodes: raw.number_of_episodes ?? null,
    cast,
    similar,
    watchProviders,
  };
}
