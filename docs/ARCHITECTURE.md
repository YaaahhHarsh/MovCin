# MovCin Architecture & Phased Roadmap

## Core Design Principles

1. **Metadata vs. Playback Separation**: TMDB supplies catalog discovery metadata and artwork. Playback is strictly governed by a separate Video Source Registry (`videoSources/`) mapping each title to verified, authorized playback sources (Internet Archive, official YouTube IFrame embeds, authorized MP4/HLS/DASH streams via HTML5 or Shaka Player).
2. **Private-by-Default Access**: MovCin is designed for an approved circle (owner, family, friends), enforced via Firebase Authentication and Firestore Security Rules rather than client-side checks alone.
3. **Restrained Cinematic UI**: Deep obsidian backgrounds (`#08080A`), charcoal surfaces (`#111115`), restrained red accent (`#E50914`), Inter typography, crisp 4px–6px radii, and Lucide icons.

## Implementation Phases

- **Phase 1**: Monorepo inspection, setup, design system, responsive navigation, and homepage shell.
- **Phase 2**: Official TMDB API integration, caching layer, and live catalog rails.
- **Phase 3**: Movie & TV details pages and debounced multi-search experience.
- **Phase 4**: Modular external video player (HTML5, Shaka Player, YouTube IFrame API, Internet Archive).
- **Phase 5**: Firebase Authentication, invite/approval flow, and Firestore database rules.
- **Phase 6**: Synchronized My List (watchlist) and Continue Watching progress tracking.
- **Phase 7**: Role-secured Administrator Dashboard.
- **Phase 8**: Native Android application with React Native & Expo.
- **Phase 9**: End-to-end verification, optimization, and deployment (Vercel/Firebase Hosting + Expo EAS).
