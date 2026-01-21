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
  TABLES: '/tables',
  TABLE: '/tables/:id',
  EDIT_TABLE: '/tables/:id/edit',
  BOOKINGS: '/bookings',
  BOOKING: '/bookings/:id',
  NOT_FOUND: '/404',
  FORBIDDEN: '/403',
} as const;

export type AppRoute = EnumValue<typeof AppRoute>;
