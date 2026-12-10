import { TmdbClient } from '@movcin/api';
import type { Genre } from '@movcin/types';
import { WEB_ENV } from '@/configuration/env';

export const tmdbClient = new TmdbClient(WEB_ENV.tmdb);

export function buildGenreLookupMap(genres: Genre[]): Map<number, string> {
  const map = new Map<number, string>();
  for (const genre of genres) {
    map.set(genre.id, genre.name);
  }
  return map;
}
