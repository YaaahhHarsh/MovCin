import { ExternalLink, Tv } from 'lucide-react';
import type { TitleWatchProviders, WatchProviderOption } from '@movcin/types';
import { WEB_ENV } from '@/configuration/env';
import { Badge } from '@/components/ui/Badge';

interface WatchOptionsPanelProps {
  watchProviders: TitleWatchProviders | null;
}

function ProviderRow({ label, providers }: { label: string; providers: WatchProviderOption[] }) {
  if (providers.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wider text-[#71717A]">{label}</p>
      <div className="flex flex-wrap gap-2">
        {providers.map((provider) => (
          <div
            key={provider.providerId}
            className="inline-flex items-center gap-2 rounded-[4px] border border-white/10 bg-[#18181D] px-2.5 py-1.5"
          >
            {provider.logoPath ? (
              <img
                src={`${WEB_ENV.tmdb.tmdbImageBaseUrl}/w45${provider.logoPath}`}
                alt={provider.providerName}
                className="h-5 w-5 rounded-[3px] object-cover"
              />
            ) : null}
            <span className="text-xs font-medium text-[#F4F4F5]">{provider.providerName}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WatchOptionsPanel({ watchProviders }: WatchOptionsPanelProps) {
  return (
    <section
      aria-label="Available Viewing Options"
      className="rounded-[4px] border border-white/10 bg-[#111115] p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3">
        <div className="flex items-center gap-2">
          <Tv className="h-4 w-4 text-[#A1A1AA]" />
          <h2 className="text-sm sm:text-base font-semibold text-[#F4F4F5]">
            Legitimate Viewing Options
          </h2>
        </div>
        {watchProviders ? (
          <Badge tone="neutral">Region: {watchProviders.regionCode}</Badge>
        ) : null}
      </div>

      {watchProviders ? (
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-[#A1A1AA]">
            Direct MovCin playback is unavailable for this title. Authorized streaming, rental, or
            purchase options listed on TMDB (via JustWatch):
          </p>

          <div className="space-y-3.5">
            <ProviderRow label="Stream" providers={watchProviders.flatrate} />
            <ProviderRow label="Free / With Ads" providers={watchProviders.free} />
            <ProviderRow label="Rent" providers={watchProviders.rent} />
            <ProviderRow label="Buy" providers={watchProviders.buy} />
          </div>

          <div className="pt-1">
            <a
              href={watchProviders.tmdbLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F4F5] hover:text-[#E50914] transition-colors"
            >
              View full provider links on TMDB
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      ) : (
        <p className="text-xs leading-relaxed text-[#A1A1AA]">
          No authorized playback source is registered in MovCin for this title yet, and no
          regional watch providers are currently listed by TMDB. Authorized playback sources can be
          registered in Phase 4.
        </p>
      )}
    </section>
  );
}
