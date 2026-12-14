import { Route, Routes } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { HomePage } from '../pages/HomePage';
import { IpsiListPage } from '../pages/IpsiListPage';
import { IpsiDetailPage } from '../pages/IpsiDetailPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="ipsi" element={<IpsiListPage />} />
        <Route path="ipsi/:slug" element={<IpsiDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
