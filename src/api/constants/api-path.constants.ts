import type { EnumValue } from '@/types/utility.types';

export const ApiPath = {
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  REFRESH: '/auth/refresh',
  LOGOUT: '/auth/logout',
  USER_PROFILE: '/users/:id',
  USER_PROFILE_PHOTO: 'users/:id/photo',
} as const;

export type ApiPath = EnumValue<typeof ApiPath>;
