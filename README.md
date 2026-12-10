# MovCin

**Your Movies. Your World.**

MovCin is a private, multi-platform OTT movie and TV discovery & authorized streaming platform for web and Android.

## Architecture

```
MovCin/
├── apps/
│   ├── web/            # React + Vite + TypeScript + Tailwind CSS web app
│   └── mobile/         # React Native + Expo Android app (Phase 8)
├── packages/
│   ├── types/          # Shared TypeScript domain models
│   ├── shared/         # Shared theme tokens, route builders, formatters
│   └── api/            # Shared TMDB & Firebase API clients and caching
├── docs/               # Architecture and setup documentation
├── .env.example        # Environment variable template
└── package.json        # npm workspaces monorepo root
```

## Prerequisites

- Node.js `>= 20.0.0`
- npm `>= 10.0.0`

## Installation

```bash
cd MovCin
npm install
```

## Environment Variables

Copy `.env.example` to `apps/web/.env.local` and configure your credentials as phases progress:
- **TMDB API** (Phase 2): Register an application at [TMDB API Settings](https://www.themoviedb.org/settings/api) to obtain a Read Access Token (`VITE_TMDB_READ_ACCESS_TOKEN`).
- **Firebase** (Phase 5): Create a project in the Firebase Console and populate `VITE_FIREBASE_*` keys.

> Never commit `.env` or `.env.local` files to version control.

## Development Scripts

Run from `MovCin/`:

- `npm run dev:web` — Start the Vite development server for the web app
- `npm run build:web` — Type-check and build the production web bundle
- `npm run preview:web` — Preview the production web build locally
- `npm run typecheck` — Run TypeScript type-checking across all workspaces

## Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB.
TMDB provides metadata and artwork only, not movie streaming files or commercial distribution rights.
