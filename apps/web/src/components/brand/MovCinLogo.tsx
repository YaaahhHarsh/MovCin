import { Link } from 'react-router-dom';
import { APP_ROUTES } from '@movcin/shared';
import { cn } from '@/utilities/cn';

interface MovCinLogoProps {
  className?: string;
  showTagline?: boolean;
}

/**
 * Custom restrained geometric wordmark for MovCin.
 */
export function MovCinLogo({ className, showTagline = false }: MovCinLogoProps) {
  return (
    <Link
      to={APP_ROUTES.home}
      className={cn('inline-flex items-center gap-2.5 group focus-visible:outline-none', className)}
      aria-label="MovCin Home"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#E50914] text-white font-bold text-sm tracking-tighter select-none">
        M
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-bold tracking-[-0.03em] text-[#F4F4F5] group-hover:text-white transition-colors">
          MOV<span className="text-[#E50914]">CIN</span>
        </span>
        {showTagline ? (
          <span className="mt-0.5 text-[10px] font-medium tracking-wider uppercase text-[#71717A]">
            Your Movies. Your World.
          </span>
        ) : null}
      </span>
    </Link>
  );
}
