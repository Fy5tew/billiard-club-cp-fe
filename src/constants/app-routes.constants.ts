import type { EnumValue } from '@/types/utility.types';

export const AppRoute = {
  HOME: '/',
  PROFILE: '/profile',
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
} as const;

export type AppRoute = EnumValue<typeof AppRoute>;
