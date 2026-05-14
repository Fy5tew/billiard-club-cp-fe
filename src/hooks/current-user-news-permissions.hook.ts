import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { GuestRole, UserRole } from '@/api/types/users.types';
import { selectAccessToken, useAuthStore } from '@/store/auth';

export type CurrentUserNewsPermissions = {
  canViewNews: boolean;
  canManageNews: boolean;
  canCreateNews: boolean;
  isRoleResolved: boolean;
};

export const useCurrentUserNewsPermissions = (): CurrentUserNewsPermissions => {
  const accessToken = useAuthStore(selectAccessToken);
  const { data: currentUser, isPending } = useCurrentUser();
  const currentUserRole = currentUser?.role ?? GuestRole;
  const canManageNews = currentUserRole >= UserRole.Manager;

  return {
    canViewNews: currentUserRole >= GuestRole,
    canManageNews,
    canCreateNews: canManageNews,
    isRoleResolved: !accessToken || !isPending,
  };
};
