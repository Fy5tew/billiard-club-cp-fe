import type { EnumValue } from '@/types/utility.types';

export const AppRoute = {
  HOME: '/',
  REGISTER: '/register',
  LOGIN: '/login',
  PROFILE: '/profile/:id',
} as const;

export type AppRoute = EnumValue<typeof AppRoute>;
