
import type { ApiClientConfig } from '@movcin/api';

/**
 * Centralized runtime environment configuration for MovCin Web.
 */
export const WEB_ENV = {
  tmdb: {
    tmdbBaseUrl: import.meta.env.VITE_TMDB_API_BASE_URL || 'https://api.themoviedb.org/3',
    tmdbImageBaseUrl: import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p',
    tmdbReadAccessToken: import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN || '',
  } satisfies ApiClientConfig,

  nexstream: {
    apiKey: import.meta.env.VITE_NEXSTREAM_API_KEY || '',
  },

  firebase: {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  },
} as const;

export function isTmdbConfigured(): boolean {
  return Boolean(WEB_ENV.tmdb.tmdbReadAccessToken.trim());
}

export function isFirebaseConfigured(): boolean {
  return Boolean(WEB_ENV.firebase.apiKey.trim() && WEB_ENV.firebase.projectId.trim());
}
