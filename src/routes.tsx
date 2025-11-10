import { Route, Routes } from 'react-router';

import { AppRoute } from './constants/app-routes.constants';
import { HomePage } from './pages/home';
import { LoginPage } from './pages/login';
import { ProfilePage } from './pages/profile';
import { RegisterPage } from './pages/register';

export const routes = (
  <Routes>
    <Route path={AppRoute.HOME} element={<HomePage />} />
    <Route path={AppRoute.PROFILE} element={<ProfilePage />} />
    <Route path={AppRoute.REGISTER} element={<RegisterPage />} />
    <Route path={AppRoute.LOGIN} element={<LoginPage />} />
  </Routes>
);
