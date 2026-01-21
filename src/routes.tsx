import { Route, Routes } from 'react-router';

import { UserRole } from './api/types/users.types';
import { AppRoute } from './constants/app-route.constants';
import { AppLayout } from './layouts/app';
import { PrivateLayout } from './layouts/private';
import { RootLayout } from './layouts/root';
import { ActivationPage } from './pages/activation/activation.page';
import { BookingsPage } from './pages/bookings';
import { EditProfilePage } from './pages/edit-profile';
import { EditTablePage } from './pages/edit-table';
import { EditUserPage } from './pages/edit-user';
import { HomePage } from './pages/home';
import { LoginPage } from './pages/login';
import { LogoutPage } from './pages/logout';
import { NotFoundPage } from './pages/not-found';
import { ProfilePage } from './pages/profile';
import { RegisterPage } from './pages/register';
import { TablePage } from './pages/table';
import { TablesPage } from './pages/tables';
import { UserPage } from './pages/user';
import { UsersPage } from './pages/users';

export const routes = (
  <Routes>
    <Route element={<RootLayout />}>
      <Route element={<AppLayout />}>
        <Route element={<PrivateLayout guestOnly />}>
          <Route path={AppRoute.REGISTER} element={<RegisterPage />} />
          <Route path={AppRoute.LOGIN} element={<LoginPage />} />
          <Route path={AppRoute.ACTIVATION} element={<ActivationPage />} />
        </Route>

        <Route element={<PrivateLayout allowGuest />}>
          <Route path={AppRoute.HOME} element={<HomePage />} />
          <Route path={AppRoute.TABLES} element={<TablesPage />} />
          <Route path={AppRoute.TABLE} element={<TablePage />} />
        </Route>

        <Route element={<PrivateLayout allowedRole={UserRole.User} />}>
          <Route path={AppRoute.PROFILE} element={<ProfilePage />} />
          <Route path={AppRoute.EDIT_PROFILE} element={<EditProfilePage />} />
          <Route path={AppRoute.BOOKINGS} element={<BookingsPage />} />
        </Route>

        <Route element={<PrivateLayout allowedRole={UserRole.Manager} />}>
          <Route path={AppRoute.EDIT_TABLE} element={<EditTablePage />} />
          <Route path={AppRoute.USER} element={<UserPage />} />
        </Route>

        <Route element={<PrivateLayout allowedRole={UserRole.Admin} />}>
          <Route path={AppRoute.USERS} element={<UsersPage />} />
          <Route path={AppRoute.EDIT_USER} element={<EditUserPage />} />
        </Route>
      </Route>

      <Route path={AppRoute.LOGOUT} element={<LogoutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
