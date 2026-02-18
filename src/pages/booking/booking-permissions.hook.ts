import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import {
  BookingStatus,
  type FullBookingResponseBody,
} from '@/api/types/booking.types';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';

type BookingPermissions = {
  canCancelBooking: boolean;
  canConfirmBooking: boolean;
  canRejectBooking: boolean;
  canPayBooking: boolean;
  canPayBookingManual: boolean;
};

const DEFAULT_BOOKING_PERMISSIONS: BookingPermissions = {
  canCancelBooking: false,
  canConfirmBooking: false,
  canRejectBooking: false,
  canPayBooking: false,
  canPayBookingManual: false,
};

export const useBookingPermissions = (
  booking?: FullBookingResponseBody,
): BookingPermissions => {
  const { data: currentUser } = useCurrentUser();
  const {
    canBookTable,
    canConfirmBooking,
    canRejectBooking,
    canPayBookingManual,
  } = useCurrentUserBookingsPermissions();

  if (!currentUser) return DEFAULT_BOOKING_PERMISSIONS;
  if (!booking) return DEFAULT_BOOKING_PERMISSIONS;

  if (canBookTable && booking.user?.id === currentUser.id) {
    switch (booking.status) {
      case BookingStatus.Pending:
        return {
          ...DEFAULT_BOOKING_PERMISSIONS,
          canCancelBooking: true,
        };
      case BookingStatus.Confirmed:
        return {
          ...DEFAULT_BOOKING_PERMISSIONS,
          canCancelBooking: true,
          canPayBooking: true,
        };
    }
  }

  switch (booking.status) {
    case BookingStatus.Pending:
      return {
        ...DEFAULT_BOOKING_PERMISSIONS,
        canRejectBooking,
        canConfirmBooking,
      };
    case BookingStatus.Confirmed:
      return {
        ...DEFAULT_BOOKING_PERMISSIONS,
        canRejectBooking,
        canPayBookingManual,
      };
    case BookingStatus.Rejected:
      return {
        ...DEFAULT_BOOKING_PERMISSIONS,
      };
  }

  return DEFAULT_BOOKING_PERMISSIONS;
};
