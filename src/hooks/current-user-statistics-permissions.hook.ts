import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { GuestRole, UserRole } from '@/api/types/users.types';

export type CurrentUserStatisticsPermissions = {
  canViewStatistics: boolean;
};

export const useCurrentUserStatisticsPermissions =
  (): CurrentUserStatisticsPermissions => {
    const { data: currentUser } = useCurrentUser();
    const currentUserRole = currentUser?.role ?? GuestRole;

    return {
      canViewStatistics: currentUserRole >= UserRole.Admin,
    };
  };
