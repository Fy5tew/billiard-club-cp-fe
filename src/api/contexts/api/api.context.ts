import { createContext } from 'react';

import type { AuthService } from '@/api/services/auth.service';
import type { BilliardTablesService } from '@/api/services/billiard-tables.service';
import type { BookingsService } from '@/api/services/bookings.service';
import type { StatisticsService } from '@/api/services/statistics.service';
import type { TournamentsService } from '@/api/services/tournaments.service';
import type { UsersService } from '@/api/services/users.service';

export type ApiContextValue = {
  authService: AuthService;
  usersService: UsersService;
  billiardTablesService: BilliardTablesService;
  bookingsService: BookingsService;
  statisticsService: StatisticsService;
  tournamentsService: TournamentsService;
};

export const ApiContext = createContext<ApiContextValue | null>(null);
