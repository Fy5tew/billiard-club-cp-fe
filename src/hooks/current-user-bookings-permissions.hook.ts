import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { GuestRole, UserRole } from '@/api/types/users.types';

export type CurrentUserBookingsPermissions = {
  canBookTable: boolean;
  canViewSelfBookings: boolean;
  canViewBookingsByUser: boolean;
  canViewBookingsByTable: boolean;
};

export type BookingssPermission = keyof CurrentUserBookingsPermissions;

const billiardTablesRolesPermissions: Record<
  BookingssPermission,
  UserRole | GuestRole
> = {
  canBookTable: UserRole.User,
  canViewSelfBookings: UserRole.User,
  canViewBookingsByUser: UserRole.Manager,
  canViewBookingsByTable: UserRole.Manager,
};

export const useCurrentUserBookingsPermissions =
  (): CurrentUserBookingsPermissions => {
    const { data: currentUser } = useCurrentUser();
    const currentUserRole = currentUser?.role ?? GuestRole;

    return Object.fromEntries(
      Object.entries(billiardTablesRolesPermissions).map(
        ([permission, role]) => [permission, currentUserRole >= role],
      ),
    ) as CurrentUserBookingsPermissions;
  };
