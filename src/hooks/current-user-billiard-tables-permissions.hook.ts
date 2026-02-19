import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { GuestRole, UserRole } from '@/api/types/users.types';

export type CurrentUserBilliardTablesPermissions = {
  canViewTables: boolean;
  canViewTable: boolean;
  canViewBlockedTables: boolean;
  canEditTable: boolean;
  canEditTableStatus: boolean;
  canCreateTable: boolean;
  canDeleteTable: boolean;
};

export type BilliardTablesPermission =
  keyof CurrentUserBilliardTablesPermissions;

const billiardTablesRolesPermissions: Record<
  BilliardTablesPermission,
  UserRole | GuestRole
> = {
  canViewTables: GuestRole,
  canViewTable: GuestRole,
  canViewBlockedTables: UserRole.Manager,
  canEditTable: UserRole.Admin,
  canEditTableStatus: UserRole.Manager,
  canCreateTable: UserRole.Admin,
  canDeleteTable: UserRole.Admin,
};

export const useCurrentUserBilliardTablesPermissions =
  (): CurrentUserBilliardTablesPermissions => {
    const { data: currentUser } = useCurrentUser();
    const currentUserRole = currentUser?.role ?? GuestRole;

    return Object.fromEntries(
      Object.entries(billiardTablesRolesPermissions).map(
        ([permission, role]) => [permission, currentUserRole >= role],
      ),
    ) as CurrentUserBilliardTablesPermissions;
  };
