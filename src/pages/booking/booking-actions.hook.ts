import { useCancelBookingById } from '@/api/hooks/bookings/cancel-booking-by-id.mutation';
import { useConfirmBookingById } from '@/api/hooks/bookings/confirm-booking-by-id.mutation';
import { usePayBookingById } from '@/api/hooks/bookings/pay-booking-by-id.mutation';
import { useRejectBookingById } from '@/api/hooks/bookings/reject-booking-by-id.mutation';
import type { BookingId } from '@/api/types/booking.types';

export const useBookingActions = (id: BookingId) => {
  const { mutateAsync: cancelBooking, isPending: isCancelPending } =
    useCancelBookingById(id);
  const { mutateAsync: confirmBooking, isPending: isConfirmPending } =
    useConfirmBookingById(id);
  const { mutateAsync: rejectBooking, isPending: isRejectPending } =
    useRejectBookingById(id);
  const { mutateAsync: payBooking, isPending: isPayPending } =
    usePayBookingById(id);

  const isPending =
    isCancelPending || isConfirmPending || isRejectPending || isPayPending;

  return {
    isPending,
    cancelBooking,
    confirmBooking,
    rejectBooking,
    payBooking,
  };
};
