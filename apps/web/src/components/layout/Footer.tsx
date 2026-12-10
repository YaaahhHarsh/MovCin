import { Link } from 'react-router-dom';
import { APP_ROUTES, TMDB_ATTRIBUTION_NOTICE } from '@movcin/shared';
import { MovCinLogo } from '@/components/brand/MovCinLogo';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/8 bg-[#08080A]">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2.5 max-w-sm">
            <MovCinLogo showTagline />
            <p className="text-xs leading-relaxed text-[#71717A]">
              Private cinema discovery and authorized external streaming for approved members.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 text-xs">
            <div className="space-y-2">
              <p className="font-semibold text-[#E4E4E7]">Browse</p>
              <ul className="space-y-1.5 text-[#71717A]">
                <li>
                  <Link to={APP_ROUTES.home} className="hover:text-[#F4F4F5] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to={APP_ROUTES.movies} className="hover:text-[#F4F4F5] transition-colors">
                    Movies
                  </Link>
                </li>
                <li>
                  <Link to={APP_ROUTES.tvShows} className="hover:text-[#F4F4F5] transition-colors">
                    TV Shows
                  </Link>
                </li>
                <li>
                  <Link to={APP_ROUTES.categories} className="hover:text-[#F4F4F5] transition-colors">
                    Categories
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-semibold text-[#E4E4E7]">Library</p>
              <ul className="space-y-1.5 text-[#71717A]">
                <li>
                  <Link to={APP_ROUTES.myList} className="hover:text-[#F4F4F5] transition-colors">
                    My List
                  </Link>
                </li>
                <li>
                  <Link to={APP_ROUTES.search} className="hover:text-[#F4F4F5] transition-colors">
                    Search
                  </Link>
                </li>
                <li>
                  <Link to={APP_ROUTES.account} className="hover:text-[#F4F4F5] transition-colors">
                    Profile
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-semibold text-[#E4E4E7]">Platform</p>
              <ul className="space-y-1.5 text-[#71717A]">
                <li>
                  <Link to={APP_ROUTES.admin} className="hover:text-[#F4F4F5] transition-colors">
                    Admin Console
                  </Link>
                </li>
                <li>
                  <Link to={APP_ROUTES.login} className="hover:text-[#F4F4F5] transition-colors">
                    Member Access
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/6 pt-6 text-[11px] text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
          <p>{TMDB_ATTRIBUTION_NOTICE}</p>
          <p>MovCin &copy; {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
