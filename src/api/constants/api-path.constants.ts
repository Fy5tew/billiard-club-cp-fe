import type { EnumValue } from '@/types/utility.types';

export const ApiPath = {
  REGISTER: '/auth/register',
  ACTIVATE: '/auth/activate',
  LOGIN: '/auth/login',
  REFRESH: '/auth/refresh',
  LOGOUT: '/auth/logout',
  USERS: '/users',
  CURRENT_USER_PROFILE: '/users/current',
  CURRENT_USER_PROFILE_PHOTO: '/users/current/photo',
  USER_PROFILE: '/users/:id',
  USER_PROFILE_PHOTO: 'users/:id/photo',
  TABLES: '/tables',
  TABLE: '/tables/:id',
  TABLE_STATUS: '/tables/:id/status',
  TABLE_PHOTOS: '/tables/:id/photos',
} as const;

export type ApiPath = EnumValue<typeof ApiPath>;
