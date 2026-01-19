import type { EnumValue } from '@/types/utility.types';

export const AppRoute = {
  HOME: '/',
  REGISTER: '/register',
  LOGIN: '/login',
  LOGOUT: '/logout',
  PROFILE: '/profile',
  USERS: '/users',
  USER: '/users/:id',
  TABLES: '/tables',
  TABLE: '/tables/:id',
  BOOKINGS: '/bookings',
  BOOKING: '/bookings/:id',
} as const;

export type AppRoute = EnumValue<typeof AppRoute>;
