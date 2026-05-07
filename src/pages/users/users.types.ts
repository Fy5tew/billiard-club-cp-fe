import type { UserRole, UserStatus } from '@/api/types/users.types';

export type UsersFiltersState = {
  name?: string;
  surname?: string;
  email?: string;
  role?: UserRole;
  status?: UserStatus;
};
