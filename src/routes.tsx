import { Route, Routes } from 'react-router';

import { AppRoute } from './constants/app-route.constants';
import { AppLayout } from './layouts/app';
import { PrivateLayout } from './layouts/private';
import { RootLayout } from './layouts/root';
import { BookingsPage } from './pages/bookings';
import { HomePage } from './pages/home';
import { LoginPage } from './pages/login';
import { LogoutPage } from './pages/logout';
import { NotFoundPage } from './pages/not-found';
import { ProfilePage } from './pages/profile';
import { RegisterPage } from './pages/register';
import { TablesPage } from './pages/tables';
import { UsersPage } from './pages/users';

export const routes = (
  <Routes>
    <Route element={<RootLayout />}>
      <Route element={<AppLayout />}>
        <Route element={<PrivateLayout guestOnly />}>
          <Route path={AppRoute.REGISTER} element={<RegisterPage />} />
          <Route path={AppRoute.LOGIN} element={<LoginPage />} />
        </Route>
        <Route element={<PrivateLayout allowGuest />}>
          <Route path={AppRoute.HOME} element={<HomePage />} />
        </Route>
        <Route element={<PrivateLayout />}>
          <Route path={AppRoute.PROFILE} element={<ProfilePage />} />
          <Route path={AppRoute.USERS} element={<UsersPage />} />
          <Route path={AppRoute.TABLES} element={<TablesPage />} />
          <Route path={AppRoute.BOOKINGS} element={<BookingsPage />} />
        </Route>
      </Route>
      <Route path={AppRoute.LOGOUT} element={<LogoutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
