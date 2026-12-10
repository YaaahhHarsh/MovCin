import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { APP_ROUTES } from '@movcin/shared';
import { AppShellProvider } from '@/context/AppShellContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { HomePage } from '@/pages/HomePage';
import { CatalogPage } from '@/pages/CatalogPage';
import { SearchPage } from '@/pages/SearchPage';
import { MyListPage } from '@/pages/MyListPage';
import { AccountPage } from '@/pages/AccountPage';
import { TitleDetailsPage } from '@/pages/TitleDetailsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter basename='/MovCin/'>
      <AppShellProvider>
        <AppLayout>
          <Routes>
            <Route path={APP_ROUTES.home} element={<HomePage />} />
            <Route path={APP_ROUTES.movies} element={<CatalogPage mode="movies" />} />
            <Route path={APP_ROUTES.tvShows} element={<CatalogPage mode="tv" />} />
            <Route path={APP_ROUTES.categories} element={<CatalogPage mode="categories" />} />
            <Route path={APP_ROUTES.myList} element={<MyListPage />} />
            <Route path={APP_ROUTES.search} element={<SearchPage />} />
            <Route path={APP_ROUTES.details} element={<TitleDetailsPage />} />
            <Route path={APP_ROUTES.account} element={<AccountPage section="account" />} />
            <Route path={APP_ROUTES.login} element={<AccountPage section="login" />} />
            <Route path={APP_ROUTES.admin} element={<AccountPage section="admin" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AppLayout>
      </AppShellProvider>
    </BrowserRouter>
  );
}

export default App;
