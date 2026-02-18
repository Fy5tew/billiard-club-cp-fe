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
  BOOKINGS: '/bookings',
  UPCOMING_BOOKINGS: '/bookings/upcoming',
  MY_BOOKINGS: '/bookings/my',
  FREE_SLOTS_FOR_BILLIARD_TABLE: '/bookings/slots/:billiardTableId',
  BOOKINGS_BY_USER: '/bookings/users/:userId',
  BOOKINGS_BY_BILLIARD_TABLE: '/bookings/tables/:billiardTableId',
  BOOKING: '/bookings/:id',
  BOOKING_STATUS: '/bookings/:id/status',
  CANCEL_BOOKING: '/bookings/:id/cancel',
  CONFIRM_BOOKING: '/bookings/:id/confirm',
  REJECT_BOOKING: '/bookings/:id/reject',
  PAY_BOOKING: '/bookings/:id/pay',
  PAY_BOOKING_MANUAL: '/bookings/:id/pay/manual',
} as const;

export type ApiPath = EnumValue<typeof ApiPath>;
