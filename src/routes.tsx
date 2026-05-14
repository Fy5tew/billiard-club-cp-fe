import { Route, Routes } from 'react-router';

import { UserRole } from './api/types/users.types';
import { AppRoute } from './constants/app-route.constants';
import { AppLayout } from './layouts/app';
import { PrivateLayout } from './layouts/private';
import { RootLayout } from './layouts/root';
import { ActivationPage } from './pages/activation/activation.page';
import { BilliardTablePage } from './pages/billiard-table';
import { BilliardTablesPage } from './pages/billiard-tables';
import { BookingPage } from './pages/booking';
import { BookingsPage } from './pages/bookings';
import { CreateBilliardTablePage } from './pages/create-billiard-table';
import { CreateBookingPage } from './pages/create-booking';
import { CreateNewsPage } from './pages/create-news';
import { CreateTournamentPage } from './pages/create-tournament';
import { EditBilliardTablePage } from './pages/edit-billiard-table';
import { EditNewsPage } from './pages/edit-news';
import { EditProfilePage } from './pages/edit-profile';
import { EditTournamentPage } from './pages/edit-tournament';
import { EditUserPage } from './pages/edit-user';
import { HomePage } from './pages/home';
import { LoginPage } from './pages/login';
import { LogoutPage } from './pages/logout';
import { MyBookingsPage } from './pages/my-bookings';
import { MyTournamentRegistrationsPage } from './pages/my-tournament-registrations';
import { NewsPage } from './pages/news';
import { NewsItemPage } from './pages/news-item';
import { NotFoundPage } from './pages/not-found';
import { ProfilePage } from './pages/profile';
import { RegisterPage } from './pages/register';
import { StatisticsPage } from './pages/statistics';
import { TournamentPage } from './pages/tournament';
import { TournamentsPage } from './pages/tournaments';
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
          <Route
            path={AppRoute.BILLIARD_TABLES}
            element={<BilliardTablesPage />}
          />
          <Route
            path={AppRoute.BILLIARD_TABLE}
            element={<BilliardTablePage />}
          />
          <Route path={AppRoute.TOURNAMENTS} element={<TournamentsPage />} />
          <Route path={AppRoute.TOURNAMENT} element={<TournamentPage />} />
          <Route path={AppRoute.NEWS} element={<NewsPage />} />
          <Route path={AppRoute.NEWS_ITEM} element={<NewsItemPage />} />
        </Route>

        <Route element={<PrivateLayout allowedRole={UserRole.User} />}>
          <Route path={AppRoute.PROFILE} element={<ProfilePage />} />
          <Route path={AppRoute.EDIT_PROFILE} element={<EditProfilePage />} />
          <Route path={AppRoute.MY_BOOKINGS} element={<MyBookingsPage />} />
          <Route
            path={AppRoute.CREATE_BOOKING}
            element={<CreateBookingPage />}
          />
          <Route path={AppRoute.BOOKING} element={<BookingPage />} />
          <Route
            path={AppRoute.MY_TOURNAMENT_REGISTRATIONS}
            element={<MyTournamentRegistrationsPage />}
          />
        </Route>

        <Route element={<PrivateLayout allowedRole={UserRole.Manager} />}>
          <Route
            path={AppRoute.EDIT_BILLIARD_TABLE}
            element={<EditBilliardTablePage />}
          />
          <Route path={AppRoute.USER} element={<UserPage />} />
          <Route path={AppRoute.BOOKINGS} element={<BookingsPage />} />
          <Route path={AppRoute.CREATE_NEWS} element={<CreateNewsPage />} />
          <Route path={AppRoute.EDIT_NEWS} element={<EditNewsPage />} />
        </Route>

        <Route element={<PrivateLayout allowedRole={UserRole.Admin} />}>
          <Route path={AppRoute.USERS} element={<UsersPage />} />
          <Route path={AppRoute.EDIT_USER} element={<EditUserPage />} />
          <Route
            path={AppRoute.CREATE_BILLIARD_TABLE}
            element={<CreateBilliardTablePage />}
          />
          <Route
            path={AppRoute.CREATE_TOURNAMENT}
            element={<CreateTournamentPage />}
          />
          <Route
            path={AppRoute.EDIT_TOURNAMENT}
            element={<EditTournamentPage />}
          />
          <Route path={AppRoute.STATISTICS} element={<StatisticsPage />} />
        </Route>
      </Route>

      <Route path={AppRoute.LOGOUT} element={<LogoutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
