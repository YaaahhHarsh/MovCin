export function extractReleaseYear(releaseDate?: string | null): string {
  if (!releaseDate) return 'TBA';
  const year = releaseDate.slice(0, 4);
  return /^\d{4}$/.test(year) ? year : 'TBA';
}

export function formatRating(voteAverage?: number | null): string | null {
  if (typeof voteAverage !== 'number' || Number.isNaN(voteAverage) || voteAverage <= 0) {
    return null;
  }
  return voteAverage.toFixed(1);
}

export function formatRuntime(minutes?: number | null): string | null {
  if (typeof minutes !== 'number' || minutes <= 0) return null;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}
