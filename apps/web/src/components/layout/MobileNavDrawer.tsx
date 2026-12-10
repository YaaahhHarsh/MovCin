import { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LogIn, Search, User } from 'lucide-react';
import { APP_ROUTES } from '@movcin/shared';
import { PRIMARY_NAV_ITEMS } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import { useAppShell } from '@/context/AppShellContext';
import { cn } from '@/utilities/cn';

export function MobileNavDrawer() {
  const { isMobileMenuOpen, closeMobileMenu } = useAppShell();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobileMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen, closeMobileMenu]);

  if (!isMobileMenuOpen) return null;

  return (
    <div className="fixed inset-0 top-16 z-30 md:hidden">
      <div
        className="absolute inset-0 bg-black/75"
        aria-hidden="true"
        onClick={closeMobileMenu}
      />

      <nav
        aria-label="Mobile Navigation"
        className="relative border-b border-white/10 bg-[#0D0D11] px-4 py-4 space-y-1"
      >
        {PRIMARY_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === APP_ROUTES.home}
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              cn(
                'flex items-center justify-between rounded-[4px] px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-[#E50914]/15 text-white border-l-2 border-[#E50914]'
                  : 'text-[#A1A1AA] hover:bg-white/5 hover:text-[#F4F4F5]'
              )
            }
          >
            {item.label}
          </NavLink>
        ))}

        <div className="my-3 border-t border-white/8" />

        <NavLink
          to={APP_ROUTES.search}
          onClick={closeMobileMenu}
          className="flex items-center gap-2.5 rounded-[4px] px-3 py-2.5 text-sm font-medium text-[#A1A1AA] hover:bg-white/5 hover:text-[#F4F4F5]"
        >
          <Search className="h-4 w-4" />
          Search Catalog
        </NavLink>

        <NavLink
          to={APP_ROUTES.account}
          onClick={closeMobileMenu}
          className="flex items-center gap-2.5 rounded-[4px] px-3 py-2.5 text-sm font-medium text-[#A1A1AA] hover:bg-white/5 hover:text-[#F4F4F5]"
        >
          <User className="h-4 w-4" />
          Account & Profile
        </NavLink>

        <div className="pt-2">
          <Button
            variant="primary"
            size="md"
            className="w-full"
            onClick={() => {
              closeMobileMenu();
              navigate(APP_ROUTES.login);
            }}
          >
            <LogIn className="h-4 w-4" />
            Sign In
          </Button>
        </div>
      </nav>
    </div>
  );
}
