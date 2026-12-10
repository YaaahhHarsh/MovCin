import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, Search, User, X } from 'lucide-react';
import { APP_ROUTES } from '@movcin/shared';
import { MovCinLogo } from '@/components/brand/MovCinLogo';
import { Button } from '@/components/ui/Button';
import { useAppShell } from '@/context/AppShellContext';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/utilities/cn';

export interface NavItem {
  label: string;
  to: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: APP_ROUTES.home },
  { label: 'Movies', to: APP_ROUTES.movies },
  { label: 'TV Shows', to: APP_ROUTES.tvShows },
  { label: 'Categories', to: APP_ROUTES.categories },
  { label: 'My List', to: APP_ROUTES.myList },
];

export function Navbar() {
  const scrolled = useScrolled(16);
  const { isMobileMenuOpen, toggleMobileMenu } = useAppShell();
  const navigate = useNavigate();

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 h-16 transition-colors duration-200',
        scrolled || isMobileMenuOpen
          ? 'bg-[#08080A]/95 backdrop-blur-md border-b border-white/8'
          : 'bg-gradient-to-b from-[#08080A]/90 via-[#08080A]/50 to-transparent border-b border-transparent'
      )}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-8">
          <MovCinLogo />

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === APP_ROUTES.home}
                className={({ isActive }) =>
                  cn(
                    'px-3 py-1.5 text-[13px] font-medium rounded-[4px] transition-colors',
                    isActive
                      ? 'text-white bg-white/8'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/4'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to={APP_ROUTES.search}
            aria-label="Search titles"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-[#A1A1AA] hover:bg-white/6 hover:text-[#F4F4F5] transition-colors"
          >
            <Search className="h-[18px] w-[18px]" />
          </Link>

          <Link
            to={APP_ROUTES.account}
            aria-label="User profile and account"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-white/10 bg-[#111115] text-[#A1A1AA] hover:border-white/25 hover:text-[#F4F4F5] transition-colors"
          >
            <User className="h-4 w-4" />
          </Link>

          <Button
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => navigate(APP_ROUTES.login)}
          >
            Sign In
          </Button>

          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-[4px] border border-white/10 bg-[#111115] text-[#F4F4F5] hover:bg-[#18181D] transition-colors"
          >
            {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
