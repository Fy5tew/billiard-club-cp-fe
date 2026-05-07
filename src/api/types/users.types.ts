import type { EnumValue } from '@/types/utility.types';

export type UserId = string;

export const UserStatus = {
  Pending: 0,
  Active: 1,
  Blocked: 2,
} as const;

export type UserStatus = EnumValue<typeof UserStatus>;

export const GuestRole = -1;

export type GuestRole = -1;

export const UserRole = {
  User: 0,
  Manager: 1,
  Admin: 2,
} as const;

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

export type SimplifiedUserResponseBody = Pick<
  UserResponseBody,
  'id' | 'name' | 'surname' | 'email'
>;

export type UsersQueryParams = Partial<{
  name: string;
  surname: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}>;

export type UpdateUserRequestBody = Pick<
  UserResponseBody,
  'name' | 'surname' | 'role' | 'status'
>;

export type UpdateProfileRequestBody = Pick<
  UpdateUserRequestBody,
  'name' | 'surname'
>;
