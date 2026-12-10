import { User } from 'lucide-react';
import type { CastMember } from '@movcin/types';
import { WEB_ENV } from '@/configuration/env';

interface CastGridProps {
  cast: CastMember[];
}

export function CastGrid({ cast }: CastGridProps) {
  if (cast.length === 0) return null;

  return (
    <section aria-label="Cast" className="space-y-4">
      <h2 className="text-base sm:text-lg font-semibold tracking-tight text-[#F4F4F5]">
        Top Cast
      </h2>

      <div className="rail-scroll flex gap-3 sm:gap-4 overflow-x-auto pb-2">
        {cast.map((member) => {
          const profileUrl = member.profilePath
            ? `${WEB_ENV.tmdb.tmdbImageBaseUrl}/w185${member.profilePath}`
            : null;

          return (
            <div
              key={member.id}
              className="w-[124px] sm:w-[140px] shrink-0 rounded-[4px] border border-white/8 bg-[#111115] overflow-hidden"
            >
              <div className="aspect-[2/3] w-full bg-[#18181D] flex items-center justify-center overflow-hidden">
                {profileUrl ? (
                  <img
                    src={profileUrl}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <User className="h-8 w-8 text-[#71717A]" />
                )}
              </div>
              <div className="p-2.5 space-y-0.5">
                <p className="truncate text-xs font-medium text-[#F4F4F5]">{member.name}</p>
                <p className="truncate text-[11px] text-[#71717A]">{member.character}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
