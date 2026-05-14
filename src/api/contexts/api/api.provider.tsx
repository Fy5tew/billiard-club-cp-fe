import { useMemo, type FC, type PropsWithChildren } from 'react';

import { AuthService } from '@/api/services/auth.service';
import { BilliardTablesService } from '@/api/services/billiard-tables.service';
import { BookingsService } from '@/api/services/bookings.service';
import { NewsService } from '@/api/services/news.service';
import { StatisticsService } from '@/api/services/statistics.service';
import { TournamentsService } from '@/api/services/tournaments.service';
import { UsersService } from '@/api/services/users.service';

import { useHttpClient } from '../http-client';
import { ApiContext, type ApiContextValue } from './api.context';

export const ApiProvider: FC<PropsWithChildren> = ({ children }) => {
  const { httpClient } = useHttpClient();

  const value: ApiContextValue = useMemo(
    () => ({
      authService: new AuthService(httpClient),
      usersService: new UsersService(httpClient),
      billiardTablesService: new BilliardTablesService(httpClient),
      bookingsService: new BookingsService(httpClient),
      newsService: new NewsService(httpClient),
      statisticsService: new StatisticsService(httpClient),
      tournamentsService: new TournamentsService(httpClient),
    }),
    [httpClient],
  );

  return <ApiContext.Provider value={value}>{children}</ApiContext.Provider>;
};
