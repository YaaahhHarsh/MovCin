export const APP_ROUTES = {
  home: '/',
  movies: '/movies',
  tvShows: '/tv',
  categories: '/categories',
  myList: '/my-list',
  search: '/search',
  details: '/title/:mediaType/:id',
  account: '/account',
  login: '/login',
  admin: '/admin',
} as const;

export function buildTitleDetailsPath(mediaType: 'movie' | 'tv', id: string | number): string {
  return `/title/${mediaType}/${id}`;
}
