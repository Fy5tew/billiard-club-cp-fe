import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { GuestRole, UserRole } from '@/api/types/users.types';

export type CurrentUserBookingsPermissions = {
  canBookTable: boolean;
  canViewSelfBookings: boolean;
  canBookTableManual: boolean;
  canViewBookings: boolean;
  canViewUpcomingBookings: boolean;
  canViewBookingsByUser: boolean;
  canViewBookingsByTable: boolean;
  canConfirmBooking: boolean;
  canRejectBooking: boolean;
  canPayBookingManual: boolean;
};

export type BookingssPermission = keyof CurrentUserBookingsPermissions;

const billiardTablesRolesPermissions: Record<
  BookingssPermission,
  UserRole | GuestRole
> = {
  canBookTable: UserRole.User,
  canViewSelfBookings: UserRole.User,
  canBookTableManual: UserRole.Manager,
  canViewBookings: UserRole.Manager,
  canViewUpcomingBookings: UserRole.Manager,
  canViewBookingsByUser: UserRole.Manager,
  canViewBookingsByTable: UserRole.Manager,
  canConfirmBooking: UserRole.Manager,
  canRejectBooking: UserRole.Manager,
  canPayBookingManual: UserRole.Manager,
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
