import type { EnumValue } from '@/types/utility.types';

export const AppRoute = {
  HOME: '/',
  REGISTER: '/register',
  ACTIVATION: '/activation',
  LOGIN: '/login',
  LOGOUT: '/logout',
  PROFILE: '/profile',
  EDIT_PROFILE: '/profile/edit',
  USERS: '/users',
  USER: '/users/:id',
  EDIT_USER: '/users/:id/edit',
  BILLIARD_TABLES: '/tables',
  BILLIARD_TABLE: '/tables/:id',
  EDIT_BILLIARD_TABLE: '/tables/:id/edit',
  CREATE_BILLIARD_TABLE: '/tables/create',
  BOOKINGS: '/bookings',
  CREATE_BOOKING: '/bookings/create',
  MY_BOOKINGS: '/bookings/my',
  BOOKING: '/bookings/:id',
  TOURNAMENTS: '/tournaments',
  TOURNAMENT: '/tournaments/:id',
  MY_TOURNAMENT_REGISTRATIONS: '/tournaments/my/registrations',
  CREATE_TOURNAMENT: '/tournaments/create',
  EDIT_TOURNAMENT: '/tournaments/:id/edit',
  STATISTICS: '/admin/statistics',
  NOT_FOUND: '/404',
  FORBIDDEN: '/403',
} as const;

export type AppRoute = EnumValue<typeof AppRoute>;
