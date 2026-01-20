import type { UserRole } from '@/api/types/users.types';

export type PrivateLayoutProps = {
  guestOnly?: boolean;
  allowGuest?: boolean;
  allowedRole?: UserRole;
};
