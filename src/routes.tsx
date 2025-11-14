import { Route, Routes } from 'react-router';

import { AppRoute } from './constants/app-route.constants';
import { PrivateLayout } from './layouts/private';
import { PublicLayout } from './layouts/public';
import { RootLayout } from './layouts/root';
import { HomePage } from './pages/home';
import { LoginPage } from './pages/login';
import { NotFoundPage } from './pages/not-found';
import { ProfilePage } from './pages/profile';
import { RegisterPage } from './pages/register';

export const routes = (
  <Routes>
    <Route element={<RootLayout />}>
      <Route element={<PublicLayout />}>
        <Route path={AppRoute.HOME} element={<HomePage />} />
        <Route path={AppRoute.REGISTER} element={<RegisterPage />} />
        <Route path={AppRoute.LOGIN} element={<LoginPage />} />
      </Route>
      <Route element={<PrivateLayout />}>
        <Route path={AppRoute.PROFILE} element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
