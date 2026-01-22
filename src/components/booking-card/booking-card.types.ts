import type { FullBookingResponseBody } from '@/api/types/booking.types';

export type BookingCardProps = {
  booking: FullBookingResponseBody;
  onClick?: (booking: FullBookingResponseBody) => void;
};
