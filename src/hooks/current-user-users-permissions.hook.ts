import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { GuestRole, UserRole } from '@/api/types/users.types';

export type CurrentUserUsersPermissions = {
  canViewProfile: boolean;
  canEditProfile: boolean;
  canDeleteProfile: boolean;
  canViewUsers: boolean;
  canViewUsersSimplified: boolean;
  canViewUser: boolean;
  canEditUser: boolean;
  canDeleteUser: boolean;
};

export type UsersPermission = keyof CurrentUserUsersPermissions;

const usersRolesPermissions: Record<UsersPermission, UserRole | GuestRole> = {
  canViewProfile: UserRole.User,
  canEditProfile: UserRole.User,
  canDeleteProfile: UserRole.User,
  canViewUsers: UserRole.Admin,
  canViewUsersSimplified: UserRole.Manager,
  canViewUser: UserRole.Manager,
  canEditUser: UserRole.Admin,
  canDeleteUser: UserRole.Admin,
};

export const useCurrentUserUsersPermissions =
  (): CurrentUserUsersPermissions => {
    const { data: currentUser } = useCurrentUser();
    const currentUserRole = currentUser?.role ?? GuestRole;

    return Object.fromEntries(
      Object.entries(usersRolesPermissions).map(([permission, role]) => [
        permission,
        currentUserRole >= role,
      ]),
    ) as CurrentUserUsersPermissions;
  };
