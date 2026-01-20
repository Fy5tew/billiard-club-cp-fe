import type { EnumValue } from '@/types/utility.types';

export type UserId = string;

export const UserStatus = {
  Pending: 0,
  Active: 1,
  Blocked: 2,
};

export type UserStatus = EnumValue<typeof UserStatus>;

export const UserRole = {
  User: 0,
  Manager: 1,
  Admin: 2,
};

export type UserRole = EnumValue<typeof UserRole>;

export type UserResponseBody = {
  id: UserId;
  email: string;
  name: string;
  surname: string;
  photoUrl: string;
  role: UserRole;
  status: UserStatus;
};
